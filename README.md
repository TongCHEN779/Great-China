# 世界五千年 · 历史长河

一个交互式的世界历史可视化网页（纯静态，无需构建）。以中国为起点，现已并入多国文明。

## 视图

1. **世界总览**（`#/world`，首页）：各文明**横向并置**在同一条纵向年代轴上（自上而下，公元前 3000 → 至今），按**大洲分组**（亚洲 / 欧洲 / 非洲 / 美洲）并标注国名。内容较宽，底部有**横向滚动条**滑动查看；左侧年代轴固定不动。点击任一朝代进入详情。
2. **单一文明**（`#/china`、`#/rome`…）：某一文明自身的纵向时间轴，大时代分组、短命王朝放大。
3. **朝代页**：左＝历代君主（实线继位关系），右＝各领域名人（文学/政治/军事/思想/科技/艺术/史学），虚线为人物关系（含君主与名人之间）。
4. **人物生平页**：简介、在位/生卒、继位关系与人物关系，皆可点击跳转。

顶部导航：🌍 世界总览 + 按大洲排列的各国按钮。

## 已收录文明

- 亚洲：中国、日本、朝鲜、越南、泰国、印度、巴基斯坦、波斯/伊朗、阿拉伯
- 欧洲：古希腊、古罗马/拜占庭、意大利、西班牙、法国、英国、德国、丹麦、俄罗斯
- 非洲：古埃及、摩洛哥、阿尔及利亚、刚果
- 美洲：美国、墨西哥、巴西、智利
- 大洋洲：澳大利亚

共 27 个文明、约 180 个历史时期、340+ 位君主、350+ 位名人。

## 使用

浏览器直接打开 `index.html`（仅 CDN 引入 D3.js）。

## 部署到 GitHub Pages

推送到 GitHub → 仓库 **Settings → Pages** → `main` 分支 `/ (root)` → 访问 `https://<用户名>.github.io/<仓库名>/`。

## 目录结构

```
index.html            骨架（按顺序引入下列文件）
css/styles.css        样式
js/app.js             逻辑（区域无关：世界总览 / 单一文明 / 朝代 / 人物）
data/
  regions.js          区域注册表（continent 分洲 + 各文明数据引用）
  china/  periods.js · rulers.js · figures.js · relations.js
  japan/  japan.js
  india/  india.js
  persia/ persia.js
  greece/ greece.js
  rome/   rome.js
  england/england.js
  france/ france.js
  russia/ russia.js
  egypt/  egypt.js
  usa/    usa.js
```

中国拆为 4 个文件；其余文明每国一个文件（`window.<国名> = { periods, rulers, figures, relations }`）。两种写法结构一致。

## 数据格式

```js
// 时期 period（present:true 表示延续至今，结束年自动更新）
{ id:"tang", group:"隋唐", name:"唐", start:618, end:907, color:"#e76f51", blurb:"…" }
// 君主 ruler（rulers[periodId] = [...]）
{ id:"lishimin", hao:"唐太宗", name:"李世民", era:"贞观", start:626, end:649, rel:"子", bio:"…" }
// 名人 figure（figures[periodId] = [...]）
{ id:"f_libai", name:"李白", field:"文学", start:701, end:762, bio:"…" }
// 关系 relation（relations[periodId] = [...]，a/b 为同一时期内君主或名人的 id）
{ a:"f_weizheng", b:"lishimin", label:"君臣" }
```

## 新增一个文明

1. 建 `data/<国>/<国>.js`：`window.<NS> = { periods:[…], rulers:{…}, figures:{…}, relations:{…} };`
2. 在 `index.html` 引入该文件（放在 `regions.js` 之前）。
3. 在 `data/regions.js` 的 `REGIONS` 数组登记一条，注明 `continent`、`name`、`title`、`yearStart/yearEnd` 及数据引用。

世界总览与导航会自动纳入该文明，`js/app.js` 无需改动。

> 注：上古年代多为传统推定；世界各国的朝代与人物为**精选代表**，生卒/在位年多为约数，请以权威史料为准。当代仅收录广受公认的历史人物。
