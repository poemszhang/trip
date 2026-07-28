#!/usr/bin/env python3
import matplotlib.pyplot as plt
import matplotlib
matplotlib.use("Agg")
plt.rcParams["font.sans-serif"] = ["Arial Unicode MS", "PingFang SC", "Heiti SC"]
plt.rcParams["axes.unicode_minus"] = False

OUT = "/Users/zhangpeishi1/WorkBuddy/2026-07-23-09-55-49/ppt-work/images"
BRAND = "#0053D4"
TEXT = "#332115"

def save(fig, name):
    fig.savefig(f"{OUT}/{name}", transparent=True, dpi=250, bbox_inches="tight", facecolor="none")
    plt.close(fig)

# Chart 1: SWE-bench 控制变量
fig, ax = plt.subplots(figsize=(6, 3.8))
labels = ["基线\nGPT-4", "SWE-agent\nHarness", "工具格式\n优化"]
vals = [3.8, 12.5, 68.3]
colors = ["#94A3B8", BRAND, "#E17055"]
bars = ax.bar(labels, vals, color=colors, width=0.55)
ax.set_title("SWE-bench 解决率：Harness 的独立贡献", fontsize=12, fontweight="bold", color=TEXT)
ax.set_ylabel("解决率 (%)", color=TEXT)
ax.set_ylim(0, 75)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
for b, v in zip(bars, vals):
    ax.text(b.get_x() + b.get_width()/2, v + 1.5, f"{v}%", ha="center", fontsize=10, fontweight="bold", color=TEXT)
save(fig, "chart_swe_bench.png")

# Chart 2: 三阶段演进
fig, ax = plt.subplots(figsize=(6.5, 3.5))
stages = ["Prompt\n2022-24", "Context\n2025", "Harness\n2026"]
y = [1, 2, 3]
ax.hlines(y, 0.2, 0.8, colors=BRAND, linewidth=3)
for i, (s, yi) in enumerate(zip(stages, y)):
    ax.scatter(0.5, yi, s=180, color=["#94A3B8","#6366F1",BRAND][i], zorder=3)
    ax.text(0.92, yi, s, va="center", fontsize=10, color=TEXT)
ax.set_xlim(0, 1.5)
ax.set_ylim(0.5, 3.5)
ax.axis("off")
ax.set_title("Agent 工程三阶段演进", fontsize=12, fontweight="bold", color=TEXT, pad=10)
save(fig, "chart_evolution.png")

# Chart 3: 三家公司路线对比
fig, ax = plt.subplots(figsize=(6.5, 3.8))
cos = ["Anthropic", "OpenAI", "Kimi"]
dims = ["研究系统\n性", "生产\n系统化", "模型\n内化"]
# stacked metaphor as grouped bars
research = [9, 6, 7]
prod = [6, 9, 5]
model = [5, 5, 9]
x = range(len(cos))
w = 0.25
ax.bar([i-w for i in x], research, w, label="Harness 当学问", color="#6366F1")
ax.bar(x, prod, w, label="Harness 当生产", color=BRAND)
ax.bar([i+w for i in x], model, w, label="Harness 训进模型", color="#E17055")
ax.set_xticks(list(x))
ax.set_xticklabels(cos)
ax.set_ylim(0, 10)
ax.legend(frameon=False, fontsize=8, loc="upper right")
ax.set_title("三家公司 Harness 路线对比（示意）", fontsize=12, fontweight="bold", color=TEXT)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
save(fig, "chart_companies.png")

# Chart 4: ROI 对照
fig, ax = plt.subplots(figsize=(6, 3.5))
labels = ["单 Agent\n20min $9", "完整 Harness\n6h $200"]
costs = [9, 200]
ax.bar(labels, costs, color=[BRAND, "#E17055"], width=0.5)
ax.set_title("Anthropic Sprint：成本 vs 可用性", fontsize=12, fontweight="bold", color=TEXT)
ax.set_ylabel("成本 ($)", color=TEXT)
for i, v in enumerate(costs):
    ax.text(i, v + 5, f"${v}", ha="center", fontweight="bold", color=TEXT)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
save(fig, "chart_roi.png")

print("charts saved to", OUT)
