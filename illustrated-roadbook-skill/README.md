# Illustrated Roadbook

把出行日期、酒店和想去的点，做成一页能在手机上用的**完整带图路书**。

主交付不是聊天里的简表，而是带实景图、开馆日和官网预约按钮的单页 HTML。需要分享时，只部署这一目录到 Vercel。

金样（国庆英伦十日）：https://uk-national-day-roadbook.vercel.app

## 它会做什么

- 先核官方开闭馆、礼拜日、季节末入和火车方向，再排天
- 每个主要景点一张维基实景图（带正当 User-Agent，不用随机图库）
- 门票、分时入场、长途火车：只放机构官网
- `generate.py` 生成 `index.html`；另备一份 `guide.md`
- 粘顶日导航、可勾行李清单、钱和车站速记

## 安装

仓库目前在 `trip` 的 `illustrated-roadbook-skill` 分支：

https://github.com/poemszhang/trip/tree/illustrated-roadbook-skill/illustrated-roadbook-skill

本机已装在 `~/.cursor/skills/illustrated-roadbook`。若要在另一台电脑安装：

```bash
git clone -b illustrated-roadbook-skill https://github.com/poemszhang/trip.git /tmp/trip
cp -R /tmp/trip/illustrated-roadbook-skill ~/.cursor/skills/illustrated-roadbook
```

重新开启 Cursor 会话后即可通过自然语言自动触发。

## 使用示例

```text
帮我做一份国庆英伦十日完整路书，10.2 落地伦敦，10.11 中午飞机回国。
```

```text
太简略了，我希望是一个完整的路书，有图，如果需要预约有链接。
```

```text
按这个路书 skill 做一版京都五日，酒店在四条，要金阁、伏见稻荷和奈良一天。
```

```text
把这份路书部署到 Vercel，我手机上看看。
```

## 你需要提供

- 起止日期、进出机场或车站、末班时间
- 每晚住哪（城市 + 酒店名或商圈）
- 必去 / 想去 / 可砍
- 护照与签证类型（会写进路书，不靠聊天记住）

完整工作流、日历规则、取图脚本和样式见 [`SKILL.md`](./SKILL.md)。

拉景点图：

```bash
python3 ~/.cursor/skills/illustrated-roadbook/scripts/fetch_thumbs.py \
  outputs/<slug>/assets/manifest.json
```

`manifest.json` 把文件名映射到英文维基标题，例如 `{"hero.jpg": "Palace of Westminster"}`。
