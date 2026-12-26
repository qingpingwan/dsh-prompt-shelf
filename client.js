window.__ModuleLoader__.load({
  id: 'prompt-shelf',
  factory(require) {
    const React = require('react');
    let ReactDOM = null;
    try {
      ReactDOM = require('react-dom');
    } catch {
      ReactDOM = null;
    }
    const {
      Fragment, createElement: h, useEffect, useId, useRef, useState, useSyncExternalStore,
    } = React;

    const NS = 'promptShelf';

    const en = {
      panel: 'Prompt library',
      title: 'Prompt library',
      subtitle: 'Keep reusable prompts, then pick one while setting a project prompt for a new conversation.',
      newPrompt: 'New prompt',
      edit: 'Edit',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Copy failed',
      delete: 'Delete',
      emptyTitle: 'No saved prompts yet',
      emptyBody: 'Create a prompt to reuse it from the Project prompt editor on the New Session page.',
      loading: 'Loading…',
      retry: 'Retry',
      loadFailed: 'Could not load the prompt library.',
      name: 'Name',
      namePlaceholder: 'e.g. Code review',
      content: 'Prompt',
      contentPlaceholder: 'Write the prompt to reuse…',
      save: 'Save',
      saving: 'Saving…',
      cancel: 'Cancel',
      close: 'Close',
      createTitle: 'New prompt',
      editTitle: 'Edit prompt',
      deleteTitle: 'Delete prompt',
      deleteMessage: 'Delete “{title}”? This cannot be undone.',
      deleteConfirm: 'Delete',
      deleting: 'Deleting…',
      saveFailed: 'Could not save the prompt.',
      deleteFailed: 'Could not delete the prompt.',
      missingFields: 'Enter a name and prompt content.',
      projectPrompt: 'Project prompt',
      setPrompt: 'Set',
      noneHint: 'Set a default prompt for this workspace',
      workspacePromptTitle: 'Project prompt',
      workspacePromptNote: 'When a new conversation opens in this workspace, this prompt is placed in the composer. Existing drafts are never overwritten.',
      promptContent: 'Default prompt',
      promptPlaceholder: 'Write the prompt that should start every new conversation in this workspace…',
      clearPrompt: 'Clear default',
      fromLibrary: 'Pick from the prompt library',
      libraryEmpty: 'The prompt library is empty. Add prompts from Prompt library in the sidebar.',
      fill: 'Use prompt',
      libraryLoadFailed: 'Could not load the prompt library.',
      confirmCopy: 'Copy “{title}”',
      confirmEdit: 'Edit “{title}”',
      confirmDelete: 'Delete “{title}”',
      discarded: 'Changes discarded',
      unsavedTitle: 'Discard changes?',
      unsavedMessage: 'Your edits have not been saved.',
      keepEditing: 'Keep editing',
      discard: 'Discard',
      clearConfirmTitle: 'Clear default prompt?',
      clearConfirmMessage: 'The saved default for “{title}” will be removed. The current draft is not changed.',
      clearConfirm: 'Clear default',
      errLibraryFull: 'The prompt library is full. Delete an unused prompt first.',
      errNotFound: 'This prompt no longer exists.',
      errInvalidPrompt: 'The prompt cannot be saved: it is too long.',
      errInvalidName: 'The name cannot be saved: it is empty or too long.',
      savedStatus: 'Saved',
      deletedStatus: 'Deleted',
    };

    const zh = {
      panel: 'Prompt 仓库',
      title: 'Prompt 仓库',
      subtitle: '保存常用 Prompt，在为新对话设置项目 Prompt 时可一键选用。',
      newPrompt: '新建 Prompt',
      edit: '编辑',
      copy: '复制',
      copied: '已复制',
      copyFailed: '复制失败',
      delete: '删除',
      emptyTitle: '还没有保存的 Prompt',
      emptyBody: '新建一条 Prompt，之后就能在新对话页的「项目 Prompt」中选用。',
      loading: '正在加载…',
      retry: '重试',
      loadFailed: '读取 Prompt 仓库失败。',
      name: '名称',
      namePlaceholder: '例如：代码审查',
      content: 'Prompt 内容',
      contentPlaceholder: '输入要复用的 Prompt…',
      save: '保存',
      saving: '正在保存…',
      cancel: '取消',
      close: '关闭',
      createTitle: '新建 Prompt',
      editTitle: '编辑 Prompt',
      deleteTitle: '删除 Prompt',
      deleteMessage: '确定删除「{title}」吗？此操作无法撤销。',
      deleteConfirm: '删除',
      deleting: '正在删除…',
      saveFailed: '保存 Prompt 失败。',
      deleteFailed: '删除 Prompt 失败。',
      missingFields: '请填写名称和 Prompt 内容。',
      projectPrompt: '项目 Prompt',
      setPrompt: '设置',
      noneHint: '为此工作区设置默认 Prompt',
      workspacePromptTitle: '项目 Prompt',
      workspacePromptNote: '在此工作区打开新对话时，这段 Prompt 会自动填入输入框；已有草稿不会被覆盖。',
      promptContent: '默认 Prompt',
      promptPlaceholder: '输入每次新对话都要带上的 Prompt…',
      clearPrompt: '清除默认 Prompt',
      fromLibrary: '从 Prompt 仓库选用',
      libraryEmpty: 'Prompt 仓库中还没有内容，可在左侧「Prompt 仓库」中添加。',
      fill: '填入',
      libraryLoadFailed: '读取 Prompt 仓库失败。',
      confirmCopy: '复制「{title}」',
      confirmEdit: '编辑「{title}」',
      confirmDelete: '删除「{title}」',
      discarded: '已放弃修改',
      unsavedTitle: '放弃修改？',
      unsavedMessage: '当前修改尚未保存。',
      keepEditing: '继续编辑',
      discard: '放弃修改',
      clearConfirmTitle: '清除默认 Prompt？',
      clearConfirmMessage: '将移除为「{title}」保存的默认 Prompt，不会修改当前输入框中的草稿。',
      clearConfirm: '清除默认 Prompt',
      errLibraryFull: 'Prompt 仓库已满，请先删除不再使用的 Prompt。',
      errNotFound: '这条 Prompt 已不存在。',
      errInvalidPrompt: 'Prompt 内容过长，无法保存。',
      errInvalidName: '名称不能为空或过长，无法保存。',
      savedStatus: '已保存',
      deletedStatus: '已删除',
    };

    const CSS = `
.dps-bar{box-sizing:border-box;display:flex;align-items:center;gap:10px;min-width:0;width:100%;padding:7px 10px 7px 12px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md,12px);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
.dps-chip{flex:none;display:inline-flex;align-items:center;gap:6px;font-weight:500;color:var(--dsw-alias-label-primary)}
.dps-chip svg{flex:none}
.dps-preview{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--dsw-alias-label-secondary)}
.dps-muted{color:var(--dsw-alias-label-tertiary)}
.dps-bar-actions{flex:none;display:inline-flex;align-items:center;gap:6px}
.dps-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:28px;padding:0 10px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer}
.dps-btn-primary{height:32px;padding:0 14px;font-size:13px;line-height:20px;border-color:transparent;background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary));color:var(--dsw-alias-label-primary-foreground,var(--dsw-alias-label-on-color))}
.dps-btn-ghost{border-color:transparent}
.dps-btn-danger{color:var(--dsw-alias-state-error-primary)}
.dps-btn:disabled{opacity:.5;cursor:default}
.dps-btn:focus-visible,.dps-iconbtn:focus-visible,.dps-pick:focus-visible,.dps-input:focus-visible,.dps-textarea:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.dps-iconbtn{box-sizing:border-box;flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
.dps-btn:active:not(:disabled),.dps-iconbtn:active:not(:disabled){background:var(--dsw-alias-interactive-bg-active)}
@media (hover:hover){
  .dps-btn:hover:not(:disabled),.dps-iconbtn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
  .dps-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover,var(--dsw-alias-interactive-bg-hover))}
  .dps-btn-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger,var(--dsw-alias-interactive-bg-hover))}
  .dps-pick:hover{background:var(--dsw-alias-interactive-bg-hover)}
  .dps-pick:hover .dps-pick-title{color:var(--dsw-alias-label-primary)}
}
.dps-page{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;height:100%;overflow-y:auto;padding:0 clamp(20px,4vw,48px) 48px;color:var(--dsw-alias-label-primary)}
.dps-page>*{flex:none;width:100%;max-width:880px}
.dps-page-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 16px;padding:28px 0 20px}
html[data-platform="darwin"] .dps-page-head{padding-top:calc(28px + var(--dsh-frame-top-clearance,0px))}
.dps-page-heading{min-width:0}
.dps-page-title{margin:0;font-size:20px;font-weight:500;line-height:28px}
.dps-page-subtitle{margin:4px 0 0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.dps-list{display:flex;flex-direction:column;gap:12px;margin:0;padding:0;list-style:none}
.dps-card{box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:14px 16px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,16px);background:var(--dsw-alias-bg-layer-1)}
.dps-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.dps-card-title{margin:0;min-width:0;font-size:14px;font-weight:500;line-height:22px;overflow-wrap:anywhere}
.dps-card-content{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary);white-space:pre-wrap;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}
.dps-card-actions{display:flex;flex:none;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:4px}
.dps-empty{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:8px;padding:56px 20px;border:0.5px dashed var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,16px);text-align:center}
.dps-empty-title{margin:0;font-size:14px;font-weight:500;line-height:22px}
.dps-empty-body{margin:0;max-width:440px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.dps-notice{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;margin:0 0 16px;font-size:13px;line-height:20px;color:var(--dsw-alias-state-error-primary)}
.dps-notice .dps-btn{height:26px}
.dps-loading{margin:0;padding:24px 0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
.dps-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:24px;background:var(--dsw-alias-bg-mask-1);backdrop-filter:var(--dsw-mask-blur)}
.dps-modal{box-sizing:border-box;display:flex;flex-direction:column;width:min(680px,100%);max-height:min(86vh,780px);overflow:hidden;border-radius:var(--dsw-radius-panel,20px);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-prominent,var(--dsw-shadow-lv3))}
.dps-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:18px 20px 0}
.dps-modal-heading{min-width:0}
.dps-modal-title{margin:0;font-size:16px;font-weight:500;line-height:24px}
.dps-modal-desc{margin:6px 0 0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dps-modal-body{display:flex;flex-direction:column;gap:14px;padding:16px 20px;overflow-y:auto}
.dps-modal-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;padding:12px 20px 16px;border-top:0.5px solid var(--dsw-alias-border-l2)}
.dps-foot-group{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;margin-left:auto}
.dps-field{display:flex;flex-direction:column;gap:6px;min-width:0}
.dps-label{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dps-input,.dps-textarea{box-sizing:border-box;width:100%;padding:8px 10px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:20px}
.dps-input::placeholder,.dps-textarea::placeholder{color:var(--dsw-alias-label-tertiary)}
.dps-textarea{min-height:132px;resize:vertical}
.dps-error{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}
.dps-hint{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.dps-picks{display:flex;flex-direction:column;gap:6px}
.dps-pick{box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;padding:8px 10px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
.dps-pick-title{font-size:13px;font-weight:500;line-height:20px;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.dps-pick-text{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.dps-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@media (max-width:600px){
  .dps-bar{flex-wrap:wrap}
  .dps-preview{flex-basis:100%;order:3}
  .dps-bar-actions{margin-left:auto}
  .dps-backdrop{padding:12px}
  .dps-card-head{flex-wrap:wrap}
  .dps-card-actions{margin-left:auto}
}
.dps-textarea.dps-textarea-small{min-height:72px}
`;

    const API_PATH = 'api/prompt-shelf/state';
    const MAX_TITLE = 200;
    const MAX_CONTENT = 200000;

    function messageOf(error) {
      return error instanceof Error ? error.message : String(error);
    }

    function createShelfStore() {
      let snapshot = { loaded: false, status: 'idle', workspacePrompts: {}, library: [], error: null };
      const listeners = new Set();
      let loadPromise = null;
      let mutationChain = Promise.resolve();

      const emit = () => {
        for (const listener of [...listeners]) listener();
      };
      const replace = (next) => {
        snapshot = next;
        emit();
      };
      const adopt = (state) => {
        replace({
          loaded: true,
          status: 'ready',
          workspacePrompts: state?.workspacePrompts ?? {},
          library: Array.isArray(state?.library) ? state.library : [],
          error: null,
        });
      };
      const request = async (init) => {
        let response;
        try {
          response = await fetch(API_PATH, {
            cache: 'no-store',
            credentials: 'same-origin',
            ...init,
          });
        } catch (error) {
          return { ok: false, error: messageOf(error) };
        }
        let payload = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }
        if (!response.ok || payload === null || payload.ok !== true) {
          return {
            ok: false,
            code: typeof payload?.code === 'string' ? payload.code : undefined,
            error: typeof payload?.error === 'string' ? payload.error : `HTTP ${response.status}`,
          };
        }
        return { ok: true, state: payload.state };
      };
      const ensureLoaded = () => {
        if (snapshot.loaded) return Promise.resolve();
        if (loadPromise !== null) return loadPromise;
        replace({ ...snapshot, status: 'loading', error: null });
        loadPromise = (async () => {
          const result = await request({ method: 'GET' });
          if (result.ok) adopt(result.state);
          else replace({ ...snapshot, status: 'error', error: result.error });
        })().finally(() => { loadPromise = null; });
        return loadPromise;
      };
      const retry = () => {
        replace({ ...snapshot, loaded: false, status: 'idle', error: null });
        return ensureLoaded();
      };
      const refresh = async () => {
        const result = await request({ method: 'GET' });
        if (result.ok) adopt(result.state);
        return result;
      };
      // Mutations run one at a time and publish their own response in order, so
      // a slow earlier write can never overwrite a newer one on screen.
      const mutate = (body) => {
        const run = mutationChain.then(async () => {
          const result = await request({
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(body),
          });
          if (result.ok) adopt(result.state);
          return result;
        });
        mutationChain = run.catch(() => {});
        return run;
      };
      return {
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot() { return snapshot; },
        ensureLoaded,
        refresh,
        retry,
        setWorkspacePrompt: (workspaceId, prompt) => mutate({ action: 'set-workspace-prompt', workspaceId, prompt }),
        addPrompt: (title, content) => mutate({ action: 'add-prompt', title, content }),
        updatePrompt: (id, title, content) => mutate({ action: 'update-prompt', id, title, content }),
        deletePrompt: (id) => mutate({ action: 'delete-prompt', id }),
      };
    }

    const store = createShelfStore();
    const APPLIED_PREFIX = 'prompt-shelf:applied:';
    const appliedFallback = new Map();

    /**
     * What this browser did to one Session's draft. `filled` means the plugin
     * wrote `prompt`; `consumed` means the user changed or emptied it since,
     * so this Session is never filled again. Kept in sessionStorage so a
     * remount or page reload does not refill a cleared composer.
     */
    function readApplied(sessionId) {
      try {
        const raw = window.sessionStorage.getItem(`${APPLIED_PREFIX}${sessionId}`);
        if (raw !== null) {
          const value = JSON.parse(raw);
          if (typeof value?.workspaceId === 'string' && typeof value?.prompt === 'string'
            && (value.state === 'filled' || value.state === 'consumed')) return value;
        }
      } catch {
        // storage can be unavailable; fall through to memory
      }
      return appliedFallback.get(sessionId);
    }

    function writeApplied(sessionId, value) {
      if (value === undefined) appliedFallback.delete(sessionId);
      else appliedFallback.set(sessionId, value);
      try {
        if (value === undefined) window.sessionStorage.removeItem(`${APPLIED_PREFIX}${sessionId}`);
        else window.sessionStorage.setItem(`${APPLIED_PREFIX}${sessionId}`, JSON.stringify(value));
      } catch {
        // the memory copy still covers this page
      }
    }

    async function copyToClipboard(text) {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch {
        // fall through to the selection copy
      }
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        return ok;
      } catch {
        return false;
      }
    }

    function BookmarkGlyph({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M6.5 4.5h11a1 1 0 0 1 1 1V20l-6.5-3.8L5.5 20V5.5a1 1 0 0 1 1-1Z' }),
        h('path', { d: 'M9.2 9.2h5.6M9.2 12.4h3.6' }));
    }

    function CloseGlyph() {
      return h('svg', {
        width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', 'aria-hidden': true, focusable: 'false',
      }, h('path', { d: 'M6 6l12 12M18 6L6 18' }));
    }

    function PromptShelfIcon({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M7 4.2h10a1 1 0 0 1 1 1V20l-6-3.5L6 20V5.2a1 1 0 0 1 1-1Z' }),
        h('path', { d: 'M9.4 9h5.2M9.4 12.2h3.4' }));
    }

    function useDialog(open, onClose, initialFocusRef) {
      const dialogRef = useRef(null);
      const closeRef = useRef(onClose);
      closeRef.current = onClose;
      const restoreRef = useRef(null);
      useEffect(() => {
        if (!open) return undefined;
        const dialog = dialogRef.current;
        const previous = document.activeElement;
        restoreRef.current = previous;
        const priorOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const focusables = () => {
          if (dialog === null) return [];
          return Array.from(dialog.querySelectorAll(
            'button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          )).filter(element => element.getClientRects().length > 0);
        };
        const target = initialFocusRef?.current ?? focusables()[0] ?? dialog;
        target?.focus?.();
        const onKey = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeRef.current();
            return;
          }
          if (event.key !== 'Tab') return;
          const items = focusables();
          if (items.length === 0) {
            event.preventDefault();
            return;
          }
          const first = items[0];
          const last = items[items.length - 1];
          const active = document.activeElement;
          if (event.shiftKey && (active === first || !dialog.contains(active))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
            event.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('keydown', onKey, true);
          document.body.style.overflow = priorOverflow;
          const restore = restoreRef.current;
          restoreRef.current = null;
          // After a delete the opener is already gone; the page then places
          // focus somewhere sensible itself when it notices the missing node.
          if (restore && restore.isConnected && typeof restore.focus === 'function') restore.focus();
        };
      }, [open]);
      return dialogRef;
    }

    function Modal({ title, description, onClose, closeLabel, children, footer, initialFocusRef, confirmClose }) {
      const titleId = useId();
      const descriptionId = useId();
      const guardRef = useRef(confirmClose);
      guardRef.current = confirmClose;
      const requestClose = useRef(() => {});
      requestClose.current = () => {
        if (guardRef.current !== undefined) guardRef.current();
        else onClose();
      };
      const dialogRef = useDialog(true, () => requestClose.current(), initialFocusRef);
      if (typeof document === 'undefined') return null;
      const layer = h('div', {
        className: 'dps-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) requestClose.current();
        },
      },
        h('div', {
          ref: dialogRef,
          className: 'dps-modal',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': titleId,
          ...(description ? { 'aria-describedby': descriptionId } : {}),
          tabIndex: -1,
          onMouseDown: event => event.stopPropagation(),
          onKeyDown: event => event.stopPropagation(),
        },
          h('div', { className: 'dps-modal-head' },
            h('div', { className: 'dps-modal-heading' },
              h('h2', { id: titleId, className: 'dps-modal-title' }, title),
              description ? h('p', { id: descriptionId, className: 'dps-modal-desc' }, description) : null),
            h('button', {
              type: 'button', className: 'dps-iconbtn', 'aria-label': closeLabel,
              onClick: () => { requestClose.current() },
            }, h(CloseGlyph))),
          h('div', { className: 'dps-modal-body' }, children),
          footer ? h('div', { className: 'dps-modal-foot' }, footer) : null));
      return ReactDOM?.createPortal ? ReactDOM.createPortal(layer, document.body) : layer;
    }

    function errorText(t, result, fallback) {
      switch (result?.code) {
        case 'library-full': return t('errLibraryFull')
        case 'not-found': return t('errNotFound')
        case 'invalid-prompt': return t('errInvalidPrompt')
        case 'title-content-required': return t('missingFields')
        case 'invalid-name': return t('errInvalidName')
        default: return fallback
      }
    }

    function PromptFormModal({ t, item, onClose }) {
      const editing = item !== undefined;
      const [title, setTitle] = useState(item?.title ?? '');
      const [content, setContent] = useState(item?.content ?? '');
      const [saving, setSaving] = useState(false);
      const [error, setError] = useState(null);
      const [confirmDiscard, setConfirmDiscard] = useState(false);
      const titleRef = useRef(null);
      const dirty = title !== (item?.title ?? '') || content !== (item?.content ?? '');

      const submit = async (event) => {
        event?.preventDefault?.();
        if (saving) return;
        if (title.trim() === '' || content.trim() === '') {
          setError(t('missingFields'));
          return;
        }
        setSaving(true);
        setError(null);
        const result = editing
          ? await store.updatePrompt(item.id, title.trim(), content)
          : await store.addPrompt(title.trim(), content);
        setSaving(false);
        if (result.ok) onClose('saved');
        else setError(errorText(t, result, t('saveFailed')));
      };

      return h(Modal, {
        title: editing ? t('editTitle') : t('createTitle'),
        onClose,
        closeLabel: t('close'),
        initialFocusRef: titleRef,
        confirmClose: confirmDiscard
          ? () => { setConfirmDiscard(false) }
          : dirty && !saving
            ? () => { setConfirmDiscard(true) }
            : undefined,
        footer: h(Fragment, null,
          confirmDiscard
            ? h('span', { className: 'dps-hint', role: 'status' },
              `${t('unsavedTitle')} ${t('unsavedMessage')} `,
              h('button', {
                type: 'button', className: 'dps-btn', autoFocus: true,
                onClick: () => { setConfirmDiscard(false) },
              }, t('keepEditing')),
              h('button', {
                type: 'button', className: 'dps-btn dps-btn-danger',
                onClick: () => { onClose() },
              }, t('discard')))
            : h('span', { className: 'dps-foot-group' },
              h('button', { type: 'button', className: 'dps-btn', onClick: () => { onClose() } }, t('cancel')),
              h('button', {
                type: 'submit', form: 'dps-prompt-form', className: 'dps-btn dps-btn-primary',
                disabled: saving || title.trim() === '' || content.trim() === '',
              }, saving ? t('saving') : t('save')))),
      },
        h('form', { id: 'dps-prompt-form', onSubmit: submit, style: { display: 'contents' } },
          h('div', { className: 'dps-field' },
            h('label', { className: 'dps-label', htmlFor: 'dps-prompt-title' }, t('name')),
            h('input', {
              ref: titleRef, id: 'dps-prompt-title', className: 'dps-input', type: 'text',
              value: title, maxLength: MAX_TITLE, placeholder: t('namePlaceholder'),
              autoComplete: 'off', onChange: (event) => { setTitle(event.target.value) },
            })),
          h('div', { className: 'dps-field' },
            h('label', { className: 'dps-label', htmlFor: 'dps-prompt-content' }, t('content')),
            h('textarea', {
              id: 'dps-prompt-content', className: 'dps-textarea', value: content,
              maxLength: MAX_CONTENT, placeholder: t('contentPlaceholder'), spellCheck: false,
              onChange: (event) => { setContent(event.target.value) },
            })),
          error ? h('p', { className: 'dps-error', role: 'alert' }, error) : null));
    }

    function DeleteConfirmModal({ t, item, onClose }) {
      const [deleting, setDeleting] = useState(false);
      const [error, setError] = useState(null);
      const cancelRef = useRef(null);
      const submit = async () => {
        if (deleting) return;
        setDeleting(true);
        setError(null);
        const result = await store.deletePrompt(item.id);
        setDeleting(false);
        if (result.ok) onClose('deleted');
        else setError(errorText(t, result, t('deleteFailed')));
      };
      return h(Modal, {
        title: t('deleteTitle'),
        description: t('deleteMessage', { title: item.title }),
        onClose,
        closeLabel: t('close'),
        initialFocusRef: cancelRef,
        footer: h('span', { className: 'dps-foot-group' },
          h('button', { ref: cancelRef, type: 'button', className: 'dps-btn', onClick: () => { onClose() } }, t('cancel')),
          h('button', {
            type: 'button', className: 'dps-btn dps-btn-danger', disabled: deleting, onClick: submit,
          }, deleting ? t('deleting') : t('deleteConfirm'))),
      },
        error ? h('p', { className: 'dps-error', role: 'alert' }, error) : null);
    }

    function WorkspacePromptModal({ t, workspace, stored, onClose }) {
      const [value, setValue] = useState(stored);
      const [saving, setSaving] = useState(false);
      const [error, setError] = useState(null);
      const [confirmClear, setConfirmClear] = useState(false);
      const [confirmDiscard, setConfirmDiscard] = useState(false);
      const textareaRef = useRef(null);
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const library = snapshot.library;
      const dirty = value !== stored;

      const save = async (next) => {
        if (saving) return;
        setSaving(true);
        setError(null);
        const result = await store.setWorkspacePrompt(workspace.workspaceId, next);
        setSaving(false);
        if (result.ok) onClose('saved');
        else setError(errorText(t, result, t('saveFailed')));
      };

      const footer = confirmClear
        ? h('span', { className: 'dps-foot-group' },
          h('span', { className: 'dps-hint', role: 'status' }, t('clearConfirmMessage', { title: workspace.title || workspace.path })),
          h('button', {
            type: 'button', className: 'dps-btn', autoFocus: true,
            onClick: () => { setConfirmClear(false) },
          }, t('cancel')),
          h('button', {
            type: 'button', className: 'dps-btn dps-btn-danger', disabled: saving,
            onClick: () => { void save('') },
          }, t('clearPrompt')))
        : confirmDiscard
          ? h('span', { className: 'dps-hint', role: 'status' },
            `${t('unsavedTitle')} ${t('unsavedMessage')} `,
            h('button', {
              type: 'button', className: 'dps-btn', autoFocus: true,
              onClick: () => { setConfirmDiscard(false) },
            }, t('keepEditing')),
            h('button', {
              type: 'button', className: 'dps-btn dps-btn-danger',
              onClick: () => { onClose() },
            }, t('discard')))
          : h(Fragment, null,
            stored.trim() !== ''
              ? h('button', {
                type: 'button', className: 'dps-btn dps-btn-ghost dps-btn-danger',
                disabled: saving, onClick: () => { setConfirmClear(true) },
              }, t('clearPrompt'))
              : null,
            h('span', { className: 'dps-foot-group' },
              h('button', { type: 'button', className: 'dps-btn', onClick: () => { onClose() } }, t('cancel')),
              h('button', {
                type: 'button', className: 'dps-btn dps-btn-primary',
                disabled: saving || !dirty, onClick: () => { void save(value) },
              }, saving ? t('saving') : t('save'))));

      return h(Modal, {
        title: t('workspacePromptTitle'),
        description: `${t('workspacePromptNote')} (${workspace.title || workspace.path})`,
        onClose,
        closeLabel: t('close'),
        initialFocusRef: textareaRef,
        confirmClose: confirmClear
          ? () => { setConfirmClear(false) }
          : confirmDiscard
            ? () => { setConfirmDiscard(false) }
            : dirty && !saving
              ? () => { setConfirmDiscard(true) }
              : undefined,
        footer,
      },
        h('div', { className: 'dps-field' },
          h('label', { className: 'dps-label', htmlFor: 'dps-workspace-prompt' }, t('promptContent')),
          h('textarea', {
            ref: textareaRef, id: 'dps-workspace-prompt', className: 'dps-textarea', value,
            maxLength: MAX_CONTENT, placeholder: t('promptPlaceholder'), spellCheck: false,
            onChange: (event) => { setValue(event.target.value) },
          })),
        h('div', { className: 'dps-field' },
          h('p', { className: 'dps-label' }, t('fromLibrary')),
          library.length === 0
            ? h('p', { className: 'dps-hint' }, t('libraryEmpty'))
            : h('div', { className: 'dps-picks' }, library.map(entry => h('button', {
              key: entry.id, type: 'button', className: 'dps-pick',
              onClick: () => { setValue(entry.content) },
            },
              h('span', { className: 'dps-pick-title' }, entry.title),
              h('span', { className: 'dps-pick-text' }, entry.content.replace(/\s+/g, ' ').trim()))))),
        error ? h('p', { className: 'dps-error', role: 'alert' }, error) : null);
    }

    function NewSessionPromptBar(props) {
      const { t, sessionId, useSession, useInput, useSessions, useWorkspaces, inputActions } = props;
      const blank = useSession(snapshot => snapshot.blank);
      const openState = useSession(snapshot => snapshot.openState);
      const summaryBlank = useSessions(snapshot => snapshot.byId[sessionId]?.blank);
      const draft = useInput(snapshot => snapshot.draft);
      const phase = useInput(snapshot => snapshot.phase);
      const cwd = useSessions(snapshot => snapshot.byId[sessionId]?.cwd);
      const workspaceItems = useWorkspaces(snapshot => snapshot.items);
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const [editorOpen, setEditorOpen] = useState(false);
      // A non-blank conversation still reads blank while its history opens; the
      // New Session affordances appear only once it is known to be blank.
      const newSession = blank && (openState === 'open' || summaryBlank === true);
      // The prompt this bar put into one Session's draft, remembered across
      // remounts so a field the user changed or emptied is never refilled.
      const handledRef = useRef(null);

      useEffect(() => {
        void store.ensureLoaded();
      }, []);

      const workspace = workspaceItems.find(item => item.sessionIds.includes(sessionId))
        ?? workspaceItems.find(item => item.path === cwd);
      const workspaceId = workspace?.workspaceId;
      const prompt = workspaceId !== undefined ? snapshot.workspacePrompts[workspaceId] ?? '' : '';

      useEffect(() => {
        if (!snapshot.loaded || !newSession || workspaceId === undefined || inputActions === undefined) return;
        if (phase !== 'plain') return;
        let handled = handledRef.current;
        if (handled !== null && handled.sessionId !== sessionId) handled = null;
        if (handled === null) {
          const stored = readApplied(sessionId);
          handled = stored !== undefined && stored.workspaceId === workspaceId
            ? { sessionId, workspaceId, prompt: stored.prompt, state: stored.state }
            : null;
          handledRef.current = handled;
        }
        const markConsumed = () => {
          const next = { sessionId, workspaceId, prompt: handled?.prompt ?? prompt, state: 'consumed' };
          handledRef.current = next;
          writeApplied(sessionId, next);
        };
        // A filled draft that no longer holds our text was edited or emptied by
        // the user: this Session is theirs from now on.
        if (handled !== null && handled.state === 'filled' && draft !== handled.prompt) {
          markConsumed();
          return;
        }
        if (handled !== null && handled.state === 'consumed') return;
        const owned = handled !== null && handled.state === 'filled';
        // Anything else already in the composer (a restored draft, a slash
        // command) is not ours to replace.
        if (draft !== '' && !owned) {
          markConsumed();
          return;
        }
        // Clearing the setting leaves the current draft untouched.
        if (prompt === '') return;
        if (/^\s*\/\S/.test(draft)) return;
        const next = { sessionId, workspaceId, prompt, state: 'filled' };
        handledRef.current = next;
        writeApplied(sessionId, next);
        if (draft !== prompt) inputActions.setDraft(prompt);
      }, [snapshot.loaded, newSession, workspaceId, prompt, draft, phase, sessionId, inputActions]);

      if (!newSession) return null;
      if (!snapshot.loaded) {
        if (snapshot.status !== 'error') return null;
        return h('div', { className: 'dps-bar' },
          h('span', { className: 'dps-chip' }, h(BookmarkGlyph, { size: 14 }), h('span', null, t('projectPrompt'))),
          h('span', { className: 'dps-preview dps-muted' }, t('loadFailed')),
          h('span', { className: 'dps-bar-actions' },
            h('button', { type: 'button', className: 'dps-btn', onClick: () => { void store.retry() } }, t('retry'))));
      }
      if (workspace === undefined) return null;

      const hasPrompt = prompt.trim() !== '';
      const canFill = inputActions !== undefined && draft.trim() === '' && hasPrompt && !editorOpen;

      return h(Fragment, null,
        h('div', { className: 'dps-bar' },
          h('span', { className: 'dps-chip' }, h(BookmarkGlyph, { size: 14 }), h('span', null, t('projectPrompt'))),
          hasPrompt
            ? h('span', { className: 'dps-preview', title: prompt }, prompt.replace(/\s+/g, ' ').trim())
            : h('span', { className: 'dps-preview dps-muted' }, t('noneHint')),
          h('span', { className: 'dps-bar-actions' },
            canFill
              ? h('button', {
                type: 'button', className: 'dps-btn dps-btn-ghost',
                onClick: () => {
                  handledRef.current = { sessionId, workspaceId, prompt, state: 'filled' };
                  writeApplied(sessionId, { workspaceId, prompt, state: 'filled' });
                  inputActions.setDraft(prompt);
                },
              }, t('fill'))
              : null,
            h('button', {
              type: 'button', className: 'dps-btn', onClick: () => { setEditorOpen(true) },
            }, hasPrompt ? t('edit') : t('setPrompt')))),
        editorOpen
          ? h(WorkspacePromptModal, {
            t,
            workspace,
            stored: prompt,
            onClose: () => { setEditorOpen(false) },
          })
          : null);
    }

    function PromptLibraryPage(props) {
      const { t } = props;
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const [editor, setEditor] = useState(null);
      const [deleting, setDeleting] = useState(null);
      const [copiedId, setCopiedId] = useState(null);
      const [copyFailedId, setCopyFailedId] = useState(null);
      const [status, setStatus] = useState('');
      const copyTimer = useRef(null);
      const newRef = useRef(null);
      const listRef = useRef(null);
      const pendingFocus = useRef(null);

      useEffect(() => {
        void store.ensureLoaded().then(() => store.refresh());
        const onVisibility = () => {
          if (document.visibilityState === 'visible') void store.refresh();
        };
        document.addEventListener('visibilitychange', onVisibility);
        return () => {
          document.removeEventListener('visibilitychange', onVisibility);
          if (copyTimer.current !== null) clearTimeout(copyTimer.current);
        };
      }, []);

      // After a delete removes the opener, move keyboard focus to the nearest
      // remaining card action, or to New prompt when the list is now empty.
      useEffect(() => {
        const target = pendingFocus.current;
        if (target === null) return;
        pendingFocus.current = null;
        const card = listRef.current?.querySelector(`[data-prompt-id="${target.id}"]`);
        const fallback = card?.querySelector('button') ?? newRef.current?.querySelector('button');
        fallback?.focus();
      }, [snapshot.library]);

      const closeEditor = (outcome) => {
        setEditor(null);
        if (outcome === 'saved') setStatus(t('savedStatus'));
      };
      const closeDeleting = (outcome) => {
        const item = deleting;
        const index = snapshot.library.findIndex(entry => entry.id === item?.id);
        const next = snapshot.library[index + 1] ?? snapshot.library[index - 1];
        pendingFocus.current = { id: next?.id };
        setDeleting(null);
        if (outcome === 'deleted') setStatus(t('deletedStatus'));
      };

      const onCopy = async (entry) => {
        const ok = await copyToClipboard(entry.content);
        if (copyTimer.current !== null) clearTimeout(copyTimer.current);
        if (ok) {
          setCopiedId(entry.id);
          setCopyFailedId(null);
          setStatus(`${t('copied')}: ${entry.title}`);
        } else {
          setCopyFailedId(entry.id);
          setCopiedId(null);
          setStatus(t('copyFailed'));
        }
        copyTimer.current = setTimeout(() => {
          setCopiedId(null);
          setCopyFailedId(null);
          copyTimer.current = null;
        }, 1800);
      };

      let body;
      if (!snapshot.loaded) {
        if (snapshot.status === 'error') {
          body = h('p', { className: 'dps-notice', role: 'alert' },
            t('libraryLoadFailed'),
            h('button', { type: 'button', className: 'dps-btn', onClick: () => { void store.retry() } }, t('retry')));
        } else {
          body = h('p', { className: 'dps-loading' }, t('loading'));
        }
      } else if (snapshot.library.length === 0) {
        body = h('div', { className: 'dps-empty' },
          h('p', { className: 'dps-empty-title' }, t('emptyTitle')),
          h('p', { className: 'dps-empty-body' }, t('emptyBody')),
          h('button', {
            type: 'button', className: 'dps-btn dps-btn-primary',
            onClick: () => { setEditor({ item: undefined }) },
          }, t('newPrompt')));
      } else {
        body = h('ul', { className: 'dps-list', ref: listRef }, snapshot.library.map(entry => h('li', {
          key: entry.id, className: 'dps-card', 'data-prompt-id': entry.id,
        },
          h('div', { className: 'dps-card-head' },
            h('h2', { className: 'dps-card-title' }, entry.title),
            h('div', { className: 'dps-card-actions' },
              h('button', {
                type: 'button', className: 'dps-btn dps-btn-ghost',
                'aria-label': t('confirmCopy', { title: entry.title }),
                onClick: () => { void onCopy(entry) },
              }, copiedId === entry.id ? t('copied') : copyFailedId === entry.id ? t('copyFailed') : t('copy')),
              h('button', {
                type: 'button', className: 'dps-btn dps-btn-ghost',
                'aria-label': t('confirmEdit', { title: entry.title }),
                onClick: () => { setEditor({ item: entry }) },
              }, t('edit')),
              h('button', {
                type: 'button', className: 'dps-btn dps-btn-ghost dps-btn-danger',
                'aria-label': t('confirmDelete', { title: entry.title }),
                onClick: () => { setDeleting(entry) },
              }, t('delete')))),
          h('p', { className: 'dps-card-content' }, entry.content))));
      }

      return h('div', { className: 'dps-page' },
        h('p', { className: 'dps-sr', role: 'status', 'aria-live': 'polite' }, status),
        h('header', { className: 'dps-page-head' },
          h('div', { className: 'dps-page-heading' },
            h('h1', { className: 'dps-page-title' }, t('title')),
            h('p', { className: 'dps-page-subtitle' }, t('subtitle'))),
          h('button', {
            ref: newRef, type: 'button', className: 'dps-btn dps-btn-primary',
            onClick: () => { setEditor({ item: undefined }) },
          }, t('newPrompt'))),
        body,
        editor !== null
          ? h(PromptFormModal, {
            t,
            item: editor.item,
            onClose: closeEditor,
          })
          : null,
        deleting !== null
          ? h(DeleteConfirmModal, {
            t,
            item: deleting,
            onClose: closeDeleting,
          })
          : null);
    }
    function apply(ctx) {
      const t = ctx.locale.bind(NS);
      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'prompt-shelf: dictionaries');
      ctx.effect(() => {
        const tag = document.createElement('style');
        tag.dataset.plugin = 'prompt-shelf';
        tag.textContent = CSS;
        document.head.append(tag);
        return () => { tag.remove() };
      }, 'prompt-shelf: styles');

      ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
        name: 'conversation.input.dock',
        id: 'prompt-shelf',
        order: 30,
        locale: NS,
      }, NewSessionPromptBar));

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: 'prompt-shelf',
        locale: NS,
      }, PromptLibraryPage));

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: 'prompt-shelf',
        order: 5,
        label: () => t('panel'),
        locale: NS,
      }, PromptShelfIcon));
    }

    return {
      name: 'prompt-shelf',
      inject: ['slots', 'locale'],
      apply,
    };
  },
});
