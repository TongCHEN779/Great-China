// ==========================================================================
// 中华 · 朝代（含细分小朝代）
// ==========================================================================
window.CHINA = window.CHINA || {};
CHINA.periods = [
  {
    "id": "sanhuang",
    "group": "上古",
    "name": "三皇五帝",
    "start": -3000,
    "end": -2070,
    "color": "#9c8f7a",
    "blurb": "传说时代。黄帝、颛顼、帝喾、尧、舜，禅让相继，中华文明的神话源头。"
  },
  {
    "id": "xia",
    "group": "上古",
    "name": "夏",
    "start": -2070,
    "end": -1600,
    "color": "#6a994e",
    "blurb": "史载第一个世袭王朝，大禹之子启开“家天下”，终于暴君桀。"
  },
  {
    "id": "shang",
    "group": "上古",
    "name": "商",
    "start": -1600,
    "end": -1046,
    "color": "#a68a64",
    "blurb": "青铜与甲骨文的时代，盘庚迁殷，武丁盛世，亡于纣王。"
  },
  {
    "id": "xizhou",
    "group": "周",
    "name": "西周",
    "start": -1046,
    "end": -771,
    "color": "#cd7f32",
    "blurb": "武王伐纣建周，分封制与礼乐文明的确立，终于烽火戏诸侯。"
  },
  {
    "id": "chunqiu",
    "group": "周",
    "name": "春秋",
    "start": -770,
    "end": -476,
    "color": "#c68b3c",
    "blurb": "东周前期，礼崩乐坏，五霸迭兴，孔子与诸子之学萌发。"
  },
  {
    "id": "zhanguo",
    "group": "周",
    "name": "战国",
    "start": -475,
    "end": -221,
    "color": "#b5651d",
    "blurb": "七雄争霸，变法图强，百家争鸣，思想与兼并的激荡时代。"
  },
  {
    "id": "qin",
    "group": "秦",
    "name": "秦",
    "start": -221,
    "end": -206,
    "color": "#2b2d42",
    "blurb": "秦始皇一统六国，书同文车同轨，中国第一个中央集权帝国。"
  },
  {
    "id": "xihan",
    "group": "汉",
    "name": "西汉",
    "start": -202,
    "end": 8,
    "color": "#e63946",
    "blurb": "高祖立汉，文景之治，武帝雄图，昭宣中兴，奠定汉民族根基。"
  },
  {
    "id": "xin",
    "group": "汉",
    "name": "新",
    "start": 9,
    "end": 23,
    "color": "#b23a3a",
    "blurb": "王莽篡汉，托古改制，旋即天下大乱而亡。"
  },
  {
    "id": "donghan",
    "group": "汉",
    "name": "东汉",
    "start": 25,
    "end": 220,
    "color": "#d1495b",
    "blurb": "光武中兴，明章之治，后期外戚宦官交替专权，终成三国之势。"
  },
  {
    "id": "caowei",
    "group": "三国",
    "name": "曹魏",
    "start": 220,
    "end": 266,
    "color": "#1d3557",
    "blurb": "曹丕篡汉建魏，据中原最强，终为司马氏所代。"
  },
  {
    "id": "shuhan",
    "group": "三国",
    "name": "蜀汉",
    "start": 221,
    "end": 263,
    "color": "#2a9d8f",
    "blurb": "刘备以汉室正统立国于蜀，诸葛亮辅政，二世而亡。"
  },
  {
    "id": "sunwu",
    "group": "三国",
    "name": "孙吴",
    "start": 222,
    "end": 280,
    "color": "#457b9d",
    "blurb": "孙权据江东立吴，三国中存续最久，末帝孙皓降晋。"
  },
  {
    "id": "xijin",
    "group": "晋",
    "name": "西晋",
    "start": 266,
    "end": 316,
    "color": "#3a7d6e",
    "blurb": "司马炎代魏灭吴，短暂统一，旋因八王之乱、永嘉之乱而崩。"
  },
  {
    "id": "dongjin",
    "group": "晋",
    "name": "东晋",
    "start": 317,
    "end": 420,
    "color": "#52796f",
    "blurb": "衣冠南渡，偏安江南，门阀政治，淝水一战存续。"
  },
  {
    "id": "shiliuguo",
    "group": "晋",
    "name": "十六国",
    "start": 304,
    "end": 439,
    "color": "#84a98c",
    "blurb": "五胡在北方相继建国，前秦苻坚一度统一，淝水之败后再度分裂。"
  },
  {
    "id": "liusong",
    "group": "南朝",
    "name": "宋(刘宋)",
    "start": 420,
    "end": 479,
    "color": "#6b9bd1",
    "blurb": "刘裕代晋，南朝之始，元嘉之治为一时之盛。"
  },
  {
    "id": "nanqi",
    "group": "南朝",
    "name": "齐",
    "start": 479,
    "end": 502,
    "color": "#7aa5d6",
    "blurb": "萧道成篡宋，国祚短促，永明之治后宗室相残。"
  },
  {
    "id": "nanliang",
    "group": "南朝",
    "name": "梁",
    "start": 502,
    "end": 557,
    "color": "#89b0da",
    "blurb": "梁武帝萧衍在位近半世纪，崇佛误国，侯景之乱由盛转衰。"
  },
  {
    "id": "nanchen",
    "group": "南朝",
    "name": "陈",
    "start": 557,
    "end": 589,
    "color": "#98badf",
    "blurb": "陈霸先立陈，南朝最弱，后主陈叔宝耽乐，为隋所灭。"
  },
  {
    "id": "beiwei",
    "group": "北朝",
    "name": "北魏",
    "start": 386,
    "end": 534,
    "color": "#7b5ea7",
    "blurb": "鲜卑拓跋氏统一北方，孝文帝汉化改革，后分裂为东西魏。"
  },
  {
    "id": "dongwei",
    "group": "北朝",
    "name": "东魏",
    "start": 534,
    "end": 550,
    "color": "#8a6fb0",
    "blurb": "高欢所立傀儡政权，实权在高氏，后为北齐所代。"
  },
  {
    "id": "xiwei",
    "group": "北朝",
    "name": "西魏",
    "start": 535,
    "end": 557,
    "color": "#9880ba",
    "blurb": "宇文泰所立，府兵制之源，后为北周所代。"
  },
  {
    "id": "beiqi",
    "group": "北朝",
    "name": "北齐",
    "start": 550,
    "end": 577,
    "color": "#a690c4",
    "blurb": "高洋代东魏，前明后暴，为北周所灭。"
  },
  {
    "id": "beizhou",
    "group": "北朝",
    "name": "北周",
    "start": 557,
    "end": 581,
    "color": "#b4a1ce",
    "blurb": "宇文氏代西魏，武帝灭北齐统一北方，为隋文帝奠基。"
  },
  {
    "id": "sui",
    "group": "隋唐",
    "name": "隋",
    "start": 581,
    "end": 618,
    "color": "#f4a261",
    "blurb": "隋文帝再统一，开科举、凿运河；炀帝穷奢极欲，二世而亡。"
  },
  {
    "id": "tang",
    "group": "隋唐",
    "name": "唐",
    "start": 618,
    "end": 907,
    "color": "#e76f51",
    "blurb": "贞观、开元盛世，万国来朝；安史之乱后藩镇割据，终于朱温。"
  },
  {
    "id": "wudai",
    "group": "五代十国",
    "name": "五代",
    "start": 907,
    "end": 960,
    "color": "#8d6e4a",
    "blurb": "中原梁唐晋汉周五朝更替，武人当国，直到赵匡胤黄袍加身。"
  },
  {
    "id": "shiguo",
    "group": "五代十国",
    "name": "十国",
    "start": 902,
    "end": 979,
    "color": "#a3835c",
    "blurb": "南方及河东先后并立的十个割据政权，经济文化各有可观。"
  },
  {
    "id": "beisong",
    "group": "宋",
    "name": "北宋",
    "start": 960,
    "end": 1127,
    "color": "#606c38",
    "blurb": "重文抑武，经济科技文化极盛，终于靖康之变。"
  },
  {
    "id": "nansong",
    "group": "宋",
    "name": "南宋",
    "start": 1127,
    "end": 1279,
    "color": "#788a48",
    "blurb": "偏安江南，与金对峙，理学与词学鼎盛，亡于崖山。"
  },
  {
    "id": "liao",
    "group": "宋",
    "name": "辽",
    "start": 916,
    "end": 1125,
    "color": "#7209b7",
    "blurb": "契丹耶律氏建国，得燕云十六州，与北宋长期并立。"
  },
  {
    "id": "xixia",
    "group": "宋",
    "name": "西夏",
    "start": 1038,
    "end": 1227,
    "color": "#c9a227",
    "blurb": "党项李元昊建国，创西夏文，周旋于宋辽金之间，亡于蒙古。"
  },
  {
    "id": "jin2",
    "group": "宋",
    "name": "金",
    "start": 1115,
    "end": 1234,
    "color": "#b5179e",
    "blurb": "女真完颜氏建国，灭辽及北宋，与南宋对峙，亡于蒙古。"
  },
  {
    "id": "yuan",
    "group": "元明清",
    "name": "元",
    "start": 1271,
    "end": 1368,
    "color": "#3a0ca3",
    "blurb": "蒙古忽必烈定国号元，疆域空前，行省制与元曲兴盛。"
  },
  {
    "id": "ming",
    "group": "元明清",
    "name": "明",
    "start": 1368,
    "end": 1644,
    "color": "#d00000",
    "blurb": "朱元璋驱元复汉，永乐盛世，郑和下西洋，终于李自成与清军。"
  },
  {
    "id": "qing",
    "group": "元明清",
    "name": "清",
    "start": 1636,
    "end": 1912,
    "color": "#e0a500",
    "blurb": "满洲入主，康乾盛世，后遭列强冲击，末代帝制在此终结。"
  },
  {
    "id": "minguo",
    "group": "近现代",
    "name": "中华民国",
    "start": 1912,
    "end": 1949,
    "color": "#6c757d",
    "blurb": "帝制终结，共和肇建，军阀、革命与抗战交织的转型年代。"
  },
  {
    "id": "prc",
    "group": "近现代",
    "name": "中华人民共和国",
    "start": 1949,
    "end": 2026,
    "color": "#c1121f",
    "blurb": "1949年建立，开启当代中国历史的新纪元。",
    "present": true
  }
];
