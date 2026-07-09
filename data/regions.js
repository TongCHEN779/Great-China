// ==========================================================================
// 区域 / 文明注册表 —— 为“世界五千年”预留扩展点
//   要新增一个国家/文明：在其目录下按同样结构准备
//   periods / rulers / figures / relations，然后在此登记一条即可。
// ==========================================================================
window.REGIONS = [
  {
    id:        "china",
    name:      "中国",
    title:     "中华五千年",
    subtitle:  "历 史 长 河 · 帝 王 世 系 与 群 星",
    yearStart: -3000,
    yearEnd:   2026,
    periods:   CHINA.periods,
    rulers:    CHINA.rulers,
    figures:   CHINA.figures,
    relations: CHINA.relations
  }
  // 未来： { id:"rome", name:"罗马", title:"世界五千年 · 罗马", periods:ROME.periods, ... }
];
window.DEFAULT_REGION = "china";
