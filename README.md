# 项目 Prompt 与 Prompt 仓库

这是 DeepSeek Harness (DSH) 的一个 Profile 插件：为每个工作区保存一个默认 Prompt，在新对话开始时自动填入输入框，并在侧边栏顶部提供可复用的 Prompt 仓库。

## 安装

在 DSH 的 **Plugins** 页面（或 `plugin_manager` 工具）中安装本仓库：

```text
github:qingpingwan/dsh-prompt-shelf
```

也可以使用完整地址：

```text
https://github.com/qingpingwan/dsh-prompt-shelf
```

插件安装后会立即启用。如果界面没有出现新入口，刷新一次 DSH 页面即可。

## 使用

1. 点击侧边栏顶部的 **Prompt 仓库**，新建、编辑、复制或删除常用 Prompt。
2. 在某个工作区中开始一个新对话，输入框上方会出现 **项目 Prompt** 栏。
3. 点击 **设置**，写入这个工作区的默认 Prompt，或从 Prompt 仓库一键填入。
4. 之后该工作区的每个新对话都会自动带上这段 Prompt；已有草稿和以 `/` 开头的命令草稿不会被覆盖，手动清空后也不会再次回填。

## 数据与隐私

Prompt 只保存在本机的 `~/.dsh/prompt-shelf/state.json`（设置了 `DSH_HOME` 时位于 `$DSH_HOME/prompt-shelf/state.json`）。插件通过 DSH 已认证的本机接口读写数据，不向外部发送任何内容，也不收集任何遥测。

## 卸载

在 DSH 的 **Plugins** 页面禁用或移除 **prompt-shelf**。保存在本机的 Prompt 数据文件不会自动删除，如需清除请手动删除 `~/.dsh/prompt-shelf/` 目录。

## 开发说明

- `index.js`：Host 端，负责持久化与已认证的本机读写接口。
- `client.js`：浏览器端，负责新对话提示栏、Prompt 仓库面板和弹窗。
- `locale/`：中英文界面文案与插件元数据。
- `tests/host.test.mjs`：Host 端行为测试，运行 `node tests/host.test.mjs`。
