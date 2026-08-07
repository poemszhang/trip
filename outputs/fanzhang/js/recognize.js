/** 启发式菜品识别（本地颜色匹配，可后续替换为 API） */

const FOODS = [
  { name: '白米饭', meta: '主食 · 约 200g', price: 3, colors: [[7, 7, 7], [8, 8, 7]] },
  { name: '番茄炒蛋', meta: '家常菜', price: 18, colors: [[7, 2, 1], [7, 7, 2], [8, 6, 1]] },
  { name: '清炒时蔬', meta: '素菜', price: 16, colors: [[1, 5, 2], [2, 6, 2], [1, 4, 1]] },
  { name: '红烧肉', meta: '硬菜', price: 38, colors: [[6, 2, 1], [7, 3, 2], [5, 2, 1]] },
  { name: '面条', meta: '主食', price: 15, colors: [[7, 6, 4], [8, 7, 5], [6, 5, 3]] },
  { name: '咖啡', meta: '饮品', price: 22, colors: [[4, 2, 1], [3, 2, 1], [5, 3, 2]] },
  { name: '沙拉', meta: '轻食', price: 28, colors: [[2, 5, 2], [1, 4, 1], [7, 7, 6]] },
  { name: '汤品', meta: '汤羹', price: 12, colors: [[7, 6, 4], [6, 5, 3], [7, 7, 5]] },
];

function colorScore(a, b) {
  const dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2];
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

export function recognizeFromColors(colors) {
  if (!colors.length) {
    return { name: '', meta: '点击填写菜名', price: '', confidence: 0, alternatives: [] };
  }

  const scored = FOODS.map((food) => {
    let best = Infinity;
    colors.forEach((c) => {
      food.colors.forEach((fc) => {
        best = Math.min(best, colorScore(c, fc));
      });
    });
    const confidence = Math.max(0, Math.min(1, 1 - best / 6));
    return { ...food, confidence };
  }).sort((a, b) => b.confidence - a.confidence);

  const top = scored[0];
  const alternatives = scored.slice(1, 4).filter((f) => f.confidence > 0.15);

  return {
    name: top.confidence > 0.25 ? top.name : '',
    meta: top.confidence > 0.25 ? top.meta : '自己填写',
    price: top.confidence > 0.25 ? top.price : '',
    confidence: top.confidence,
    alternatives,
  };
}
