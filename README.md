# trip — ppteditorforOS

macOS 上的 PPT 自动生成 skill 与示例（对应 [Issue #1](https://github.com/peishizhang49-stack/trip/issues/1)）。

基于 [harness-anything](https://github.com/yb2460/harness-anything) 工作流，用 **python-pptx** 替代 Windows WPS COM。

## 目录

```
skills/harness-anything-macos/   # Cursor Agent Skill（可安装到 ~/.cursor/skills/）
examples/harness-engineering/     # Harness 调研 PPT 示例（模板克隆 + JSON 数据）
```

## 安装依赖

```bash
pip install -r requirements.txt
```

## 安装 Skill 到 Cursor

```bash
cp -R skills/harness-anything-macos ~/.cursor/skills/
cp -R skills/harness-anything-macos ~/.agents/skills/   # 可选
```

## 两种生成方式

### 1. 参考 PPT 模板克隆（推荐，真实版式）

从参考 `.pptx` 克隆封面/目录/内容页，替换文案与图表：

```bash
cd examples/harness-engineering
python3 gen_charts.py
python3 build_from_ref.py
```

需本地放置参考模板（见 `skills/.../references/my-ppt-style.md`）。

### 2. JSON 驱动（无参考模板时）

```bash
SKILL=skills/harness-anything-macos
python3 $SKILL/scripts/build_pptx.py examples/harness-engineering/data.json output.pptx
```

## 参考

- Issue: https://github.com/peishizhang49-stack/trip/issues/1
- 上游: https://github.com/yb2460/harness-anything
