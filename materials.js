// 这里编辑每一期的「余响」。条目按从上到下的顺序出现，空数组会隐藏整个区域。
// 图片可以用已有的 @winter、@prologue，或填 assets/文件名.jpg。
// 可选 at 写节目中的秒数，或 "02:35"。请只填写核实过的时间。
window.collections = {
  winter: [
    { type: "images", title: "本期画作", items: [
      { src: "@winter", caption: "冬眠，美食和逃离", alt: "雪夜的窗边，灯下有一碗升着热气的食物" }
    ]}
  ],
  prologue: [
    { type: "music", title: "D 小调幻想曲", subtitle: "Fantasia No. 3 in D minor, K. 397",
      artist: "沃尔夫冈·阿马德乌斯·莫扎特", artistEn: "Wolfgang Amadeus Mozart",
      cover: "@prologue", links: [
        {label:"查看乐谱",url:"https://imslp.org/wiki/Fantasia_in_D_minor%2C_K.397%2F385g_%28Mozart%2C_Wolfgang_Amadeus%29"},
        {label:"Spotify 搜索",url:"https://open.spotify.com/search/Mozart%20Fantasia%20K.%20397"},
        {label:"Apple Music 搜索",url:"https://music.apple.com/us/search?term=Mozart%20Fantasia%20K.%20397"}
      ]
    },
    { type: "images", title:"本期画作", items:[
      {src:"@prologue",caption:"序章",alt:"深蓝色廊道尽头，月光落在遥远的山谷上"}
    ]}
  ]
};
