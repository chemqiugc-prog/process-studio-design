# Process Studio Design

把 Process Studio 和 ProAct 的工作区设计整理成一份可独立使用的 Codex Skill。适合流程画布、分析面板、数据表、编辑器和设置页。重点是让用户看清正在操作的对象、当前状态和下一步决策。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="dark1440.png">
  <img src="light1440.png" alt="Bench 示例：曲线与测量表联动，选中第六次测量">
</picture>

[浅色预览](light1440.png) · [深色预览](dark1440.png) · [设计规则](skills/process-studio-design/SKILL.md) · [组件细节](skills/process-studio-design/references/patterns.md) · [主题变量](skills/process-studio-design/assets/tokens.css)

## 体验

克隆后用浏览器打开 [example.html](skills/process-studio-design/assets/example.html)，不需要开发服务器。示例使用合成的实验读数，支持切换数据集、选择曲线采样点、查看对应行、切换主题和导出 CSV。字体与图标随示例提供，不请求外部服务。

## 安装

使用有本仓库读取权限的账号克隆，在 PowerShell 中执行：

```powershell
git clone https://github.com/chemqiugc-prog/process-studio-design.git
cd process-studio-design
$dest = Join-Path $HOME '.codex/skills/process-studio-design'
if (Test-Path $dest) { throw "已存在同名 Skill，请先核对本地版本" }
New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
Copy-Item -Recurse ./skills/process-studio-design $dest
```

如果设置了自定义 `CODEX_HOME`，把目标改到该目录下的 `skills/process-studio-design`。重新启动 Codex 后，在目标项目里试试：

> $process-studio-design 把这个分析页改成曲线和数据表联动的工作区。保留现有查询、计算和导出接口，用中文给出验收结果。

> $process-studio-design 检查这个设置面板的明暗主题、焦点和表单密度。先列问题，不改代码。

## 维护

在仓库根目录运行 `node skills/process-studio-design/scripts/check.mjs`，检查主题变量、常用文字对比度、本地资源和许可说明。无需安装依赖。改动后还需在浏览器检查键盘操作、窄屏和弹层。

独立示例包含 Oxanium、Inter、JetBrains Mono 的 Latin 字体文件及 Lucide 图标。对应许可随附于 [vendor](skills/process-studio-design/assets/vendor/)。此仓库不包含模拟器、业务数据、模型权重或产品标识。
