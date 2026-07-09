// 刚果 · Congo
window.CONGO = {
  periods:[
    {id:"kongo_kingdom",group:"古代",name:"刚果王国",start:1390,end:1857,color:"#a9dfbf",blurb:"中部非洲强盛王国，与葡萄牙通商、皈依天主教。"},
    {id:"belgian_congo",group:"近现代",name:"比属刚果",start:1885,end:1960,color:"#7dcea0",blurb:"先为利奥波德二世私产，后为比利时殖民地。"},
    {id:"congo_modern",group:"近现代",name:"刚果（现代）",start:1960,end:2026,present:true,color:"#52be80",blurb:"1960年独立，非洲中部的资源大国。"}
  ],
  rulers:{
    kongo_kingdom:[
      {id:"joao1_kongo",hao:"若昂一世",name:"恩津加·恩库武",start:1470,end:1509,rel:"",bio:"首位皈依天主教的刚果国王。"},
      {id:"afonso1",hao:"阿方索一世",name:"恩津加·姆本巴",start:1456,end:1543,rel:"",bio:"推动识字、外交与基督教化的刚果国王。"}
    ],
    congo_modern:[
      {id:"lumumba",hao:"卢蒙巴",name:"帕特里斯·卢蒙巴",start:1925,end:1961,rel:"",bio:"独立后首任总理，泛非主义象征，遇害殉难。"},
      {id:"mobutu",hao:"蒙博托",name:"蒙博托·塞塞·塞科",start:1930,end:1997,rel:"",bio:"长期执政三十余年，将国名改为扎伊尔。"}
    ]
  },
  figures:{
    belgian_congo:[{id:"f_kimbangu",name:"西蒙·金邦古",field:"思想",start:1887,end:1951,bio:"本土先知，金邦古教创始人，民族觉醒的象征。"}],
    congo_modern:[{id:"f_franco",name:"弗兰科",field:"艺术",start:1938,end:1989,bio:"弗兰科·卢安博，伦巴音乐大师，“刚果音乐之王”。"}]
  },
  relations:{
    kongo_kingdom:[{a:"joao1_kongo",b:"afonso1",label:"父子"}]
  }
};
