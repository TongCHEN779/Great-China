# 中华五千年 · 历史长河（可扩展为「世界五千年」）

一个交互式的历史可视化网页（纯静态，无需构建）。

## 三层交互

1. **纵向朝代时间轴**（公元前 3000 — 至今）：时间自上而下流淌。大时代以左侧竖标归类，其下细分小朝代并列成条（如汉分西汉/新/东汉，南北朝列出各国等）。短命王朝采用分段最小高度比例尺放大。当代（中华人民共和国）自动延续到当前年份。
2. **帝王世系 + 著名人物**：点击任一朝代，进入双栏关系图，左右共用同一纵向年代轴。左栏为历代君主（实线＝继位关系），右栏为各领域名人（按 文学/政治/军事/思想/科技/艺术/史学 配色）。**虚线表示人物关系**（君臣、师徒、政敌、挚友……，可跨越君主与名人）。
3. **人物生平页**：点击任一人物，查看其简介、生卒/在位、继位关系与人物关系，均可点击跳转。

## 使用

用浏览器直接打开 `index.html` 即可（仅通过 CDN 引入 D3.js，其余为本地文件）。

## 部署到 GitHub Pages

推送到 GitHub → 仓库 **Settings → Pages** → Source 选 `main` 分支、`/ (root)` → 访问 `https://<用户名>.github.io/<仓库名>/`。

## 目录结构

```
index.html                 页面骨架（引入下列文件）
css/styles.css             全部样式
js/app.js                  应用逻辑（时间轴 / 关系网 / 人物页，区域无关）
data/
  regions.js               区域/文明注册表（“世界五千年”扩展点）
  china/
    periods.js             CHINA.periods   —— 朝代（含细分与所属大时代 group）
    rulers.js              CHINA.rulers    —— 每个朝代 id 对应的历代君主数组
    figures.js             CHINA.figures   —— 每个朝代 id 对应的著名人物数组
    relations.js           CHINA.relations —— 人物关系（跨君主与名人）
```

扩展内容只需编辑 `data/china/` 下对应文件；无需改动 `js/app.js`。

## 数据格式

```js
// 朝代（periods.js）  present:true 表示延续至今，会自动更新结束年
{ id:"tang", group:"隋唐", name:"唐", start:618, end:907, color:"#e76f51", blurb:"…" }

// 君主（rulers.js，CHINA.rulers["tang"] = [...]，按即位先后）
{ id:"lishimin", hao:"唐太宗", name:"李世民", era:"贞观", start:626, end:649,
  rel:"子",   // 与前一位君主的关系，用于自动生成继位连线；"" 表示不连线
  bio:"…" }

// 名人（figures.js，CHINA.figures["tang"] = [...]）
{ id:"f_libai", name:"李白", field:"文学", start:701, end:762, bio:"…" }

// 关系（relations.js，CHINA.relations["tang"] = [...]）
{ a:"f_weizheng", b:"lishimin", label:"君臣" }   // a/b 为同朝代内君主或名人的 id
```

## 新增一个国家 / 文明（扩展为「世界五千年」）

1. 新建目录 `data/<国家>/`，按同样结构准备 `periods.js`、`rulers.js`、`figures.js`、`relations.js`（把 `CHINA` 换成如 `ROME` 等命名空间）。
2. 在 `index.html` 中按顺序引入这些文件。
3. 在 `data/regions.js` 的 `REGIONS` 数组中登记一条：

```js
{ id:"rome", name:"罗马", title:"世界五千年 · 罗马", subtitle:"…",
  yearStart:-753, yearEnd:1453,
  periods:ROME.periods, rulers:ROME.rulers, figures:ROME.figures, relations:ROME.relations }
```

页面顶部的区域切换按钮会自动出现，路由为 `#/rome`、`#/rome/dynasty/<id>` 等。应用逻辑无需改动。

> 注：上古（三皇五帝、夏、商、西周）年代多为传统推定；部分短祚君主与古代人物生卒为约数，请以权威史料为准。当代人物仅收录广受公认的科学与文化人物。
