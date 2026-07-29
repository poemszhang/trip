# trip — ppteditorforOS

> **Issue**：[#1 ppteditorforOS](https://github.com/peishizhang49-stack/trip/issues/1)  
> **目标**：在 macOS 上实现与 [harness-anything](https://github.com/yb2460/harness-anything) 兼容的 **AI 驱动 PPT 自动生成**能力，供 Cursor Agent 调用。

---

## 这个项目解决了什么问题

[harness-anything](https://github.com/yb2460/harness-anything) 是 yb2460 开源的「JSON 驱动演示文稿」工作流：Agent 搜集资料 → matplotlib 出图 → 写 `data.json` → 脚本生成 `.pptx`。原版在 Windows 上依赖 **WPS COM**、**Photoshop COM** 等接口，**无法在 Mac 上直接运行**。

本仓库做了这些事：

| 阶段 | 做了什么 |
|------|----------|
| **1. 移植核心能力** | 用 `python-pptx` 重写 PPT 构建器，保留 harness-anything 的 JSON schema 与元素类型（卡片、目录、图表等） |
| **2. 封装 Cursor Skill** | 将工作流、布局约束、字体映射写入 `skills/harness-anything-macos/`，Agent 可按 skill 自动选工具、跑脚本 |
| **3. 个人风格配置** | 从用户参考 PPT 提取品牌色、字体、版式规则，写入 `references/my-ppt-style.md`，后续生成自动遵循 |
| **4. 模板克隆方案** | 发现「JSON + 错误背景图叠加」效果差后，新增 **从参考 `.pptx` 克隆真实幻灯片** 的脚本（保留左图右文、装饰线等设计） |
| **5. 完整示例** | 用《Harness Engineering 发展与业界共识和分歧调研》长文生成 12 页 PPT，含 4 张 matplotlib 图表 |
| **6. 工具脚本** | 提供 PDF 导出、背景提取、GitHub device-code push 等辅助脚本 |

一句话：**把 Windows 专用的 AI-PPT 流水线，完整搬到 Mac，并针对真实设计模板做了优化。**

---

## 仓库结构

```
trip/
├── README.md                          # 本文件
├── requirements.txt                   # Python 依赖
├── scripts/
│   └── github_push.sh                 # GitHub 设备码登录 + push（无 SSH 时的 CLI 备用）
│
├── skills/harness-anything-macos/     # ★ Cursor Agent Skill（核心交付物）
│   ├── SKILL.md                       # Skill 定义：何时触发、工作流、元素类型、质量阈值
│   ├── references/
│   │   └── my-ppt-style.md            # 个人 PPT 风格：品牌色 #0053D4、字体、布局规则
│   └── scripts/
│       ├── build_pptx.py              # JSON → PPTX（python-pptx，跨平台）
│       ├── build_from_ref.py          # （示例级）参考模板克隆思路见 examples/
│       ├── extract_template_bg.py     # 从 PPTX 提取 PNG 背景（注意：勿对分栏模板取第一张图）
│       └── export_pdf.sh              # LibreOffice 转 PDF（可选）
│
└── examples/harness-engineering/      # ★ 完整实战示例
    ├── data.json                      # 12 页幻灯片内容（与 harness-anything schema 一致）
    ├── gen_charts.py                  # 4 张图表：SWE-bench、三阶段演进、三家公司、ROI
    └── build_from_ref.py              # 从参考 PPT 克隆版式并填入 Harness 内容
```

---

## 两种 PPT 生成方式（重要）

### 方式 A：参考 PPT 模板克隆 — **推荐**

**原理**：复制用户提供的参考 `.pptx`，按 slide 索引克隆封面 / 目录 / 内容页版式，再替换文本框与右侧图表，**保留原始设计的排版、色块、装饰元素**。

**适用**：手上有满意的 `.pptx` 模板（如蓝色商务风、Claude 复古风等）。

```bash
cd examples/harness-engineering
python3 gen_charts.py              # 生成 images/*.png
python3 build_from_ref.py          # 输出 harness-engineering.pptx
```

参考模板路径在 `build_from_ref.py` 顶部配置；风格规则见 `skills/.../references/my-ppt-style.md`。

### 方式 B：JSON 驱动构建 — **无模板时的兜底**

**原理**：从空白 slide 开始，按 `data.json` 里的坐标与元素类型（`text`、`cards_2x3`、`image` 等）程序化堆叠内容。

**适用**：快速出稿、批量生成、没有参考模板。

```bash
pip install -r requirements.txt
SKILL=skills/harness-anything-macos
python3 $SKILL/scripts/build_pptx.py \
  examples/harness-engineering/data.json \
  output.pptx
```

> **踩坑记录**：早期曾用 `extract_template_bg.py` 提取参考 PPT 的「第一张 PNG」当整页背景，结果取到的是**左侧竖版插图**（720×1080），拉伸后全页丑化。**分栏/复杂模板不要用简单背景叠加，应走方式 A。**

---

## Skill 能力一览

安装后，Cursor Agent 在以下场景会自动启用 `harness-anything-macos`：

- 用户在 **Mac** 上要求「自动生成 PPT / 演示文稿」
- 提到 harness-anything、cli-anything-wps、从 Markdown/调研报告做 slides
- 需要 matplotlib 图表 + 结构化 slide 内容

### 支持的 JSON 元素类型

| type | 用途 |
|------|------|
| `text` | 文本框（标题、正文、脚注） |
| `line` | 横线 / 色块分隔 |
| `image` | 嵌入 PNG 图表或配图 |
| `table` | 简单表格 |
| `cards_2x3` | 2×3 卡片网格 |
| `cards_2x2_four` | 2×2 大卡片 |
| `cards_1x4_info` | 4 列数字统计卡（封面常用） |
| `card_list_wide` | 目录编号列表 |
| `tagline_bar` | 底部总结条 |
| `cards_1x3_big` | 3 列大卡片 |
| `card_row_5` | 5 列竖卡 |

画布固定 **960×540 pt（16:9）**，与 harness-anything 原版一致。

### 个人风格（已配置）

从参考 PPT `参考的ppt蓝色风格.pptx` 提取：

| 角色 | 值 |
|------|-----|
| 品牌主色 | `#0053D4` |
| 正文深色 | `#332115` |
| 副标题灰 | `#555555` |
| 封面/页标题字体 | Plus Jakarta Sans → fallback PingFang SC |
| 图表强调色 | `#0053D4`，透明背景 DPI≥250 |

详见 `skills/harness-anything-macos/references/my-ppt-style.md`。

---

## 示例：Harness Engineering 调研 PPT

**来源文档**：Harness Engineering 发展与业界共识和分歧（OpenAI / Anthropic / Kimi，28 条一手来源）

**生成结果**：12 页

| 页码 | 内容 |
|------|------|
| 1 | 封面 |
| 2 | 目录（8 章） |
| 3 | 引言：SWE-agent 控制变量实验 + SWE-bench 柱状图 |
| 4 | Harness 六组件定义 |
| 5 | Prompt → Context → Harness 三阶段演进 |
| 6 | Anthropic 路线 + Sprint ROI 图 |
| 7 | OpenAI 生产系统化 |
| 8 | Kimi K2 Thinking + 三家公司对比图 |
| 9 | 业界共识六条 |
| 10 | 业界分歧四场 |
| 11 | 对 AI 万能解析产品线的启示 |
| 12 | 结语 |

---

## 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/peishizhang49-stack/trip.git
cd trip
```

### 2. 安装依赖

```bash
pip install -r requirements.txt
# python-pptx, matplotlib, Pillow
```

### 3. 安装 Skill 到 Cursor

```bash
cp -R skills/harness-anything-macos ~/.cursor/skills/
cp -R skills/harness-anything-macos ~/.agents/skills/   # 可选，Codex/Agents 共用
```

重启 Cursor 或新开 Agent 对话即可生效。

### 4. 生成示例 PPT

```bash
cd examples/harness-engineering
python3 gen_charts.py
python3 build_from_ref.py    # 需本地有参考模板，见脚本内 REF 路径
```

### 5. （可选）导出 PDF

```bash
bash skills/harness-anything-macos/scripts/export_pdf.sh output.pptx ./
# 需安装 LibreOffice: brew install --cask libreoffice
```

---

## 与原版 harness-anything 的关系

| 组件 | Windows 原版 | 本仓库 macOS 版 |
|------|---------------|-----------------|
| PPT 引擎 | WPS COM | **python-pptx** |
| JSON schema | ✅ 相同 | ✅ 兼容 |
| 图表 | matplotlib | matplotlib |
| 文献 | cli-anything-zotero | Zotero Local API / SQLite |
| 图像 | Photoshop COM | Pillow + `sips` |
| PDF | WPS SaveAs | LibreOffice CLI |

原版 16 个院校 PPT 项目的 `data.json` 可直接复用，只需把最后一步换成 `build_pptx.py`。

---

## 开发记录 / 已知限制

- **模板克隆** 目前针对特定参考 PPT 的 slide 索引硬编码（封面=0, 内容=7 等），换模板需调整 `build_from_ref.py` 中的 `T_COVER` / `T_CONTENT`。
- **字体**：Plus Jakarta Sans 未安装时自动 fallback 到 PingFang SC，与参考 PPT 可能有细微差异。
- **Zotero / Photoshop** 工作流仅文档化，未在本仓库做端到端测试。
- **WPS 47 条 CLI 命令** 未移植；Mac 用户不需要 WPS。

---

## 参考链接

- 本仓库 Issue：https://github.com/peishizhang49-stack/trip/issues/1
- 上游项目：https://github.com/yb2460/harness-anything
- python-pptx：https://python-pptx.readthedocs.io/

---

## License

Skill 工作流衍生自 harness-anything；示例内容与调研报告版权归原作者。使用前请遵循上游仓库许可。
