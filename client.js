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
      newSessionHint: 'A workspace keeps one reusable New Session draft: starting another new conversation returns to it. Send or clear the current draft to get a fresh one.',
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
      tags: 'Tags',
      tagsPlaceholder: 'Comma-separated, e.g. coding, review',
      allTags: 'All',
      noTagMatches: 'No prompts carry this tag.',
      clickTitleToCopy: 'Click the title to copy this prompt',
      copyTitle: 'Copy “{title}”',
      autoFill: 'Auto-fill',
      autoFillOn: 'Auto-fill on',
      autoFillHint: 'Automatically place the default prompt in the composer of every new conversation in this workspace.',
      autoFillEnabledStatus: 'Auto-fill enabled',
      autoFillDisabledStatus: 'Auto-fill disabled',
      hideBar: 'Hide',
      hideBarHint: 'Hide the Project prompt bar on new conversations in this workspace (auto-fill keeps working); restore it from the icon at the top right of the New Session page.',
      restoreBar: 'Show Project prompt',
      restoreBarHint: 'Show the Project prompt bar again on new conversations in this workspace.',
      prefsFailed: 'Could not save the setting.',
      errInvalidPrefs: 'The setting could not be saved.',
      pickerOpen: 'Insert from prompt library',
      pickerTitle: 'Prompt library',
      pickerHint: 'Click a prompt to insert it at the caret, or at the end of the composer.',
      pickerSearch: 'Search prompts…',
      pickerNoMatch: 'No matching prompts.',
      pickerBusy: 'The composer is busy; try again in a moment.',
      inserted: 'Inserted',
      insertFailed: 'Insert failed',
      insertAria: 'Insert “{title}” into the composer',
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
      newSessionHint: '每个工作区只保留一个可复用的「新会话」草稿：再次新建会回到同一个新会话。发送或清空当前草稿后，下一个新会话才会重新自动填入。',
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
      tags: '标签',
      tagsPlaceholder: '用逗号分隔，例如：编码, 审查',
      allTags: '全部',
      noTagMatches: '没有带这个标签的 Prompt。',
      clickTitleToCopy: '点击标题即可复制这条 Prompt',
      copyTitle: '复制「{title}」',
      autoFill: '自动填入',
      autoFillOn: '自动填入已开启',
      autoFillHint: '开启后，此工作区每次新建对话都会自动把默认 Prompt 填入输入框，无需手动点击。',
      autoFillEnabledStatus: '已开启自动填入',
      autoFillDisabledStatus: '已关闭自动填入',
      hideBar: '隐藏',
      hideBarHint: '隐藏此工作区新对话中的项目 Prompt 栏（不影响自动填入）；可在新对话主页右上角的图标处恢复显示。',
      restoreBar: '恢复显示项目 Prompt',
      restoreBarHint: '重新在此工作区的新对话中显示项目 Prompt 栏。',
      prefsFailed: '保存设置失败。',
      errInvalidPrefs: '设置无法保存。',
      pickerOpen: '从 Prompt 仓库插入',
      pickerTitle: 'Prompt 仓库',
      pickerHint: '点击 Prompt 即插入到光标处；无光标时追加到输入框末尾。',
      pickerSearch: '搜索 Prompt…',
      pickerNoMatch: '没有匹配的 Prompt。',
      pickerBusy: '输入框正忙，请稍后再试。',
      inserted: '已插入',
      insertFailed: '插入失败',
      insertAria: '将「{title}」插入输入框',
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
.dps-pick .dps-tags{max-width:100%}
.dps-pick .dps-tag{pointer-events:none}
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
.dps-title-btn{box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;max-width:100%;margin:0;padding:2px 4px;border:0;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;font-weight:500;line-height:22px;text-align:left;cursor:pointer}
.dps-title-btn>span{min-width:0;overflow-wrap:anywhere}
.dps-title-btn svg{flex:none;color:var(--dsw-alias-label-tertiary)}
.dps-title-btn:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.dps-title-btn:active{background:var(--dsw-alias-interactive-bg-active)}
@media (hover:hover){.dps-title-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.dps-title-btn:hover svg{color:var(--dsw-alias-label-secondary)}}
.dps-tags{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.dps-tag{display:inline-flex;align-items:center;max-width:180px;padding:1px 8px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:18px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.dps-filter{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 14px}
.dps-filter-btn{box-sizing:border-box;display:inline-flex;align-items:center;padding:2px 10px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;cursor:pointer}
.dps-filter-btn:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
@media (hover:hover){.dps-filter-btn:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.dps-filter-btn[aria-pressed="true"]{border-color:transparent;background:var(--dsw-alias-button-primary-fill,var(--dsw-alias-brand-primary));color:var(--dsw-alias-label-primary-foreground,var(--dsw-alias-label-on-color))}
.dps-btn-active{border-color:transparent;background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary))}
.dps-hero-restore{box-sizing:border-box;display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 8px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer}
.dps-hero-restore:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
@media (hover:hover){.dps-hero-restore:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}
.dps-hero-restore:active{background:var(--dsw-alias-interactive-bg-active)}
.dps-hero-error{font-size:11px;line-height:16px;color:var(--dsw-alias-state-error-primary);white-space:nowrap}
.dps-fab{box-sizing:border-box;flex:none;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:999px;background:var(--dsw-specific-selector,var(--dsw-alias-interactive-bg-hover));color:var(--dsw-alias-label-primary);cursor:pointer}
.dps-fab:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.dps-fab[aria-expanded="true"]{color:var(--dsw-alias-state-business-primary,var(--dsw-alias-brand-primary));background:var(--dsw-alias-interactive-bg-active)}
@media (hover:hover){.dps-fab:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.dps-fab:active{background:var(--dsw-alias-interactive-bg-active)}
.dps-pop{position:fixed;z-index:1000;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-panel,20px);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-elevation-prominent,var(--dsw-shadow-lv3));animation:dps-pop-in .14s ease-out;--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2)}
@keyframes dps-pop-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.dps-pop{animation:none}}
.dps-pop-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 0 16px}
.dps-pop-title{margin:0;display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:500;line-height:20px}
.dps-pop-hint{margin:2px 0 0;padding:0 16px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
.dps-pop-search{box-sizing:border-box;width:calc(100% - 32px);margin:10px 16px 0;padding:6px 10px;border:0.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm,8px);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px}
.dps-pop-search::placeholder{color:var(--dsw-alias-label-tertiary)}
.dps-pop-search:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}
.dps-pop-tags{display:flex;flex-wrap:wrap;gap:6px;padding:10px 16px 0}
.dps-pop-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin:0;padding:10px 10px 12px;list-style:none;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2) transparent}
.dps-pop-list::-webkit-scrollbar{width:8px}
.dps-pop-list::-webkit-scrollbar-track{background:transparent;margin:4px}
.dps-pop-list::-webkit-scrollbar-thumb{border-radius:4px;background:var(--dsw-alias-scrollbar-bg-l2)}
.dps-pop-list::-webkit-scrollbar-thumb:hover{background:var(--dsw-alias-scrollbar-hover-l2)}
.dps-pop-item{box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%;padding:8px 10px;border:0;border-radius:var(--dsw-radius-sm,8px);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
.dps-pop-item:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:-2px}
@media (hover:hover){.dps-pop-item:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.dps-pop-item:active{background:var(--dsw-alias-interactive-bg-active)}
.dps-pop-item-head{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-width:0}
.dps-pop-item-title{min-width:0;font-size:13px;font-weight:500;line-height:20px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.dps-pop-item-text{margin:0;max-width:100%;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}
.dps-pop-flash{flex:none;display:inline-flex;align-items:center;gap:4px;font-size:11px;line-height:16px;color:var(--dsw-alias-state-success-primary,var(--dsw-alias-state-business-primary))}
.dps-pop-flash-bad{color:var(--dsw-alias-state-error-primary)}
.dps-pop-empty{margin:0;padding:20px 16px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);text-align:center}
.dps-pop .dps-tags{max-width:100%}
.dps-pop .dps-tag{pointer-events:none}
`;

    const API_PATH = 'api/prompt-shelf/state';
    const MAX_TITLE = 200;
    const MAX_CONTENT = 200000;
    const MAX_TAGS = 12;
    const MAX_TAG_CHARS = 40;

    function parseTags(text) {
      const seen = new Set();
      const tags = [];
      for (const raw of String(text).split(/[,，、;；\n]/)) {
        if (tags.length >= MAX_TAGS) break;
        const tag = raw.trim().slice(0, MAX_TAG_CHARS);
        if (tag === '' || seen.has(tag)) continue;
        seen.add(tag);
        tags.push(tag);
      }
      return tags;
    }

    function tagsOf(entry) {
      return Array.isArray(entry?.tags) ? entry.tags : [];
    }

    function messageOf(error) {
      return error instanceof Error ? error.message : String(error);
    }

    function createShelfStore() {
      let snapshot = { loaded: false, status: 'idle', workspacePrompts: {}, workspacePrefs: {}, library: [], error: null };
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
          workspacePrefs: state?.workspacePrefs ?? {},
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
      const refresh = () => {
        // GETs join the same chain as mutations so a tab-focus refresh can
        // never publish state older than an in-flight save.
        const run = mutationChain.then(async () => {
          const result = await request({ method: 'GET' });
          if (result.ok) adopt(result.state);
          return result;
        });
        mutationChain = run.catch(() => {});
        return run;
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
        setWorkspacePrefs: (workspaceId, prefs) => mutate({ action: 'set-workspace-prefs', workspaceId, ...prefs }),
        addPrompt: (title, content, tags) => mutate({ action: 'add-prompt', title, content, tags }),
        updatePrompt: (id, title, content, tags) => mutate({ action: 'update-prompt', id, title, content, tags }),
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

    function CopyGlyph({ size = 14 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
      },
        h('rect', { x: 9, y: 9, width: 11, height: 11, rx: 2 }),
        h('path', { d: 'M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1' }));
    }

    function EyeGlyph({ size = 15 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z' }),
        h('circle', { cx: 12, cy: 12, r: 2.6 }));
    }

    function EyeOffGlyph({ size = 14 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
      },
        h('path', { d: 'M4 4l16 16' }),
        h('path', { d: 'M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17.4 17.4 0 0 1-2.7 3.4M6.6 6.9A16.8 16.8 0 0 0 2.5 12S6 18 12 18a9.5 9.5 0 0 0 3.5-.7' }),
        h('path', { d: 'M9.9 10.2a2.8 2.8 0 0 0 3.9 3.9' }));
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
        case 'invalid-prefs': return t('errInvalidPrefs')
        default: return fallback
      }
    }

    function PromptFormModal({ t, item, onClose }) {
      const editing = item !== undefined;
      const initialTags = tagsOf(item).join(', ');
      const [title, setTitle] = useState(item?.title ?? '');
      const [content, setContent] = useState(item?.content ?? '');
      const [tagsText, setTagsText] = useState(initialTags);
      const [saving, setSaving] = useState(false);
      const [error, setError] = useState(null);
      const [confirmDiscard, setConfirmDiscard] = useState(false);
      const titleRef = useRef(null);
      const dirty = title !== (item?.title ?? '') || content !== (item?.content ?? '') || tagsText !== initialTags;

      const submit = async (event) => {
        event?.preventDefault?.();
        if (saving) return;
        if (title.trim() === '' || content.trim() === '') {
          setError(t('missingFields'));
          return;
        }
        setSaving(true);
        setError(null);
        const tags = parseTags(tagsText);
        const result = editing
          ? await store.updatePrompt(item.id, title.trim(), content, tags)
          : await store.addPrompt(title.trim(), content, tags);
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
              h('button', {
                type: 'button', className: 'dps-btn',
                onClick: () => {
                  if (dirty && !saving) setConfirmDiscard(true);
                  else onClose();
                },
              }, t('cancel')),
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
          h('div', { className: 'dps-field' },
            h('label', { className: 'dps-label', htmlFor: 'dps-prompt-tags' }, t('tags')),
            h('input', {
              id: 'dps-prompt-tags', className: 'dps-input', type: 'text',
              value: tagsText, maxLength: MAX_TAGS * (MAX_TAG_CHARS + 2),
              placeholder: t('tagsPlaceholder'), autoComplete: 'off',
              onChange: (event) => { setTagsText(event.target.value) },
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
      const [prefSaving, setPrefSaving] = useState(false);
      const [error, setError] = useState(null);
      const [confirmClear, setConfirmClear] = useState(false);
      const [confirmDiscard, setConfirmDiscard] = useState(false);
      const [prefStatus, setPrefStatus] = useState('');
      // Set when the discard confirmation was raised by Hide: confirming then
      // hides the bar instead of merely closing the modal.
      const hideOnDiscardRef = useRef(false);
      const textareaRef = useRef(null);
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const library = snapshot.library;
      const prefs = snapshot.workspacePrefs[workspace.workspaceId] ?? {};
      const autoFill = prefs.autoFill === true;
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

      const setPref = async (patch, closeOnSuccess) => {
        if (prefSaving) return;
        setPrefSaving(true);
        setError(null);
        const result = await store.setWorkspacePrefs(workspace.workspaceId, patch);
        setPrefSaving(false);
        if (result.ok) {
          if (patch.autoFill !== undefined) setPrefStatus(patch.autoFill ? t('autoFillEnabledStatus') : t('autoFillDisabledStatus'));
          if (closeOnSuccess) onClose();
        } else setError(errorText(t, result, t('prefsFailed')));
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
              onClick: () => { hideOnDiscardRef.current = false; setConfirmDiscard(false) },
            }, t('keepEditing')),
            h('button', {
              type: 'button', className: 'dps-btn dps-btn-danger',
              onClick: () => {
                const hide = hideOnDiscardRef.current;
                hideOnDiscardRef.current = false;
                setConfirmDiscard(false);
                if (hide) void setPref({ hidden: true }, true);
                else onClose();
              },
            }, t('discard')))
          : h(Fragment, null,
            h('button', {
              type: 'button',
              className: autoFill ? 'dps-btn dps-btn-active' : 'dps-btn',
              'aria-pressed': autoFill,
              title: t('autoFillHint'),
              disabled: prefSaving,
              onClick: () => { void setPref({ autoFill: !autoFill }, false) },
            }, autoFill ? t('autoFillOn') : t('autoFill')),
            h('button', {
              type: 'button', className: 'dps-btn dps-btn-ghost',
              title: t('hideBarHint'),
              disabled: prefSaving,
              onClick: () => {
                // Hiding closes the modal; unsaved prompt edits go through the
                // same discard confirmation as every other close path.
                if (dirty && !saving) {
                  hideOnDiscardRef.current = true;
                  setConfirmDiscard(true);
                } else void setPref({ hidden: true }, true);
              },
            }, h(EyeOffGlyph), t('hideBar')),
            stored.trim() !== ''
              ? h('button', {
                type: 'button', className: 'dps-btn dps-btn-ghost dps-btn-danger',
                disabled: saving, onClick: () => { setConfirmClear(true) },
              }, t('clearPrompt'))
              : null,
            h('span', { className: 'dps-foot-group' },
              h('button', {
                type: 'button', className: 'dps-btn',
                onClick: () => {
                  if (dirty && !saving) setConfirmDiscard(true);
                  else onClose();
                },
              }, t('cancel')),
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
            ? () => { hideOnDiscardRef.current = false; setConfirmDiscard(false) }
            : dirty && !saving
              ? () => { setConfirmDiscard(true) }
              : undefined,
        footer,
      },
        h('p', { className: 'dps-sr', role: 'status', 'aria-live': 'polite' }, prefStatus),
        h('div', { className: 'dps-field' },
          h('label', { className: 'dps-label', htmlFor: 'dps-workspace-prompt' }, t('promptContent')),
          h('textarea', {
            ref: textareaRef, id: 'dps-workspace-prompt', className: 'dps-textarea', value,
            maxLength: MAX_CONTENT, placeholder: t('promptPlaceholder'), spellCheck: false,
            onChange: (event) => { setValue(event.target.value) },
          })),
        h('p', { className: 'dps-hint' }, t('autoFillHint')),
        h('p', { className: 'dps-hint' }, t('newSessionHint')),
        h('div', { className: 'dps-field' },
          h('p', { className: 'dps-label' }, t('fromLibrary')),
          library.length === 0
            ? h('p', { className: 'dps-hint' }, t('libraryEmpty'))
            : h('div', { className: 'dps-picks' }, library.map(entry => h('button', {
              key: entry.id, type: 'button', className: 'dps-pick',
              onClick: () => { setValue(entry.content) },
            },
              h('span', { className: 'dps-pick-title' }, entry.title),
              tagsOf(entry).length > 0
                ? h('span', { className: 'dps-tags' }, tagsOf(entry).map(tag => h('span', { key: tag, className: 'dps-tag' }, tag)))
                : null,
              h('span', { className: 'dps-pick-text' }, entry.content.replace(/\s+/g, ' ').trim()))))),
        error ? h('p', { className: 'dps-error', role: 'alert' }, error) : null);
    }

    /** Resolve the workspace a Session belongs to from the live workspace list. */
    function resolveWorkspace(workspaceItems, sessionId, cwd) {
      return workspaceItems.find(item => item.sessionIds.includes(sessionId))
        ?? workspaceItems.find(item => item.path === cwd);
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
      const [prefSaving, setPrefSaving] = useState(false);
      const [prefError, setPrefError] = useState(false);
      // A non-blank conversation still reads blank while its history opens; the
      // New Session affordances appear only once it is known to be blank.
      const newSession = blank && (openState === 'open' || summaryBlank === true);
      // The prompt this bar put into one Session's draft, remembered across
      // remounts so a field the user changed or emptied is never refilled.
      const handledRef = useRef(null);

      useEffect(() => {
        void store.ensureLoaded();
      }, []);

      const workspace = resolveWorkspace(workspaceItems, sessionId, cwd);
      const workspaceId = workspace?.workspaceId;
      const prompt = workspaceId !== undefined ? snapshot.workspacePrompts[workspaceId] ?? '' : '';
      const prefs = workspaceId !== undefined ? snapshot.workspacePrefs[workspaceId] ?? {} : {};
      const autoFill = prefs.autoFill === true;
      // Hidden by default in every workspace: the bar appears only after the
      // user explicitly restores it from the New Session corner control.
      const hidden = prefs.hidden !== false;

      useEffect(() => {
        if (!snapshot.loaded || !newSession || workspaceId === undefined || inputActions === undefined) return;
        let handled = handledRef.current;
        if (handled !== null && handled.sessionId !== sessionId) handled = null;
        if (handled === null) {
          const stored = readApplied(sessionId);
          handled = stored !== undefined && stored.workspaceId === workspaceId
            ? { sessionId, workspaceId, prompt: stored.prompt, state: stored.state }
            : null;
          handledRef.current = handled;
        }
        // A filled draft that no longer holds our text was edited or emptied by
        // the user: this Session is theirs from now on. Tracked even while
        // auto-fill is off, so a later manual fill or toggle is not undone by
        // a stale 'filled' record.
        if (handled !== null && handled.state === 'filled' && draft !== handled.prompt) {
          const consumed = { sessionId, workspaceId, prompt: handled.prompt, state: 'consumed' };
          handledRef.current = consumed;
          writeApplied(sessionId, consumed);
          return;
        }
        // Auto-fill is opt-in per workspace and independent of the bar's
        // visibility: hiding the bar only removes the UI, not the fill.
        if (!autoFill) return;
        if (phase !== 'plain') return;
        if (handled !== null && handled.state === 'consumed') return;
        const owned = handled !== null && handled.state === 'filled';
        // Anything else already in the composer (a restored draft, a slash
        // command) is not ours to replace. A draft that already equals the
        // prompt (e.g. filled before auto-fill was switched on) counts as ours.
        if (draft !== '' && !owned && draft !== prompt) {
          const consumed = { sessionId, workspaceId, prompt: handled?.prompt ?? prompt, state: 'consumed' };
          handledRef.current = consumed;
          writeApplied(sessionId, consumed);
          return;
        }
        // Clearing the setting leaves the current draft untouched.
        if (prompt === '') return;
        if (/^\s*\/\S/.test(draft)) return;
        const next = { sessionId, workspaceId, prompt, state: 'filled' };
        handledRef.current = next;
        writeApplied(sessionId, next);
        if (draft !== prompt) inputActions.setDraft(prompt);
      }, [snapshot.loaded, newSession, workspaceId, prompt, draft, phase, sessionId, inputActions, autoFill]);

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
      // The hidden check runs only once the store is loaded, so a hidden
      // workspace never flashes the bar (or the load-error retry bar) while
      // the state request is in flight.
      if (hidden) return null;

      const hasPrompt = prompt.trim() !== '';
      const canFill = inputActions !== undefined && phase === 'plain' && draft.trim() === '' && hasPrompt && !editorOpen;

      const hide = async () => {
        if (prefSaving || workspaceId === undefined) return;
        setPrefSaving(true);
        setPrefError(false);
        const result = await store.setWorkspacePrefs(workspaceId, { hidden: true });
        setPrefSaving(false);
        if (result.ok) {
          // This bar unmounts now; hand keyboard focus to the restore chip
          // that appears in the New Session row.
          requestAnimationFrame(() => {
            document.querySelector('.dps-hero-restore')?.focus();
          });
        } else setPrefError(true);
      };

      return h(Fragment, null,
        h('div', { className: 'dps-bar' },
          h('span', { className: 'dps-chip' }, h(BookmarkGlyph, { size: 14 }), h('span', null, t('projectPrompt'))),
          hasPrompt
            ? h('span', { className: 'dps-preview', title: prompt }, prompt.replace(/\s+/g, ' ').trim())
            : h('span', { className: 'dps-preview dps-muted' }, t('noneHint')),
          autoFill && hasPrompt
            ? h('span', { className: 'dps-tag', title: t('autoFillHint') }, t('autoFillOn'))
            : null,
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
            }, hasPrompt ? t('edit') : t('setPrompt')),
            h('button', {
              type: 'button', className: 'dps-iconbtn',
              'aria-label': t('hideBar'), title: t('hideBarHint'),
              disabled: prefSaving, onClick: () => { void hide() },
            }, h(EyeOffGlyph)))),
        prefError
          ? h('p', { className: 'dps-error', role: 'alert' }, t('prefsFailed'))
          : null,
        editorOpen
          ? h(WorkspacePromptModal, {
            t,
            workspace,
            stored: prompt,
            onClose: () => { setEditorOpen(false) },
          })
          : null);
    }

    /**
     * Top-right corner of the New Session home row: a small restore control
     * shown only while this workspace's Project prompt bar is hidden.
     */
    function HeroRestoreControl(props) {
      const { t, sessionId, useSession, useSessions, useWorkspaces } = props;
      const blank = useSession(snapshot => snapshot.blank);
      const openState = useSession(snapshot => snapshot.openState);
      const summaryBlank = useSessions(snapshot => snapshot.byId[sessionId]?.blank);
      const cwd = useSessions(snapshot => snapshot.byId[sessionId]?.cwd);
      const workspaceItems = useWorkspaces(snapshot => snapshot.items);
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const [saving, setSaving] = useState(false);
      const [failed, setFailed] = useState(false);

      useEffect(() => {
        void store.ensureLoaded();
      }, []);

      const newSession = blank && (openState === 'open' || summaryBlank === true);
      if (!newSession || !snapshot.loaded) return null;
      const workspace = resolveWorkspace(workspaceItems, sessionId, cwd);
      const workspaceId = workspace?.workspaceId;
      if (workspaceId === undefined) return null;
      const prefs = snapshot.workspacePrefs[workspaceId] ?? {};
      if (prefs.hidden === false) return null;

      const restore = async () => {
        if (saving) return;
        setSaving(true);
        setFailed(false);
        const result = await store.setWorkspacePrefs(workspaceId, { hidden: false });
        setSaving(false);
        if (result.ok) {
          // This chip unmounts now; hand keyboard focus to the restored bar.
          requestAnimationFrame(() => {
            document.querySelector('.dps-bar button')?.focus();
          });
        } else setFailed(true);
      };

      return h(Fragment, null,
        h('button', {
          type: 'button', className: 'dps-hero-restore',
          'aria-label': t('restoreBar'), title: t('restoreBarHint'),
          disabled: saving, onClick: () => { void restore() },
        }, h(EyeGlyph), h('span', null, t('restoreBar'))),
        failed
          ? h('span', { className: 'dps-hero-error', role: 'alert' }, t('prefsFailed'))
          : null);
    }

    /**
     * Composer-toolbar trigger + floating picker: lists the prompt library in
     * a small panel above the composer; clicking a prompt inserts its content
     * into the current Session's draft at the caret (or the end). The panel
     * portals to the document body because the composer seat is the containing
     * block for fixed-position descendants.
     */
    function PromptInsertPicker(props) {
      const { t, sessionId, useInput, inputActions } = props;
      const draft = useInput(snapshot => snapshot.draft);
      const phase = useInput(snapshot => snapshot.phase);
      const occurrences = useInput(snapshot => snapshot.occurrences);
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const [open, setOpen] = useState(false);
      const [query, setQuery] = useState('');
      const [tag, setTag] = useState(null);
      const [flash, setFlash] = useState(null);
      const [box, setBox] = useState(null);
      const triggerRef = useRef(null);
      const popRef = useRef(null);
      const searchRef = useRef(null);
      const flashTimer = useRef(null);

      useEffect(() => {
        void store.ensureLoaded();
        return () => { if (flashTimer.current !== null) clearTimeout(flashTimer.current) };
      }, []);

      // A session switch closes the panel; the draft it targeted is gone.
      useEffect(() => { setOpen(false); setFlash(null) }, [sessionId]);

      const close = (returnFocus) => {
        setOpen(false);
        setQuery('');
        setTag(null);
        setFlash(null);
        if (returnFocus) triggerRef.current?.focus();
      };

      useEffect(() => {
        if (!open) return undefined;
        const place = () => {
          const el = triggerRef.current;
          if (el === null) return;
          const r = el.getBoundingClientRect();
          const width = Math.min(360, window.innerWidth - 24);
          const left = Math.min(Math.max(12, r.left), window.innerWidth - width - 12);
          // Anchor to the whole composer card, not the toolbar row: the panel
          // floats above the card so it never covers the draft being edited.
          const card = el.closest('[data-composer-card]');
          const topEdge = card !== null ? card.getBoundingClientRect().top : r.top;
          const above = topEdge - 20;
          if (above >= 220) {
            setBox({ left, width, bottom: window.innerHeight - topEdge + 8, maxHeight: Math.min(440, above) });
          } else {
            setBox({ left, width, top: r.bottom + 8, maxHeight: Math.max(160, window.innerHeight - r.bottom - 20) });
          }
        };
        place();
        const onKey = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            close(true);
          }
        };
        const onDown = (event) => {
          if (popRef.current?.contains(event.target) || triggerRef.current?.contains(event.target)) return;
          close(false);
        };
        document.addEventListener('keydown', onKey, true);
        document.addEventListener('pointerdown', onDown, true);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        // The slot mounts the panel one commit after `open` flips, so focus
        // the search field once the node exists.
        const focusFrame = requestAnimationFrame(() => { searchRef.current?.focus() });
        return () => {
          cancelAnimationFrame(focusFrame);
          document.removeEventListener('keydown', onKey, true);
          document.removeEventListener('pointerdown', onDown, true);
          window.removeEventListener('resize', place);
          window.removeEventListener('scroll', place, true);
        };
      }, [open]);

      const insert = (entry) => {
        if (inputActions === undefined) return;
        if (phase !== 'plain') {
          setFlash({ id: entry.id, state: 'busy' });
        } else {
          const span = inputActions.captureInsertion();
          let text = entry.content;
          // Appending at the end of a non-empty draft reads better on its own
          // line — but never after a leading `/` command token, which must
          // stay a single line. A mid-text caret insertion stays verbatim.
          const atEnd = span.start === span.end && span.start >= draft.length;
          if (occurrences.length === 0 && atEnd && draft !== ''
            && !/\n$/.test(draft) && !/^\s*\/\S/.test(draft)) text = `\n${text}`;
          const ok = inputActions.insertText(text, span);
          setFlash({ id: entry.id, state: ok ? 'ok' : 'fail' });
        }
        if (flashTimer.current !== null) clearTimeout(flashTimer.current);
        flashTimer.current = setTimeout(() => { setFlash(null); flashTimer.current = null }, 1400);
      };

      const library = snapshot.library;
      const allTags = [...new Set(library.flatMap(entry => tagsOf(entry)))];
      const activeTag = tag !== null && allTags.includes(tag) ? tag : null;
      const q = query.trim().toLowerCase();
      const items = library.filter(entry => (activeTag === null || tagsOf(entry).includes(activeTag))
        && (q === '' || entry.title.toLowerCase().includes(q) || entry.content.toLowerCase().includes(q)
          || tagsOf(entry).some(value => value.toLowerCase().includes(q))));

      const trigger = h('button', {
        ref: triggerRef, type: 'button', className: 'dps-fab',
        'aria-label': t('pickerOpen'), title: t('pickerOpen'),
        'aria-haspopup': 'dialog', 'aria-expanded': open,
        // Keep the composer's caret: the insertion lands where the user left it.
        onMouseDown: (event) => { event.preventDefault() },
        onClick: () => { if (open) close(true); else setOpen(true) },
      }, h(BookmarkGlyph, { size: 15 }));

      if (!open || box === null || typeof document === 'undefined') return trigger;

      let body;
      if (!snapshot.loaded) {
        body = snapshot.status === 'error'
          ? h('p', { className: 'dps-pop-empty', role: 'alert' },
            t('libraryLoadFailed'), ' ',
            h('button', { type: 'button', className: 'dps-btn', onClick: () => { void store.retry() } }, t('retry')))
          : h('p', { className: 'dps-pop-empty' }, t('loading'));
      } else if (library.length === 0) {
        body = h('p', { className: 'dps-pop-empty' }, t('libraryEmpty'));
      } else if (items.length === 0) {
        body = h('p', { className: 'dps-pop-empty' }, q !== '' || activeTag !== null ? t('pickerNoMatch') : t('libraryEmpty'));
      } else {
        body = h('ul', { className: 'dps-pop-list' }, items.map(entry => h('li', { key: entry.id },
          h('button', {
            type: 'button', className: 'dps-pop-item',
            'aria-label': t('insertAria', { title: entry.title }),
            onClick: () => { insert(entry) },
          },
            h('span', { className: 'dps-pop-item-head' },
              h('span', { className: 'dps-pop-item-title' }, entry.title),
              flash !== null && flash.id === entry.id
                ? h('span', {
                  className: flash.state === 'ok' ? 'dps-pop-flash' : 'dps-pop-flash dps-pop-flash-bad',
                  role: 'status',
                }, flash.state === 'ok' ? t('inserted') : flash.state === 'busy' ? t('pickerBusy') : t('insertFailed'))
                : null),
            tagsOf(entry).length > 0
              ? h('span', { className: 'dps-tags' }, tagsOf(entry).map(value => h('span', { key: value, className: 'dps-tag' }, value)))
              : null,
            h('span', { className: 'dps-pop-item-text' }, entry.content)))));
      }

      const panel = h('div', {
        ref: popRef, className: 'dps-pop', role: 'dialog', 'aria-label': t('pickerTitle'),
        style: {
          left: box.left, width: box.width, maxHeight: box.maxHeight,
          ...(box.bottom !== undefined ? { bottom: box.bottom } : { top: box.top }),
        },
      },
        h('div', { className: 'dps-pop-head' },
          h('p', { className: 'dps-pop-title' }, h(BookmarkGlyph, { size: 14 }), t('pickerTitle')),
          h('button', {
            type: 'button', className: 'dps-iconbtn', 'aria-label': t('close'),
            onClick: () => { close(true) },
          }, h(CloseGlyph))),
        h('p', { className: 'dps-pop-hint' }, t('pickerHint')),
        h('input', {
          ref: searchRef, className: 'dps-pop-search', type: 'text',
          value: query, placeholder: t('pickerSearch'), autoComplete: 'off',
          'aria-label': t('pickerSearch'),
          onChange: (event) => { setQuery(event.target.value) },
        }),
        allTags.length > 0
          ? h('div', { className: 'dps-pop-tags', role: 'group', 'aria-label': t('tags') },
            h('button', {
              type: 'button', className: 'dps-filter-btn', 'aria-pressed': activeTag === null,
              onClick: () => { setTag(null) },
            }, t('allTags')),
            allTags.map(value => h('button', {
              key: value, type: 'button', className: 'dps-filter-btn', 'aria-pressed': activeTag === value,
              onClick: () => { setTag(value) },
            }, value)))
          : null,
        body);

      return h(Fragment, null, trigger,
        ReactDOM?.createPortal ? ReactDOM.createPortal(panel, document.body) : panel);
    }

    function PromptLibraryPage(props) {
      const { t } = props;
      const snapshot = useSyncExternalStore(store.subscribe, store.getSnapshot);
      const [editor, setEditor] = useState(null);
      const [deleting, setDeleting] = useState(null);
      const [copiedId, setCopiedId] = useState(null);
      const [copyFailedId, setCopyFailedId] = useState(null);
      const [activeTag, setActiveTag] = useState(null);
      const [status, setStatus] = useState('');
      const copyTimer = useRef(null);
      const newRef = useRef(null);
      const listRef = useRef(null);
      const pendingFocus = useRef(null);

      useEffect(() => {
        if (store.getSnapshot().loaded) void store.refresh();
        else void store.ensureLoaded();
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
        const card = target.id === undefined
          ? null
          : listRef.current?.querySelector(`[data-prompt-id="${target.id}"]`);
        const fallback = card?.querySelector('button') ?? newRef.current;
        fallback?.focus();
      }, [snapshot.library]);

      const closeEditor = (outcome) => {
        setEditor(null);
        if (outcome === 'saved') setStatus(t('savedStatus'));
      };
      // The focus target is captured before the mutation, from the visible
      // (possibly tag-filtered) list; Cancel keeps focus where the dialog
      // restores it.
      const openDeleting = (entry) => {
        const index = visible.findIndex(item => item.id === entry.id);
        const next = visible[index + 1] ?? visible[index - 1];
        pendingFocus.current = { id: next?.id };
        setDeleting(entry);
      };
      const closeDeleting = (outcome) => {
        if (outcome !== 'deleted') pendingFocus.current = null;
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

      // A stale filter (its tag was deleted or renamed away) falls back to All
      // and is cleared, so it cannot silently reactivate later.
      const allTags = [...new Set(snapshot.library.flatMap(entry => tagsOf(entry)))];
      const filterTag = activeTag !== null && allTags.includes(activeTag) ? activeTag : null;
      useEffect(() => {
        if (activeTag !== null && !allTags.includes(activeTag)) setActiveTag(null);
      }, [activeTag, snapshot.library]);
      const visible = filterTag === null
        ? snapshot.library
        : snapshot.library.filter(entry => tagsOf(entry).includes(filterTag));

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
        body = h(Fragment, null,
          allTags.length > 0
            ? h('div', { className: 'dps-filter', role: 'group', 'aria-label': t('tags') },
              h('button', {
                type: 'button', className: 'dps-filter-btn',
                'aria-pressed': filterTag === null,
                onClick: () => { setActiveTag(null) },
              }, t('allTags')),
              allTags.map(tag => h('button', {
                key: tag, type: 'button', className: 'dps-filter-btn',
                'aria-pressed': filterTag === tag,
                onClick: () => { setActiveTag(tag) },
              }, tag)))
            : null,
          visible.length === 0
            ? h('div', { className: 'dps-empty' },
              h('p', { className: 'dps-empty-body' }, t('noTagMatches')))
            : h('ul', { className: 'dps-list', ref: listRef }, visible.map(entry => h('li', {
              key: entry.id, className: 'dps-card', 'data-prompt-id': entry.id,
            },
              h('div', { className: 'dps-card-head' },
                h('button', {
                  type: 'button', className: 'dps-title-btn',
                  'aria-label': t('copyTitle', { title: entry.title }),
                  title: t('clickTitleToCopy'),
                  onClick: () => { void onCopy(entry) },
                },
                  h('span', null, entry.title),
                  copiedId === entry.id ? h('span', { className: 'dps-tag' }, t('copied')) : h(CopyGlyph)),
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
                    onClick: () => { openDeleting(entry) },
                  }, t('delete')))),
              tagsOf(entry).length > 0
                ? h('div', { className: 'dps-tags' }, tagsOf(entry).map(tag => h('span', { key: tag, className: 'dps-tag' }, tag)))
                : null,
              h('p', { className: 'dps-card-content' }, entry.content)))));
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

      ctx.slots.inject('conversation.hero.options', () => ctx.slots.register({
        name: 'conversation.hero.options',
        id: 'prompt-shelf-restore',
        order: 30,
        locale: NS,
      }, HeroRestoreControl));

      // The floating picker lives in the composer tool row of every Session
      // (new or ongoing), beside the shipped + control.
      ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
        name: 'conversation.input.left',
        id: 'prompt-shelf-insert',
        order: 10,
        locale: NS,
      }, PromptInsertPicker));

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
