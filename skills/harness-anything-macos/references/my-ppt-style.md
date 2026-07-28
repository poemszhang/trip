# 张培诗 PPT 风格偏好

> 从桌面参考文件自动提取，2026-07-28

## 参考文件

| 文件 | 用途 | 优先级 |
|------|------|--------|
| `~/Desktop/参考的ppt蓝色风格  -  已修复.pptx` | **默认商务/汇报风格** | 主 |
| `~/Desktop/类似claude的风格  -  已修复.pptx` | 复古编辑风（备选） | 次 |

## 默认风格：蓝色商务（主）

### 画布
- 16:9，960×540 pt（10.00×5.62 in）
- 使用模板背景图：`extract_template_bg.py` 从参考 PPT 提取

### 色彩
| 角色 | 色值 | 说明 |
|------|------|------|
| 品牌主色 | `#0053D4` | 标题、强调线、卡片顶条 |
| 正文深色 | `#332115` | 主正文（参考模板） |
| 正文灰 | `#555555` | 副标题、说明 |
| 卡片背景 | `#F2F4F7` | 浅灰卡片底 |
| 点缀 | `#E9F9B2` | 少量高亮（模板中出现） |

### 字体
| 元素 | 字体 | 字号 |
|------|------|------|
| 封面大标题 | Plus Jakarta Sans / PingFang SC | 36–44 pt |
| 页标题 | Plus Jakarta Sans / PingFang SC | 32–36 pt，加粗 |
| 正文 | Plus Jakarta Sans / PingFang SC | 14–16 pt |
| 小字/脚注 | PingFang SC | 11–12 pt |

> Mac 上 Plus Jakarta Sans 可能未安装，fallback 为 PingFang SC。

### 布局
- 页标题：居中，y=14–16，≤4 字为佳
- 内容区：y≥68，与标题间距 ≥24 pt
- 封面：大标题 y≈100，副标题 y≈240，底部信息卡 y≈390
- 目录：`card_list_wide`，start_y=88
- 底部总结：`tagline_bar`，y≈470–490

### 图表
- matplotlib 透明背景，DPI≥250
- 图表文字 `#333333`，强调色用品牌主色 `#0053D4`

## 备选风格：复古编辑风

> 用于创意/品牌类演示，非默认

| 角色 | 色值 |
|------|------|
| 主色 | `#8E230B`（深红棕） |
| 正文 | `#000000` |
| 字体 | Archivo / PingFang SC |

## 生成命令

**推荐：基于参考 PPT 模板克隆（真实版式）**

```bash
WORK=~/WorkBuddy/2026-07-23-09-55-49/ppt-work
python3 $WORK/build_from_ref.py
```

从 `参考的ppt蓝色风格.pptx` 克隆封面/目录/内容页版式，替换文案与图表。不要用 JSON 叠 wrong 背景图。

**备选：JSON 驱动（仅无参考模板时）**

```bash
SKILL=~/.cursor/skills/harness-anything-macos
WORK=~/WorkBuddy/2026-07-23-09-55-49/ppt-work

python3 $SKILL/scripts/build_pptx.py \
  $WORK/data.json $WORK/../harness-engineering.pptx
# 勿对蓝色参考模板用 extract_template_bg 第一张图——那是左侧竖版插图，不是整页背景
```

## 品牌色替换规则

JSON 中所有 `#1A3C8B`（旧 academic 预设）→ `#0053D4`（用户蓝色参考）
