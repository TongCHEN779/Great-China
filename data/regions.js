// ==========================================================================
// 区域 / 文明注册表 —— “世界五千年”
//   continent 用于世界总览的分洲归类；各洲、各国的先后即此数组顺序。
//   新增国家：准备 data/<国>/<国>.js（含 periods/rulers/figures/relations），
//   在 index.html 引入后，于此登记一条即可。
// ==========================================================================
function R(id,continent,name,title,ns){
  return {id,continent,name,title,
    yearStart:Math.min(...ns.periods.map(p=>p.start)),
    yearEnd:Math.max(...ns.periods.map(p=>p.end)),
    periods:ns.periods, rulers:ns.rulers, figures:ns.figures, relations:ns.relations||{}};
}
window.REGIONS = [
  // ---------------- 亚洲 ----------------
  R("china","亚洲","中国","中华",CHINA),
  R("japan","亚洲","日本","日本",JAPAN),
  R("korea","亚洲","朝鲜","朝鲜 / 韩国",KOREA),
  R("vietnam","亚洲","越南","越南",VIETNAM),
  R("thailand","亚洲","泰国","泰国",THAILAND),
  R("india","亚洲","印度","印度",INDIA),
  R("pakistan","亚洲","巴基斯坦","巴基斯坦",PAKISTAN),
  R("persia","亚洲","波斯","波斯 / 伊朗",PERSIA),
  R("arab","亚洲","阿拉伯","阿拉伯（哈里发）",ARAB),
  // ---------------- 欧洲 ----------------
  R("greece","欧洲","希腊","古希腊",GREECE),
  R("rome","欧洲","罗马","古罗马 / 拜占庭",ROME),
  R("italy","欧洲","意大利","意大利",ITALY),
  R("spain","欧洲","西班牙","西班牙",SPAIN),
  R("france","欧洲","法国","法国",FRANCE),
  R("england","欧洲","英国","英国",ENGLAND),
  R("germany","欧洲","德国","德国",GERMANY),
  R("denmark","欧洲","丹麦","丹麦",DENMARK),
  R("russia","欧洲","俄罗斯","俄罗斯",RUSSIA),
  // ---------------- 非洲 ----------------
  R("egypt","非洲","埃及","古埃及",EGYPT),
  R("morocco","非洲","摩洛哥","摩洛哥",MOROCCO),
  R("algeria","非洲","阿尔及利亚","阿尔及利亚",ALGERIA),
  R("congo","非洲","刚果","刚果",CONGO),
  // ---------------- 美洲 ----------------
  R("usa","美洲","美国","美国",USA),
  R("mexico","美洲","墨西哥","墨西哥",MEXICO),
  R("brazil","美洲","巴西","巴西",BRAZIL),
  R("chile","美洲","智利","智利",CHILE),
  // ---------------- 大洋洲 ----------------
  R("australia","大洋洲","澳大利亚","澳大利亚",AUSTRALIA)
];
window.CONTINENTS = ["亚洲","欧洲","非洲","美洲","大洋洲"];
window.DEFAULT_REGION = "china";
