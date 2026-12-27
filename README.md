# 项目 Prompt 与 Prompt 仓库

这是 DeepSeek Harness (DSH) 的一个 Profile 插件：输入框工具栏的悬浮 Prompt 小窗（点击即插入当前对话）、按工作区的默认 Prompt 与自动填入，以及可复用、可打标签的 Prompt 仓库。

## 从 GitHub 安装

在 DSH 的 **Plugins** 页面（或 `plugin_manager` 工具）中直接安装本 GitHub 仓库：

```text
github:qingpingwan/dsh-prompt-shelf
```

也可以使用完整地址：

```text
https://github.com/qingpingwan/dsh-prompt-shelf
```

已安装后想更新到 GitHub 上的最新版本，在 **Plugins** 页面对 prompt-shelf 执行更新，或用 `plugin_manager` 重新安装同一个 GitHub 源：

```text
install_bundle target: github:qingpingwan/dsh-prompt-shelf
```

插件安装后会立即启用。如果界面没有出现新入口（或更新后界面仍是旧版），刷新一次 DSH 页面即可。

## 使用

### 悬浮 Prompt 小窗（任何对话都可用）

1. 输入框左下角工具栏（`+` 按钮旁）有一个 **书签悬浮图标**。
2. 点击图标打开悬浮小窗：可 **搜索**、按 **标签筛选**，浏览仓库中的所有 Prompt。
3. **点击任意 Prompt 即直接插入当前对话的输入框**（有光标插在光标处，无光标追加到末尾；不会覆盖已有草稿），插入后条目上会显示「已插入」。
4. 再次点击图标、按 Esc 或点击窗口外部即可关闭。

### Prompt 仓库

1. 点击侧边栏顶部的 **Prompt 仓库**，新建、编辑、复制或删除常用 Prompt。
2. **点击 Prompt 的标题即可快速复制**整条内容（也可以点右侧的「复制」按钮）。
3. 新建/编辑时可以给 Prompt 添加**标签**（用逗号分隔，如 `编码, 审查`）；仓库顶部会按标签生成筛选栏，点击标签即可按标签展示。

### 项目 Prompt（按工作区）

1. **项目 Prompt 栏在所有工作区默认隐藏**。在某个工作区新对话主页的右上角点击「恢复显示项目 Prompt」，即可显示该工作区的项目 Prompt 栏；点击栏上的眼睛图标可再次隐藏（隐藏只影响显示，不影响自动填入）。
2. 点击栏上的 **设置**，写入这个工作区的默认 Prompt，或从 Prompt 仓库一键选用。
3. **自动填入**：在设置弹窗中开启「自动填入」后，此工作区**每次新建对话都会自动把默认 Prompt 填入输入框**，无需手动点击，也不受栏隐藏影响。已有草稿和以 `/` 开头的命令草稿不会被覆盖，手动清空后也不会再次回填。
   - 注意：DSH 每个工作区只保留一个可复用的「新会话」草稿，再次点「新建会话」会回到同一个新会话（宿主行为）。如果你清空过它的输入框，这个新会话就被视为「已接管」，不会再回填；发送或清空当前草稿后，下一个真正的新会话会重新自动填入。

## 数据与隐私

Prompt、标签与工作区设置只保存在本机的 `~/.dsh/prompt-shelf/state.json`（设置了 `DSH_HOME` 时位于 `$DSH_HOME/prompt-shelf/state.json`）。插件通过 DSH 已认证的本机接口读写数据，不向外部发送任何内容，也不收集任何遥测。

## 卸载

在 DSH 的 **Plugins** 页面禁用或移除 **prompt-shelf**。保存在本机的 Prompt 数据文件不会自动删除，如需清除请手动删除 `~/.dsh/prompt-shelf/` 目录。

## 开发说明

- `index.js`：Host 端，负责持久化（含标签与工作区偏好）与已认证的本机读写接口。
- `client.js`：浏览器端，负责悬浮插入小窗、新对话提示栏（默认隐藏/恢复/自动填入）、Prompt 仓库面板（标签筛选、点标题复制）和弹窗。
- `locale/`：中英文界面文案与插件元数据。
- `tests/host.test.mjs`：Host 端行为测试，运行 `node tests/host.test.mjs`。