import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'prompt-shelf-test-'))
process.env.DSH_HOME = home

const { apply } = await import('../index.js')

function mount() {
  let route
  const ctx = {
    connection: { fetch: { register(value) { route = value; return () => {} } } },
    effect(fn) { return fn() },
    logger: { warn() {} },
  }
  apply(ctx)
  assert.equal(route.path, '/api/prompt-shelf/state')
  assert.deepEqual(route.methods, ['GET', 'POST'])
  return async (method, body) => {
    const init = { method, headers: {} }
    if (body !== undefined) {
      init.headers['content-type'] = 'application/json'
      init.body = JSON.stringify(body)
    }
    const response = await route.fetch(new Request('http://localhost/api/prompt-shelf/state', init))
    return { status: response.status, body: await response.json() }
  }
}

try {
  let call = mount()
  let result = await call('GET')
  assert.equal(result.status, 200)
  assert.deepEqual(result.body.state, { workspacePrompts: {}, library: [] })

  const bad = await call('POST', { action: 'nope' })
  assert.equal(bad.status, 400)

  result = await call('POST', { action: 'add-prompt', title: 'Code review', content: 'Review this diff.' })
  assert.equal(result.status, 200)
  const first = result.body.state.library[0]
  assert.equal(first.title, 'Code review')
  assert.ok(first.id)
  const firstId = first.id

  result = await call('POST', { action: 'add-prompt', title: 'Second', content: 'Two' })
  assert.equal(result.body.state.library.length, 2)

  result = await call('POST', { action: 'update-prompt', id: firstId, title: 'Review', content: 'Updated' })
  assert.equal(result.body.state.library.find(item => item.id === firstId).title, 'Review')

  result = await call('POST', { action: 'set-workspace-prompt', workspaceId: 'ws-1', prompt: 'Project rules' })
  assert.equal(result.body.state.workspacePrompts['ws-1'], 'Project rules')

  result = await call('POST', { action: 'set-workspace-prompt', workspaceId: 'ws-2', prompt: 'Only whitespace' })
  assert.equal(result.body.state.workspacePrompts['ws-2'], 'Only whitespace')

  result = await call('POST', { action: 'set-workspace-prompt', workspaceId: 'ws-1', prompt: '   ' })
  assert.equal('ws-1' in result.body.state.workspacePrompts, false)

  result = await call('POST', { action: 'set-workspace-prompt', workspaceId: '', prompt: 'x' })
  assert.equal(result.status, 400)
  result = await call('POST', { action: 'set-workspace-prompt', workspaceId: 'ws-1', prompt: 42 })
  assert.equal(result.status, 400)
  result = await call('POST', { action: 'add-prompt', title: '', content: 'x' })
  assert.equal(result.status, 400)
  result = await call('POST', { action: 'delete-prompt', id: 'missing' })
  assert.equal(result.status, 400)

  result = await call('POST', { action: 'delete-prompt', id: firstId })
  assert.equal(result.status, 200)
  assert.equal(result.body.state.library.length, 1)

  const onDisk = JSON.parse(await readFile(join(home, 'prompt-shelf', 'state.json'), 'utf8'))
  assert.equal(onDisk.library.length, 1)
  assert.equal(onDisk.workspacePrompts['ws-2'], 'Only whitespace')

  // A fresh mount reads the durable state back.
  call = mount()
  result = await call('GET')
  assert.equal(result.body.state.library.length, 1)
  assert.equal(result.body.state.library[0].title, 'Second')
  assert.equal(result.body.state.workspacePrompts['ws-2'], 'Only whitespace')

  // A malformed file is preserved beside the state file; the plugin starts clean.
  const { writeFile, readdir } = await import('node:fs/promises')
  await writeFile(join(home, 'prompt-shelf', 'state.json'), '{broken', 'utf8')
  call = mount()
  result = await call('GET')
  assert.equal(result.status, 200)
  assert.deepEqual(result.body.state, { workspacePrompts: {}, library: [] })
  const names = await readdir(join(home, 'prompt-shelf'))
  assert.ok(names.some(name => name.startsWith('state.json.corrupt-')))
  assert.equal(names.includes('state.json'), false)

  console.log('Host tests passed')
} finally {
  await rm(home, { recursive: true, force: true })
}
