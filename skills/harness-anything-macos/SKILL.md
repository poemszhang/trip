---
name: harness-anything-macos
description: >-
  macOS 版 harness-anything 优化技能。基于 yb2460/harness-anything 的 JSON 驱动 PPT、
  Zotero 文献、图像自动化工作流，用 python-pptx / Pillow / Zotero Local API 替代
  Windows COM。当用户在 Mac 上需要自动生成 PPT、管理文献、处理图片，或提到
  cli-anything-wps/zotero/photoshop 但环境是 macOS 时使用。
---

# harness-anything-macos

基于 [harness-anything](https://github.com/yb2460/harness-anything) 的 **macOS 优化版**。

原版 skill 依赖 Windows COM（WPS / Photoshop），无法在 Mac 执行 CLI。本 skill **保留相同的工作流与 JSON 格式**，替换为跨平台实现。

## 平台对照

| 原版 (Windows) | macOS 替代 | 状态 |
|----------------|-----------|------|
| WPS COM + `build_xxx.py` | **python-pptx** + `scripts/build_pptx.py` | 完全可用 |
| matplotlib 图表 | matplotlib（不变） | 完全可用 |
| `cli-anything-zotero` | Zotero Local API + SQLite 路径 | 可用（需 Zotero 桌面版） |
| Photoshop COM | Pillow + `sips` + 可选 JSX | 基础可用 |
| PDF 导出 (WPS SaveAs) | LibreOffice CLI 或 Keynote 手动 | 可选 |

## 核心工作流：JSON 驱动 PPT（与原版兼容）

```
1. 提取模板背景: python scripts/extract_template_bg.py 模板.pptx work/
2. WebSearch 搜集数据
3. matplotlib 生成透明背景图表 → work/images/
4. 编写 data.json（格式与 harness-anything/WPS 项目一致）
5. python scripts/build_pptx.py data.json work/output.pptx --bg work/template_bg.png
6. （可选）soffice --headless --convert-to pdf output.pptx
```

### JSON 格式（与原版一致）

```json
{
  "canvas": {"w": 960, "h": 540},
  "slides": [
    {
      "id": 1,
      "title": "封面",
      "elements": [
        {"type": "text", "x": 0, "y": 140, "w": 960, "h": 110,
         "text": "标题", "fs": 48, "color": "#660874", "bold": true, "align": 2},
        {"type": "image", "x": 100, "y": 200, "w": 400, "h": 250, "path": "images/chart.png"},
        {"type": "cards_2x3", "items": [{"title": "A", "desc": "...", "color": "#660874"}], "start_y": 72}
      ]
    }
  ]
}
```

### 支持的元素 type

| type | 说明 |
|------|------|
| `text` | 文本框 |
| `line` | 横线/色块 |
| `image` | 图片（含 matplotlib 图表） |
| `table` | 简单表格 |
| `cards_2x3` | 2×3 卡片 |
| `cards_2x2_four` | 2×2 大卡片 |
| `cards_1x4_info` | 4 列数字统计卡 |
| `card_list_wide` | 目录编号列表 |
| `tagline_bar` | 底部总结条 |
| `cards_1x3_big` | 3 列大卡片 |
| `card_row_5` | 5 列竖卡 |

### 布局约束（继承原版）

- 画布 960×540（16:9）
- 标题 y=14~54，内容起始于 y≥76（间距≥24pt）
- 标题≤4 字，居中，品牌色，无装饰线
- JSON 内中文引号用「」
- 图表：`savefig` 透明背景，DPI≥250，文字 `#333333`

### macOS 字体映射

| 原版 Windows | macOS 替代 |
|-------------|-----------|
| SimHei | PingFang SC / Heiti SC |
| Microsoft YaHei | PingFang SC |

脚本会自动 fallback。

## 设计预设（继承原版 4 套）

| 预设 | 主色 | 场景 |
|------|------|------|
| academic | `#1A3C8B` | 学术答辩 |
| consultant | `#003366` | 咨询报告 |
| business | `#005294` | 商务汇报 |
| tech | `#0F1423` | 科技/AI |

在 JSON 或 build 脚本顶部设置 `BRAND_COLOR` 常量即可。

## Zotero（macOS）

### 路径

```
~/Zotero/zotero.sqlite          # 文献数据库
~/Zotero/storage/               # PDF 附件
/Applications/Zotero.app        # 应用
```

### 启用 Local API

Zotero → Settings → Advanced → Allow other applications on this computer to communicate with Zotero

### Agent 工作流

1. 用 Local API（默认 `http://127.0.0.1:23119`）搜索/导出文献
2. 或直接读 SQLite（只读）做库存分析
3. 结合 harness-anything 的 27 个学术 Skill 分类做 pipeline 推荐（writing/review/visualization 等）

无需 Windows 版 `cli-anything-zotero` CLI；Agent 用 HTTP/SQLite 直接操作。

## 图像处理（macOS）

| 任务 | 工具 |
|------|------|
| 缩放/格式转换 | `sips -z H W input.png --out output.png` |
| 裁剪/合成/滤镜 | Python **Pillow** |
| 批量重命名/尺寸 | `mogrify`（ImageMagick，如已安装） |
| Photoshop 高级 | JSX via `osascript`（需安装 PS） |

简单任务优先 Pillow，不假设 Photoshop 已安装。

## 质量审查（5 维度，继承原版）

| 维度 | 阈值 |
|------|------|
| visual | 70 |
| pedagogy | 75 |
| proofreading | 80 |
| parity (PPTX/PDF) | 85 |
| substance | 90 |

## 脚本位置

本 skill 自带可执行脚本（相对于 skill 目录）：

```
scripts/
├── build_pptx.py          # JSON → PPTX（python-pptx）
├── extract_template_bg.py # PPTX 模板 → template_bg.png
└── export_pdf.sh          # LibreOffice 转 PDF（可选）
```

### 快速命令

```bash
SKILL=~/.cursor/skills/harness-anything-macos

# 从模板提取背景
python3 $SKILL/scripts/extract_template_bg.py 模板.pptx ./work

# JSON 构建 PPT
python3 $SKILL/scripts/build_pptx.py ./work/data.json ./work/output.pptx \
  --bg ./work/template_bg.png

# 可选 PDF
bash $SKILL/scripts/export_pdf.sh ./work/output.pptx ./work/
```

## 参考案例

原版 16 个院校 PPT 项目的 JSON 和数据可直接复用，只需把最后一步从 `python build_xxx.py`（WPS COM）换成 `build_pptx.py`：

```
~/Projects/harness-anything/WPS/清华/tsinghua_data.json
~/Projects/harness-anything/WPS/复旦/data.json
... 等
```

## 与原版 skill 的关系

| Skill | 平台 | 说明 |
|-------|------|------|
| `cli-anything-wps` | Windows | 原版 WPS COM CLI |
| `cli-anything-zotero` | Windows 优先 | 原版 Zotero CLI |
| `cli-anything-photoshop` | Windows | 原版 PS COM |
| **`harness-anything-macos`** | **macOS** | **本 skill：工作流兼容，实现替换** |

Mac 用户优先使用 **harness-anything-macos**；Windows 用户继续用原版 CLI skill。

## 个人风格配置

用户参考 PPT 与偏好见 `references/my-ppt-style.md`。生成 PPT 时优先读取该文件中的品牌色、字体与布局规则。

## 模板克隆示例

完整示例见仓库 `examples/harness-engineering/build_from_ref.py`（从参考 PPT 克隆真实版式，优于 JSON 叠背景图）。
