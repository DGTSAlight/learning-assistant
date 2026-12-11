# learning-assistant

一个用来「快速学懂一件具体的事」的 Agent Skill。它先和你商定一个能验收的目标，找出你原有知识里夹生的地方，只补这个目标真正需要的基础，然后用让你动手的方式检验，最后留下两种东西：一份能接着往下讲的状态记录，和一个几天后还能打开复习的交互页面。

[English](README.md) | 简体中文

## 它能做什么

- **先定一个能验收的目标。** 准备考试时，可以约定独立做一道没见过的题，并脱离笔记讲清关键步骤。有具体任务时，可以约定自己完成任务并解释其中一个关键决定。
- **先诊断，再讲。** 用一小套能区分深浅的问题（做成一张卡片）找出你真正薄弱或搞错的那一层，而不是把你会的东西再讲一遍。
- **只补目标需要的前置。** 如果断链在更基础的地方，它会先退回去修那一层，再回到你的目标。它不会从第一章顺着教材走。
- **靠让你动手来检验。** 预测、画图、解释、判断。反馈会指出你推理断在哪一层，而不只是对错。
- **留下两样东西。** 一份简短的状态记录，让下一次会话（或换一个模型）能接上；以及一个给你自己用的交互复习页。

## 和一般「AI 家教」的区别

大多数「AI 家教」类提示词的产物是一大段解释。这个 Skill 建立在相反的假设上：**读懂一段解释不等于学会**，而时间紧的时候，广度是最先该砍掉的东西。

- **一个目标，不是一门课。** 时间不够时，先砍广度，不砍诚实和验证。
- **深度是你选的。** 你选一档（够用 / 扎实 / 深入），它改变的是「覆盖多少」，而不是「要不要检验」。
- **错答是输入。** 笔记里记的是你实际犯的那个错；这个错以后会变成复习页上的一道干扰项。
- **不确定就说不知道。** 易变的结论要么给来源，要么明确标「未核实」。

## 适用场景

| 你的处境 | 可以这样说 |
| --- | --- |
| 几天后考试，内容太多 | 「期末速成，三天，只求过线」 |
| 学过，但一直没真懂 | 「这块我没真懂，一考试就错」 |
| 读别人写的代码 | 「逐行讲讲这段代码在干什么」 |
| 想学但不知道从哪下手 | 「我想学 X，但不知道从哪开始」 |
| 想知道自己忘了多少 | 「帮我复习一下 X，看我忘了多少」 |
| 某个概念反复绊倒你 | 「用你的方式给我讲一下 X」 |

## 不适用的场景

- 一次性的概念问答：「X 是什么」「一句话解释 X」。
- 单纯的任务代做：改这个 bug、跑测试、生成文件、查某个 API 用法。
- 你只想要答案，不关心推理过程。

这些情况它照常回答，不会开一节课。但如果你**明确要求**用它那套方式讲一个概念，它会走一个短版本——讲解、一次检查、反馈——不设目标、不做笔记、不排复习。

## 怎么用

直接说你想学什么、为什么学。它的第一轮回复通常会问：

1. 目标是什么，要能用什么方式验收；
2. 需要多深，什么时候要用；
3. 有没有指定教材或考纲范围；
4. **图形化讲解是否走独立 HTML 页面**（推荐是：聊天里交出的图片由宿主决定放哪，通常离讲解文字很远）。

可以在 AI 安装时保存三项默认偏好：讲解页是否用 `answer-me-with-html`、笔记是否配合 Obsidian、绘图用哪个 **Python 解释器**。留空的项目等实际需要时再问。

然后它开始问你问题。答「不知道」是有用信息，不是失败——空着会被记为证据，它不会替你填。

### 会话中可以用的指令

| 说 | 效果 |
| --- | --- |
| `skip` | 跳过某个知识点，记为跳过，**永不**记为掌握 |
| `just tell me` | 只这一个问题不问你了，直接说答案 |
| `explain fully` | 暂停提问，系统讲一遍 |
| `deeper` / `lighter` | 调整深度档位 |
| `show progress` | 打印当前进度块 |
| `save state` / `resume from:` | 把进度带到新会话 |

## 你实际会看到什么

这是一次真实的 WorkBuddy 学习会话。左边在聊天里检验一个知识点，右边把图、推理和常见误区放在同一张讲解页里，方便回看。

![WorkBuddy 实际学习会话，左侧为对话题目卡，右侧为图文讲解页](docs/images/learning-session.png)

这次 Codex 桌面端实测中，左侧是对话里的两道开放题，右侧是同时打开的 HTML 讲解页预览。

![Codex 桌面端实测，左侧为两道开放题，右侧为 HTML 讲解页预览](docs/images/codex-learning-session.png)

### 对话里的题目卡片

宿主支持交互卡片时，可以用卡片作答，题型包括单选、多选、填空、一题多空和多题题组。

在多题选择卡中，选中选项后才展开理由框，理由可留空。选择会在卡片内判定。确认时，答案、理由和已填写的留言合在一条消息里提交。也可以针对某一题或整组单独发送留言。开放题在提交后批阅。卡片底部有两个难度选项。

- `难度太高，需要大幅降低难度`
- `难度太低，可以快速提升难度`

两个难度选项也可直接发在聊天里。控件点不动时，按题号在聊天里回复答案、可选理由或对题目的疑问。卡片可操作但发不出消息时，可以复制或手动选中提交文字再粘贴。

### 讲解页，以及什么时候必须有图

当你需要看清一个过程、比较几种情况，或理顺几个概念之间的关系时，它可以把图和解释放进同一张 HTML 讲解页。聊天里保留主要结论，详细讲解留在页面里供你复习。

### 两种笔记

- **`notes/N01-<知识点>.md`** —— 给助手读的状态记录：结论、你实际犯的错、关系、上次结果。它的读者是下一次接手的会话。
- **`review/R01-<知识点>.html`** —— 给你反复打开的离线页面，包含速记、关键图、知识关系和错题重刷。浏览器会保存本页作答和历史错题。两次分开重刷答对可移出待重刷，历史记录仍可查看。

两者同号、放在 `<CODE>-<科目>/{notes,review,explain,figures}` 下，三十个文件也不会乱。

笔记文件夹的 `INDEX.md` 顶部还有一小块：生成它的技能版本，以及三项环境事实——用哪个渲染器出页面、用哪个解释器画图、是否启用 Obsidian。放在目标之前，是为了新会话一进来就读到。你更新技能后，它会拿这个版本和自己的版本比，**只有当改动涉及你已有的页面或图**时，才会问要不要一并更新；它不会自己动手改你的材料。

复习页左栏是速记、知识关系和链接，右栏是练习与历史错题，窄屏自动切换为单栏。页面在本地判题。换浏览器、移动文件或遇到预览限制时，可用页面的备份和恢复功能带走进度。「复制复习指令」会把文字放到剪贴板，由你决定何时发回聊天。

## 安装

### 方式一：让你的 Agent 帮你装

把下面这段整个复制给你的 agent（Claude Code、WorkBuddy、Codex、Cursor、Gemini CLI 等）。它会在动手前先问你，装完自己检查结果。

```
请帮我安装一个 Agent Skill。

来源：https://github.com/DGTSAlight/learning-assistant
（如果这个地址打不开，先问我正确的地址，不要自己猜。）

1. 先确认我用的是哪个 agent，再找到它的用户级 skills 目录：
   WorkBuddy       ~/.workbuddy/skills/  或  ~/.workbuddy-ai/skills/
   Claude Code     ~/.claude/skills/
   Codex           ~/.codex/skills/
   OpenCode        ~/.config/opencode/skills/
   Cursor          ~/.cursor/skills/
   Gemini CLI      ~/.gemini/skills/
   GitHub Copilot  ~/.copilot/skills/
   CodeBuddy       ~/.codebuddy/skills/
   其他 agent：放在它发现 SKILL.md 文件的位置。
   如果你不确定是哪一个，先问我，不要直接写。

2. 将来源获取到临时目录。优先用纯运行包，或者稀疏检出 assets、references、
   scripts 和 evals。没有 Git 时可先在临时目录解压源码包。确认目标路径后，从
   含 SKILL.md 的目录仅复制 SKILL.md、LICENSE、assets/、references/、scripts/
   和 evals/ 到 <skills 目录>/learning-assistant/。docs/images/ 的两张实拍图
   留在仓库文档里。安装时跳过 docs/、README 和 Git 元数据。

3. 装完检查并告诉我结果：
   - SKILL.md 在正确位置、能打开
   - references/、assets/、scripts/、evals/ 都在
   - 没有多套一层目录（不要出现 learning-assistant/learning-assistant/）
   - 安装目录中没有 README 的两张截图。若旧版已留下这两个文件，列出准确路径，
     取得我的同意后再删除。

4. 读取 references/setup-preferences.md，检查已有工具与偏好，再问我是否配合
   answer-me-with-html、Obsidian 或指定绘图用 Python。安装辅助 Skill 和在
   skills 目录之外写入用户级 JSON 前分别征得同意。保留 SKILL.md 原文和已有偏好。

5. 告诉我接下来要做什么它才会生效——一般是新开一个会话。
```

### 方式二：手动安装

按上面的文件清单复制到用户级 skills 目录。只打算在单个仓库里使用时，也可以放到该仓库的项目级目录。

装好后可请 Agent 保存默认偏好，或按[配置参考](references/setup-preferences.md)手动填写。配置保存在安装目录之外，升级时可继续使用。当前会话和项目的明确设置优先。

| Agent | 用户级 | 项目级 |
| --- | --- | --- |
| WorkBuddy | `~/.workbuddy/skills/`（部分版本为 `~/.workbuddy-ai/skills/`） | `.workbuddy/skills/` |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.codex/skills/`（同时读取 `~/.agents/skills/`） | `.agents/skills/` |
| OpenCode | `~/.config/opencode/skills/` | `.agents/skills/` |
| Pi | `~/.agents/skills/` | `.agents/skills/` |
| DSH（DeepSeek Harness） | `~/.dsh/skills/` | `.dsh/skills/` |
| Cursor | `~/.cursor/skills/` | `.agents/skills/` |
| Gemini CLI | `~/.gemini/skills/` | `.agents/skills/` |
| GitHub Copilot | `~/.copilot/skills/` | `.agents/skills/` |
| CodeBuddy | `~/.codebuddy/skills/` | `.codebuddy/skills/` |

```bash
git clone https://github.com/DGTSAlight/learning-assistant
cp -r learning-assistant ~/.workbuddy/skills/
```

如果你的 agent 不在表里，把目录放到该 agent 发现 `SKILL.md` 的位置即可。DSH 也可以用 `dsh plugin add` 作为插件安装。

然后新开一个会话，Skill 才会出现在可用技能列表里。

**如果宿主选了其他工具。** 先确认 `learning-assistant` 出现在可用技能列表，再通过客户端的技能菜单或命令显式调用。需要限定在某个工作区使用时，可安装到项目级目录。

## 可选工具

全部都是增强项，都有纯 Markdown 降级路径，不是必需。

- **answer-me-with-html** —— 单页 HTML 讲解页。它的 CLI 是那个技能目录内的脚本，不保证存在全局 `am` 命令。安装指引：https://github.com/QingYunA/answer-me-with-html/blob/main/INSTALL.md
- **带 matplotlib 的 Python** —— 只有画波形和函数曲线时才需要。默认解释器没有的话，它会去你的 conda 环境和其他安装位置找，找到后可以帮你把它设成本项目的默认解释器。一个都没有时，退化为 SVG 示意图。
- **Obsidian** —— 双链、properties、`.canvas` 关系图。纯 Markdown 加 `[[wikilinks]]` 是必需的最低形态。
- **对话内联卡片** —— 宿主支持执行卡片脚本和消息回传时，可从卡片直接提交。其他情况下仍可在聊天里按题号回答。

## 目录结构

```
learning-assistant/
├── SKILL.md                          元数据、核心循环、选择判定表、资源索引
├── LICENSE                           MIT
├── references/
│   ├── general-learning.md           通用规则（每次激活都会读）
│   ├── gates.md                      可选的硬门禁
│   ├── domains/                      按需加载的学科指引
│   └── artifacts/                    会话产出物：讲解页、技术图像、笔记与复习页
├── assets/                           示例：题目卡片、复习页、波形图
├── docs/images/                      README 使用的实拍图
├── scripts/                          可运行的波形脚本与可选门禁检查
└── evals/                            25 个触发用例 / 50 条查询，中英双语
```

`SKILL.md` 是唯一索引；各 reference 自包含、互不引用。领域文件是可选的——只有通用层也能跑完一次会话，领域文件只是补上范围、顺序和判断标准。

## 适用范围与限制

- **它不替代你的教材。** 有考纲的课，它会先问用哪本教材、考到第几章，然后才引用。
- **效果取决于你说实话。** 没有经过检验的「我会了」只是一句声明，它会去测。
- **笔记是你的。** 写在你的项目目录里，不会写进 Skill 目录；Skill 自身不保存任何状态。
- **不上传任何东西。** 复习页是本地文件；除了你能看到的检索，Skill 本身没有额外的网络行为。

## 许可证

MIT，详见 [LICENSE](LICENSE)。
