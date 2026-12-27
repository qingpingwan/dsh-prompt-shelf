/**
 * Prompt shelf Host half: durable per-workspace default prompts and a
 * reusable prompt library, exposed to the browser over the authenticated
 * Connection exact-Fetch route.
 */
import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { homedir } from 'node:os'
import { join } from 'node:path'

export const inject = ['connection']

const MAX_TEXT_CHARS = 200_000
const MAX_LIBRARY_ITEMS = 1_000
const MAX_TAGS = 12
const MAX_TAG_CHARS = 40
const ROUTE_PATH = '/api/prompt-shelf/state'

function resolveStateFile() {
  const configured = process.env.DSH_HOME?.trim()
  const home = configured === undefined || configured === ''
    ? join(homedir(), '.dsh')
    : configured
  return join(home, 'prompt-shelf', 'state.json')
}

function emptyState() {
  return { version: 1, workspacePrompts: {}, workspacePrefs: {}, library: [] }
}

function normalizePrefs(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const prefs = {}
  if (typeof raw.autoFill === 'boolean') prefs.autoFill = raw.autoFill
  if (typeof raw.hidden === 'boolean') prefs.hidden = raw.hidden
  return Object.keys(prefs).length === 0 ? undefined : prefs
}

function cleanTags(raw) {
  if (!Array.isArray(raw)) return []
  const tags = []
  const seen = new Set()
  for (const entry of raw) {
    if (tags.length >= MAX_TAGS) break
    if (typeof entry !== 'string') continue
    const tag = entry.trim().slice(0, MAX_TAG_CHARS)
    if (tag === '' || seen.has(tag)) continue
    seen.add(tag)
    tags.push(tag)
  }
  return tags
}

function cleanText(value, allowEmpty) {
  if (typeof value !== 'string') return undefined
  if (value.length > MAX_TEXT_CHARS) return undefined
  if (!allowEmpty && value.trim() === '') return undefined
  return value
}

function normalizeState(raw) {
  const state = emptyState()
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return state
  if (raw.workspacePrompts !== null && typeof raw.workspacePrompts === 'object' && !Array.isArray(raw.workspacePrompts)) {
    for (const [workspaceId, prompt] of Object.entries(raw.workspacePrompts)) {
      if (workspaceId.trim() === '') continue
      const text = cleanText(prompt, false)
      if (text !== undefined) state.workspacePrompts[workspaceId] = text
    }
  }
  if (raw.workspacePrefs !== null && typeof raw.workspacePrefs === 'object' && !Array.isArray(raw.workspacePrefs)) {
    for (const [workspaceId, prefs] of Object.entries(raw.workspacePrefs)) {
      if (workspaceId.trim() === '') continue
      const cleaned = normalizePrefs(prefs)
      if (cleaned !== undefined) state.workspacePrefs[workspaceId] = cleaned
    }
  }
  if (Array.isArray(raw.library)) {
    const seen = new Set()
    for (const item of raw.library.slice(0, MAX_LIBRARY_ITEMS)) {
      if (item === null || typeof item !== 'object' || Array.isArray(item)) continue
      const title = cleanText(item.title, false)
      const content = cleanText(item.content, false)
      if (title === undefined || content === undefined) continue
      const id = typeof item.id === 'string' && item.id.trim() !== '' ? item.id : randomUUID()
      if (seen.has(id)) continue
      seen.add(id)
      const now = new Date().toISOString()
      state.library.push({
        id: id.slice(0, 200),
        title: title.trim().slice(0, 500),
        content,
        tags: cleanTags(item.tags),
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : now,
        updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : now,
      })
    }
  }
  return state
}

function jsonResponse(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

function publicState(state) {
  return {
    workspacePrompts: { ...state.workspacePrompts },
    workspacePrefs: structuredClone(state.workspacePrefs),
    library: state.library.map(item => ({ ...item, tags: [...(item.tags ?? [])] })),
  }
}

function validationError(message, code) {
  return jsonResponse({ ok: false, code, error: message }, 400)
}

export function apply(ctx) {
  let state
  let loading
  let chain = Promise.resolve()

  const file = resolveStateFile()

  async function persist(next) {
    await mkdir(join(file, '..'), { recursive: true })
    const temporary = `${file}.${process.pid}.${randomUUID()}.tmp`
    try {
      await writeFile(temporary, `${JSON.stringify(next, null, 2)}\n`, 'utf8')
      await rename(temporary, file)
    } catch (error) {
      await unlink(temporary).catch(() => {})
      throw error
    }
  }

  async function ensureLoaded() {
    if (state !== undefined) return state
    if (loading !== undefined) return loading
    loading = (async () => {
      let text
      try {
        text = await readFile(file, 'utf8')
      } catch (error) {
        if (error?.code === 'ENOENT') {
          state = emptyState()
          return state
        }
        // A transient read failure (lock, permission) is not corruption: keep
        // state unset so later requests retry the read instead of overwriting.
        throw error
      }
      let raw
      try {
        raw = JSON.parse(text)
      } catch (error) {
        // Malformed JSON is preserved beside the state file, then replaced by
        // an empty state, so one bad write never makes every conversation fail.
        const backup = `${file}.corrupt-${Date.now()}`
        await rename(file, backup)
        ctx.logger?.warn?.(`prompt-shelf: state was not valid JSON (${error instanceof Error ? error.message : String(error)}); moved to ${backup}`)
        state = emptyState()
        return state
      }
      state = normalizeState(raw)
      return state
    })().finally(() => { loading = undefined })
    // Do not cache a rejected load: the next request tries the read again.
    loading.catch(() => {})
    return loading
  }

  function enqueue(operation) {
    const run = chain.then(async () => {
      const current = await ensureLoaded()
      const result = await operation(current)
      return result
    })
    chain = run.catch(() => {})
    return run
  }

  async function handlePost(request) {
    let body
    try {
      body = await request.json()
    } catch {
      return validationError('request body must be JSON', 'invalid-body')
    }
    if (body === null || typeof body !== 'object' || Array.isArray(body)) {
      return validationError('request body must be an object', 'invalid-body')
    }
    return enqueue(async (current) => {
      const action = body.action
      // Every mutation builds the next state, makes it durable first, and only
      // then publishes it, so a failed write never leaves memory ahead of disk.
      const commit = async (next, responseBody = { ok: true }) => {
        await persist(next)
        state = next
        return jsonResponse({ ...responseBody, state: publicState(next) })
      }
      if (action === 'set-workspace-prompt') {
        const workspaceId = typeof body.workspaceId === 'string' ? body.workspaceId.trim() : ''
        if (workspaceId === '' || workspaceId.length > 500) return validationError('workspaceId is required', 'workspace-required')
        const prompt = cleanText(body.prompt, true)
        if (prompt === undefined) return validationError('prompt must be a string within the size limit', 'invalid-prompt')
        const next = structuredClone(current)
        if (prompt.trim() === '') delete next.workspacePrompts[workspaceId]
        else next.workspacePrompts[workspaceId] = prompt
        return commit(next)
      }
      if (action === 'set-workspace-prefs') {
        const workspaceId = typeof body.workspaceId === 'string' ? body.workspaceId.trim() : ''
        if (workspaceId === '' || workspaceId.length > 500) return validationError('workspaceId is required', 'workspace-required')
        if (body.autoFill !== undefined && typeof body.autoFill !== 'boolean') return validationError('autoFill must be a boolean', 'invalid-prefs')
        if (body.hidden !== undefined && typeof body.hidden !== 'boolean') return validationError('hidden must be a boolean', 'invalid-prefs')
        const next = structuredClone(current)
        const prefs = { ...(next.workspacePrefs[workspaceId] ?? {}) }
        if (body.autoFill !== undefined) prefs.autoFill = body.autoFill
        if (body.hidden !== undefined) prefs.hidden = body.hidden
        const cleaned = normalizePrefs(prefs)
        if (cleaned === undefined) delete next.workspacePrefs[workspaceId]
        else next.workspacePrefs[workspaceId] = cleaned
        return commit(next)
      }
      if (action === 'add-prompt') {
        const title = cleanText(body.title, false)
        const content = cleanText(body.content, false)
        if (title === undefined || content === undefined) return validationError('title and content are required', 'title-content-required')
        if (current.library.length >= MAX_LIBRARY_ITEMS) return validationError('the prompt library is full', 'library-full')
        const next = structuredClone(current)
        const now = new Date().toISOString()
        next.library.push({ id: randomUUID(), title: title.trim().slice(0, 500), content, tags: cleanTags(body.tags), createdAt: now, updatedAt: now })
        return commit(next)
      }
      if (action === 'update-prompt') {
        const id = typeof body.id === 'string' ? body.id : ''
        const title = cleanText(body.title, false)
        const content = cleanText(body.content, false)
        if (title === undefined || content === undefined) return validationError('title and content are required', 'title-content-required')
        const next = structuredClone(current)
        const item = next.library.find(entry => entry.id === id)
        if (item === undefined) return validationError('prompt not found', 'not-found')
        item.title = title.trim().slice(0, 500)
        item.content = content
        if (body.tags !== undefined) item.tags = cleanTags(body.tags)
        item.updatedAt = new Date().toISOString()
        return commit(next)
      }
      if (action === 'delete-prompt') {
        const id = typeof body.id === 'string' ? body.id : ''
        const next = structuredClone(current)
        const index = next.library.findIndex(entry => entry.id === id)
        if (index === -1) return validationError('prompt not found', 'not-found')
        next.library.splice(index, 1)
        return commit(next)
      }
      return validationError('unknown action', 'unknown-action')
    })
  }

  ctx.effect(() => ctx.connection.fetch.register({
    path: ROUTE_PATH,
    methods: ['GET', 'POST'],
    requestBody: 'buffered',
    async fetch(request) {
      try {
        if (request.method === 'GET') {
          const current = await enqueue(current => current)
          return jsonResponse({ ok: true, state: publicState(current) })
        }
        if (request.method === 'POST') return await handlePost(request)
        return new Response(null, { status: 405, headers: { allow: 'GET, POST' } })
      } catch (error) {
        ctx.logger?.warn?.(`prompt-shelf: request failed: ${error instanceof Error ? error.message : String(error)}`)
        return jsonResponse({ ok: false, error: error instanceof Error ? error.message : String(error) }, 500)
      }
    },
  }), 'prompt-shelf: state route')
}
