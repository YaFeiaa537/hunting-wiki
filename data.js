/* 荒野狩猎百科 · 内容数据：后台发布/导出的就是这份文件，替换它即可更新网站 */
window.SITE_DATA = {
 "version": 2,
 "site": {
  "title": "荒野狩猎百科",
  "subtitle": "TheHunter · COTW",
  "intro": "把每张地图的物种、饮水与进食时间、推荐武器、关键点位、稀有毛色和任务成就整理成表，进图前扫一眼，进图后不空手。内容由站主在管理员后台维护，随时补充。",
  "footer": "本站为玩家自建攻略库，与 Avalanche Studios / Expansive Worlds 无任何关联。《猎人：荒野的召唤™》名称、素材与相关版权归原厂商所有。"
 },
 "auth": {
  "user": "admin",
  "pass": "Axx3Ei80Lj8od2hqaGw="
 },
 "maps": [
  {
   "id": "hirschfelden",
   "name": "希尔施费尔登",
   "en": "Hirschfelden Hunting Reserve",
   "region": "德国",
   "desc": "德国乡野：农田、针叶林与小镇交错，视野通透、地形平缓，是熟悉追踪、饮水点与步枪射击的第一张图。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gro5v",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gk8ns",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gk5s4",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gk4m2",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gt4g0",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gbdtc",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "layton",
   "name": "莱顿湖区",
   "en": "Layton Lake District",
   "region": "美国 · 太平洋西北",
   "desc": "湖泊、湿地与落叶林交错的北美林区，白尾鹿与黑熊资源丰富，适合练习弓箭与林间潜行。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gexql",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gjx1n",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gm1bx",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g88vc",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gn3cl",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gkf8c",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "medved",
   "name": "梅德韦-泰加",
   "en": "Medved-Taiga National Park",
   "region": "俄罗斯 · 西伯利亚",
   "desc": "冻原与泰加林交界的极寒荒野，地形开阔、天气严酷，驯鹿与驼鹿常成群迁徙。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gfo6r",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gx4aq",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g5w8t",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g7tiu",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gm2oz",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gqtup",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "vurhonga",
   "name": "武尔洪加草原",
   "en": "Vurhonga Savanna Reserve",
   "region": "非洲 · 稀树草原",
   "desc": "能见度极佳的稀树草原，水塘与灌木带是核心猎场，长距离狙击与水塘伏击的经典地图。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86g6rp2",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86glf6n",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gmpv7",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g641z",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g9ygk",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gn5up",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "parque",
   "name": "费尔南多庄园",
   "en": "Parque Fernando",
   "region": "阿根廷 · 巴塔哥尼亚",
   "desc": "巴塔哥尼亚高原、林地与草甸交接，风向多变、遮挡密集，适合练习风向修正与长线跟踪。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gx3r5",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gvk6t",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g8ao7",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86guxr7",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gi3up",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gapka",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "yukon",
   "name": "育空河谷",
   "en": "Yukon Valley Nature Reserve",
   "region": "美国 · 阿拉斯加",
   "desc": "阿拉斯加河谷与雪原，昼夜与天气变化剧烈，灰熊、驼鹿等大型物种体型庞大、血量厚。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86g4obn",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gw7jv",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gpshq",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gpjh4",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86grm5e",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gj57q",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "cuatro",
   "name": "夸特罗科利纳斯",
   "en": "Cuatro Colinas Game Reserve",
   "region": "西班牙",
   "desc": "西班牙山地、橄榄林与石墙农田，山羊与绵羊类物种集中，坡地射击角度刁钻。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86ggn49",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gj4yp",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86ge1gy",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g8qyx",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g4o7z",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gsssx",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "silverridge",
   "name": "银岭峰",
   "en": "Silver Ridge Peaks",
   "region": "美国 · 科罗拉多",
   "desc": "高海拔山脉与山谷，垂直落差大，需要长距离弹道与高倍镜支撑，适合练远程狙。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gifhz",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gsnuh",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86ggr1m",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gtgq4",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gyan5",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86go7ug",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "teawaroa",
   "name": "蒂阿拉罗瓦",
   "en": "Te Awaroa National Park",
   "region": "新西兰",
   "desc": "新西兰原始森林与海岸山脊，晨雾浓重、林下能见度低，追踪与呼唤技巧用得多。",
   "tips": "",
   "cover": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAMTBXgDASIAAhEBAxEB/8QAHQABAQADAQEBAQEAAAAAAAAAAAECAwQFBgcICf/EAEkQAAIBAgQDBQUGBAYBAwMCBwABAgMRBBIhMQVBUQYTImFxBzKBkaEUQrHB0fAjUmLhCBUzcoLxQySSohZT0rLCFxglNDVjc//EABkBAQEBAQEBAAAAAAAAAAAAAAABAgMEBf/EAC0RAQEAAwACAgEDAwMEAwAAAAABAgMREjEEIUETIlEyYXEUI4EzQpGhJLHB/9oADAMBAAIRAxEAPwD+VbAIAAWwsBCixbERAUALEsZEClgEWwEsSxlYWAxFjKxLASwsZWJYqJYthYoGIK0LALEsZWIBLFsBYipYWMrCwGNhYyaIESwsWxbAY2FjKwsBiWxQBBYysLBWNiNGVgwMbCxlYlgILFsLFEsLFAEsC2JbUIMWLYWCpYGViWCJYFsSwAC1gAIWxbEVCFsLFEKAAAsWwRALCwUFigCCxbEREAUlgIUWFiqAtiWAAFCIBYoEZDKxLBUBWLASxSksRAhRYqoC2AEBRYCAthYAQthYCFIi2AELYWAgLYtgMSgWAEMrEsBAUWAgKLASwsWwsBLAosAsBYoRiC2FgoCkZEQFFiqAqQsESwKCKgsUBGJbFsAIC2AVBYosUQFZCIWFigCWFigKgKAjEosWwVAWxCoAJFsRUsC2FgIC2ARLFLYASwsWwKrGwsZWDQGI1LawIIrixSlEsLFSFiCWFi7iwEsSxlYWAlhYthYogAAgKGBALAAVIiMuZAsLFWoAgLYASwsWw2AgLuQBuAUBoByAEK9QQAWwAAhSACkKBGAAAVgALyBCgLaEKAIrFsgAAYAADmAAAAApOYDchbgCDmAAYAAWHMcwAuB8AACBQICgCWJYo9ACALYCWIZEAgsVABYbF5gDEFAAaAIAQoAciFAEKAAsQoAgKAAsAAAAELYDYBYWIXQCAABYAABYAAAAAZSAACgSwDC9QBWQrAgsUcwIAAAAAu5AAACYAWDReZAACKAIUgAAWAAo3AaAC4AAfAALAAAAAIAA3KEAAFgAA5AA0SxQgABbASxQAJYWKAICjQCFAAgLoAJYaAAUEKAIUACWRWOQEsWwKBAUAQAAALgATcoAgsUASwsXkAMQXmCxEKkRGXoRQpCgANAAIUAQFFgJYDYAAAAAACxSAAQo3AhQAAAAgKAIWw0AAoAEsCgAQoAAACFAAg5lIAAAEAKBAUgFIBsAKQoCwCAAEKAJ6FAEKiFAAABcAAAQaAB6FIACGwYAAAVEKAIAGA5AAAwAAHIhUAAFwFwQoEsGAAAAEKAEAWxAKQC4AAAAAFAAEUEAVQQAOYFyACkKAACAAoAhSAAWwuL+QBgIXuBC7jYICkAAAch8AHwCYvqEAAKBAUWAgAAArIAKLBIAQoAgKAABQIUACAABuAAAsBcAAAICgAAAADAAAoERQAAAuBAUgAIAABoAAYAAj0KAIABBDLmYooFBQAAAAXBAKCFAAACAMAAgAD2A5gAAPiAuNwQCgAAAAAAAoIUAALgAAAAAAC4AEKwBAUgDkBuAA0AAWAAADmAAAAAhQBCkAApAKNgQCkKTYCkBALuB5gANgQCglwBQQoAAACFIAAAApCgCFFwIAAADFggCiwEKAAZCgCFsNiXAAAAS4YAXAAC4AAIpABQQAUhSACkKFAVIjAC+oJzApSACgAAAADsAAC2FyFAjKAAKQACkRQAAAERUABSFAm4AADkAAGo2ADcAXAAABYFIAAAEKgAA5AXAAAACgACFAhQAAAAgAAqAAAAAACACFIAAAGKMkiIvmBeRSFAAACFBAAAAAbABcAAByAAADQCcyjkAINCkuAKTYoC4AAAAAByHMCkAYFBLgAW5ABQAAAAAhQBPMAAAAAA5gCAoAl7AAANQQC8xsLgAAAABAKAEAAuAJyCKQCkAAgFigAAAFwQCgcwAAAAABAELcAAABQAAuQF4AKS44KCC4BgXAC5CoWHBLCxklczULlk6NdhY6KWFqVs3dwlPKruy2R2f5Dju7oTWGm/tCcqaS1kr2v8AM3NeV9Rm5Se68uxLHqT4BxCFB4iWFqKmpqlma3m/urzOWeBxEIOcqU1Hq1oLrynuEyxvquWxGbJU3EwaMWNAINiKoIUiBSFCgAAABgAEAKCACoAgAMcwAAAApABQAAKQAUAALgBALgFAgAAC4AAAALi43CAFIVACFIAYYFwAQKBACgQCwAIoAAAAA2CAW5BcAUEKAAAAAACMC4AhUQACMAEXYiKBSkRQAAAgAsAAsABSAAUE1ApBsOQAbgAAAABSALApAAKABEigCDcAAAAABQIUACFIUAAAAILABuAAuAABCsgAB6EAovoAAIAA5i4ABFRC8wABABbAcwCAAEJ5FIAAKBAUBETBUAAYIALYAALEuAKS4AC4DCKFy3IWwC4HwLYvEYjUysLDh1NQZWYyjh1iLGVhYcOsLFsWxbDh1EjOMWxGOp14fDTrzUKcHKT5JG8cepbxjgsDWxuIp4ehTlOpUdoxS3Z+t+zj2Acc7TcVprH4OrRwdOrKNWctE8vT4o/VfYP7B6OFhge0fFqWZVcOqtOnJbOX9rH9G0MNRwsMtKnGCvfwqx1uU1/XuvNLnu9fWP8A7r8h7I/4beznBMBKljqccRWqzcqr5NXuory2Pu6Psz7MUJ06kOF0FOlTVOm8vuJbW+LPpZVlE56mOitjn+rnfy3/AKfXPc6+ZxXsp7MYnCQwv2ClClTzOKjFaOSs36+Z812k9gHZ3i2Cw+GoUFToYWLlGgtFVqWtFze7S6ebP0V8SSV29DKnxOnJ6s3Nu2fljL4+q/jj+OO3v+HPjvBFkwGCljfG5OvSVll5K3Vyb9FFH4pxbhk+FY2phJzp1J03aTpu6T5q/kf6cydDF05QmoyjJWafNH4x7TvYNwLiUMTxTA4CUKzhldLDQV2uiWy9TWNx23l+qzc89M7/AFT/ANv4easyH1XbDsTxDs3i6iq4arGkm9XF5Ya6LNs2fLyVjjs15YXxyerXsxznlj6YgBHN0UApEAAFAEUCbixeYAgAAALQIAAACIUACkKgAAAvMgKABCgAAAAABADmAAAAg2AFBABR6gALi4AAC4AAAAUACcwAACAAAhQAAABgAAB5gACAUpAAFwABCgCAMARGSIi38gKAAAAAAAAAAAAAEKQAAAAKAAAAAWAAAACFAEBWiAUAAQoIwKCFAAAAAAAAAAACXAABkKyAAPgAFri2pRsBACAUguAAAAAIXsBVuCFAAcwAuTyKQAAwAsAAgAABC2JsAKQAUWCRS8EsC2CiXidY2LYyUTJQuWQ612Ko+RsyGaoytF5XaTsnybLxOtNhlPQp8JxFTByxaiu6U8jvve9vxaN+D4HiK9WSq06kKcdJSUdb2dtPgamFTyjycpkoH0GM7K4jD4/G0Ywm6eEpqpKTW+kXl9fEfRYv2Z8QwdB4x4SScYzxLg9lRXhXxzW+Zuacv4Yu3Ge6/PsplGjKcZSUW1Hd9D9U4T7HuJ1cVxapPB16lHB4SrOleP8Aq1ckrJeWaL+R6/ZL2H8YxGCxFHF4VxyTlUnJLR1I0YqnFPmnOu2/9huab+WL8jCffX4p3fkVUz9qw/sD4tUp0JrCVIZMGqjlJXXeZo3XnZKp9Dvq/wCH3GvCKviKNaNPB4agrU46ze9R25vxaGpoYvytc/L8GdK26Hdn7fxX2Accrwo4inhJU6uKzzyW/wBKOign8NWa8Z/h74zXp0q+GoSoQlJwjCUdXGMfefm2X9D+E/1WH5findlVM/R+Nex/jOFrYmOCwlevTw7hSul79WTt8t38jzcZ7MON8P4TV4jiqThGDpwhTyNyqTkr5V6K1/N2J+hlPw1Pk676r4yNM/dv8NXs1odruIY7F8RoS+z0FTyNr3k8+q6+KC+R+RYvs7xHh7wyxGFqQniVmpQa8Ule17dL3XwP7T/w2cN+x+zDh8qlFU6zc05W1lHM5L6yfxuZsuEtTOzPmE/L9RoUaWDoQoUYRhTpxUYxSsklsjVWxOtr6GzEzyxPLrVdfU8r1SfhlXxL2v5Hn4mvmg7ytFb25jEVdWeZiK1ldvwrZdTUKyr45pKTdorZHN/m1SLtHQ8riGOyu8p6vZHnLHOWqk2d8fpzs6+xwnGpxkvEz6bAcSp4uGWTV2j8zw+Nu1c9zh+PlCUWpFyxmTH3i+c9uXsu/wDqjhksbQyylQi3GnLM4xfXKveZ/FHHeC4rguNqYfEUqkLNqMpQcc3mkz/SrA4qnxHDOE7NtWaP5c/xJ+zHg/Ca9Tj08XiqdWs/DCEXUzPzvsvian+5j4X3HHG/o59n9N/9V/MjQNko2Zg0eOx7kKQXJVUAEAABVW4CAEBRqBC2AAgAAIcrAALFJsUAAABbEKAFwAA9AAAQHMAAABChAQAoELYAACk3AAACFAAABACgAQXKQBuAAGw9QACAKBAUAQFAEFyksAAAAAALkZSX1AAACIyW5EUCgAAgAAFwADAAAEAFIUgAFAAhQBCgAGQpAKAAAIUAAAAAAjBSagCgAALhALAoAgAAAEAAABYC4AjBSALgC4AAASwAAWIUAFuAQCjcAAAAAAAFJcXCBSAAAAJcbgpRFoXctiqJeIiRko+RnGBshSctIpu2uiNSJ1pUDLKrHp4HgmL4jTnPDwz5E3lWrdtWrdban1vZ7sD/AJtQw1ehdPEt06bevd1bZop/7raPna3M6Y67fTGWcx9vh8FgK2Nr06NGDcqk1Ti7NrM9l6s6sLwPG4jEvDRoyVVRzKP8103G3+7RLza6n6x2c9l+Nq46vUp4ao1TjDFyoQTShVpyUnG/RxzuL/ufqtD2FVcRiJujGVJSzwjUt/4pzzx9HCfdzXpNbWOn6Un9Vcb8id5H894rsTiYY3BVMNhJfZsbQpRiknbvnTUo69JtJro3JfdZ9F2Z9l+J7QcH43gIUZKvga0a+CrtWVT+n/nF038nyP6uwHsvwMOF0sBiYUu7oyh3ahG2WMWpRS/2yWnx6n0HCuxnCeEVsTWoYaN8S4ucWvCmo5dFy00LdmvHvGZNuXPrj+W/Z57Jq/afhNZyws4UqWPqVFdWzwlFuPynGzP0/hPsKc8VTxNeEIxlWjWnFrorW+rP2zC4LDYGkqOGoU6NNXtGEUkr6vRG9WRzvyL/ANsa/wBN5feVfnGB9ivBaNWvVxKjVnWrSqPw/ddrR+SPpZ9heDVsPGjWw0ZqNNUrvfLdO3zSPoyHO7s7+XSfG1z8OGnwfBUoOnDD01FpppLf93Zup4LD0o2hRgle+i5m9g5+VdJhjPUa+5ha2SNtti9zCzThGz8jMILyMHRpv7kXbyJKhTkrOEWvQ2XRGx1LI5f8rwfi/wDT0lmeZ+FavqaK/Z7hmJUFVwdGSg24pxWlz0bjMa8sv5c7r133I+c4h7PeAcSrVK9fA0pVpwcO8trFWtp0tyPZ4PwfB8C4fSwGAoqjh6McsYLkdeYuYtzys5auGrXjfLGfbjxik7WTPLrJ63Vj32lLc562DhUT5GZY32x8vib2y9TzMSs7cpXUIr5n02L4VK+aKbPD4nha1KhJZXdbWXM64Ys3J+fccx8qmMaSslokcdLESvuzl4k6kMdVjUs5KVnYUZ6olv21J9PdwdZydme5hpySTPncD7yPpcDTbitNCzLhY9zgvEJUK8dXY6vaHwWPaHszXpxwSxk3B2g5uPLy3PFjejUUltc+x4VVjjcC6crPSx17yzOfh5dmHZcP5f519sezXE+z3Fa0MdwzEYKEpvJ3lKUYtX5OW587JH7P/iQ4Fg+E9q6kqU61fE1ZOU5zxEqmRclbLaPpmZ+MyM78eZfTtozuWEtYAPcHnruqBEUyKAgAAAUQsOQAAD4ARoFIACAAF5gcgFgAAKAA3YAADYbACkAAAAAyFJ8AKCFQAFAEBQBAUgADcAUEuUAAABCkYAAAAABQAAAABBi4AEAAWAKBAUAQjKGBAGCiIoRUQCgACgAACMgAAoAAAAAAAAAAABYALEDAFBLlAAAAhqUgAAACFAEKAAABAABQAAEAIAKBsA5gAAxsS4AB7gAB6AeYAhSABYC4CwtoAAAAQAAABgAALgAS4AoBUi8ES1MkipGyMDUiMVC5shT2SNtPDVJRzqLyJqLlbRNn01LsTxHC1cHiamFlisJOpGNScL5YtvZvkmrNPzOmOFvpm5Se3hrg2OjmlLC1LQWZ6crXv6WPv+D+y3iWJp08bw+pB0sXR73CyTus8bNwbto91ryP2zsH2AqcQpLBYrh/eUlmhTxE4pSlRkrZZ9Gtn569b/rXZn2d4HgWHjRUV3cUlGl91JHWzDD2836mzP8Apj8N9n/spqyxFPjOHwrg8RC1bDWt4r2krPaz1/7P2Lsl7KeH8EiqrpQpyk5OVOKTjZu6+T1XS595hsJQwsMlGlGEb30XM37HLPfb9T6jePx57zva87B8CwGAk50MNThKUVFtR3Svb8WdyjGKSSsloishx7b7d5jJ6AWwIomA2kY5y8TrIMwc77EzMvE6zbJmSMLjm7jiMs19hcwzcyZi8StjZMyNblrcXstRxlnfzI5pPc05nq7kz66bI1xl0Z1sXMcjqp7fQqqWRfEdecyUjkVQyVW5m4rM+Ol2ZzYrA08TFprVmamZqZJLivlL7fm3ab2euVWWIw0W1vljp+/U+Gq8KxODrZKtKUWtz+g2lJWauePxjs5huJU28kVPrY6eUy9rMrH5Nw2l4j6rBU7Uk7ci4ns1UwFR5Y2ppfFs6cPSdOnZks43L1rqQ02Pc7M1/wCI6fJo8es8qudPZys/t6R1xnca4bL9vyH/ABX8PqvAU6tPhKxEN3iIRjmpers3b5H8ky0P7L/xXU6cezlGsp1adW+koVGvhbmfxrPc1t+8ML/ZPjfVyn92tkMmRnlr1IikCMKpSFAAFAgAAEKGFQXBQBAAKAACKEAAAAAXG4CwBAKAADHIAAyMpAF7AFAXKQoEAuUCXFgAAAAFAAAEAAAAAUCAoAAAAAQCkAApCkAFAAApAIGABAGCiIyRijIgoIUCgguAAAAAAAPiWwEAAAEAFBAAKQAGAAAuAAFwUANwAAKAIQoAhQAAAAAAAAAICgCEKwBCi2oAaE2AAELcgF2FyFAW0AAEsCgDEtxYjAXLuQBFBABSXAApALFAtrixkojh0SM4wuWELnRTouTSSubkZao0z1uE9n8bxXE0qNCk3Kos0U3bOubXWx7fZnsJiOPRms6oVMrcFUVlKXJej28mf0J7JvY3VrYalicdRnhlTmpOlLeEkvfg+T9NGmd8dfJ5ZenDPb+Mfuvg+wvsxlPGqUsLHEYPFxlSxVCaeVSXuyS5a7PldrY/pDsn7NMBwrAyw+IoU50ZxyqnKN7xfJ/T5H1XCuAYHhFKMMPQpwaVsyjY9LYxnv8Arxw+ouGnt8s2jA8Pw3D6EaOGpKEIpJJdErfkbymJwv8ANeiTn0yIQXIKQmZGLmUZ5kjGU2a3K7MHK+hU4zz+Zjn5GGxFK4TjapFzaamq5cxenGy5G+pjm3Ga9+WoTi8/QxbtK75CD2+ZjN638gcXNe3zJdzfkYJ3uzLan6l6nGM53dkYXv4VsjJxdrLTqRK8UuXM1KnGKaW3xZG2tX8jLLndo7Dud3Jmus2MMz2XxM1N23sjGVOz0WhGrb/IvWbG5TttoXvXvdnNd330GZc2y8Z47YV9Vc3xndHmqpfZG6nUaerM3BJbHRXw8MRBxnFO54WP4ROk3KCzR3PchWT5m3SS6oxLcfbcv8PzviE5U5OFmmd/ZOk54zN01Pd4rwCnjLzglGVuhq7PcOeEdRyVnsd5lPC2MZXtkfiX+LLjlCnwelw2VTE06stVljenPyfT1P5Ekf0L/ig7U4/Ecfnw6nPNgF4WmlJZl0fJn8+SRvdOTGfxE+N9y5fzWlkMmjFnkr2RGCkMqJlTIEZGQYQAEKAILABQBgAAAFij4gCgguBRciKA3AAEBSACohQGoFgAIVkAAXAFAAFAAEKABACgAAAAAAgKAsAAIUACXA5gAAigQBAACgACFADYAARlJzAgLzAGKMjFGSAIoAAAAAAAAAAAAACAAAAFgAAAAAAAAABSACgAAAAAAAhQABCgAAUggsUhQAAEYYAAgFwA5geQDmAAA2HwAAguAKS4AQZA2AoBYtiogLYuUvKMQZZRlJwYltcuUyUS8GKRthG7EIXZ14fDzqTjCEJSlLRRirtmpGbUo4epOLlGnOUY+80r29T7nsL2fq1sdhlWw2Ex2Dxc4wnSbUpW6q2sWv3c9P2d9i48VxcJ4LGTrV4NKVKmkqlJ/wBdOW6802vRn9Z+z/2ZcO7PYeGLr4TDvFzjduMLL5Nfjr5s9Ekwnlk8+WVzvji8zsN7IuFcKhSxOSbpe/TpTbeX0vqvRn6dQoU8PTVOlBQgtkkZpJKySSXIqR589mWd+3bXqxwn0oAuYdUuQjZi5XJ1FbsYOVw2YSl0ZOjJzNea5HIxch0ZOduZrcrskpXRrcnco25rbsXNTlqHPzKNjnYuY05iZ9PQo6HLVeZM+j9TRKV1vsWM1q+oRuUtbdGG7mqM9zK9ogZPXTqZ9DTnSuwp2V3z1CNz8TS+LMW88sq26ml1vPyuHVyKy3e78ijfmUdI7dTCU4p2b1fI0xq3jmbtE0Trxbdr663ZU47O8urq1uphKcFd3ucksQoq+ZJcr6WNX2tSf3pdNDUTjtlJJXskvMxUm7uyOTv5X93X+pj7RUbsjcrFjr1fPT5GSn3eybfocnetWzNp+upc7td3j6s6SOVdkak+dkdNLEJbs8lVbPe31N1Oefn82LhKw9iFSMtiuKcWlpc86jWSdlK5206uZanHLCz03jl36r+XPbl7F+2PG+0FbieDpUcVgUnJOm3m9Gup+A8c7IcY4FCVTH4KpQgpZc8tE30T5/A/0mcVOLjJJp9T8w9qnsdwPbPDzxNOjSniYxdo1E3p0VtV8LHfDdM/rP3/AC5cy1SeP3i/gqUDW1qfddufZ7jeyfEJUKkYO33I3zJ9HG7a+J8XOk4tpoxs1XG8r1a9uOc7GhoxNjjYwaOFjtKgAMqqBCpmQF9AAKQC4AAoUuQoQEARQIUBMC2AADmAABCkAFRCoBsLiwAEKwBAXcAAEABSFAEuAAKQoAAACFJYCghQIUEuBQCAUhQAIUgADmAKCFAgBQAIUAS5WQACNgCIoRdABSFAAAAAAAAAAAAAQBcDcAUnIAAOQAAC4ApLFAAAAQAAUXAAXAAAAAAAgAKAIAAAAAEBAD3AbFwIAwBQQoAgAAABBkAtcoBIqibIwLIMVFszjTZvpUJVJJRV29rcz6/hPsu7S8Zp06mB4bWxEKi+5F3j1vHf42OmOFvpzyzmPuvjY0vIvdH7fwL/AA5dpKtfDrG8KdXC1laq1PLUo/1Ra0a8tWuaPtMb/hGqVMClhOIpV4zUk5QSzx5p9H9Lm7r57rn+vjfUr+W3TJkP6i//AJVMXGeIw9SpGeFnS8EopZqc1zT8+mx8x2i/wwcc4bhqFbC03WlBWrRhpmtd5lfa6Q/T/iwm+fmX/wAPwTuyqmfoHE/Y52n4bHiEqmCf/oajjNbXja+ZdVa3z9T4lU2nsZuuz23Nky9MKdI+z7CdgqnbLFrDYPiVHD4tO/dVIPMl1t96PVq7XSxydiOztPj/ABmjhMR9ojSm7OVKKevx/Rn9n+zn2W8K4FhcJjatCNbEUop0pVYpypvnbTT4KPodZjjhj55OWedyy8MPbL2d+yrCcAwmCxfF6OHxfFMPBKGIypzj6TspNeTv6n6LaxSHmzzud7XfXrmE5Bi4ZLmG1uYyloRsxbHRGyNkkzBsyLKVzFsjZi3oFHI1yk2xKRrb6lgrZjKRi5GLZRk5EcmY3I2Bk5MZjXKTsYOehUbnU03EZ3v5WZzOpzKqtnvysVHSppaebKq14t/A5u8UpW82TvLx+IHR3l7JPcxlW36XsjTGea9jCdRRSt+2Bu722+y0MJVbPXd6s5JVrZY7pamh4m9R2klbQqPQqYpQtF632SOedaUmtH8dl+p57xfeXlH7zai78v3zNNTHd2lTi05c308v7lHpucY3cnmfnsap4yN2lO76Qi39djypYuOjupSb563+BhPGy2zWXloVHq/araqm7f1NfkZLFz+9OS/phG3zPE+3TT8Lv+PzCxUne8mviv1NRLHvxxmReGKbfP8AaMHjJyficPi9jxI4mN9ZX+v5HRDFU+qv0SO2NccsXrQxX9UqnWysjfTxLkr2seOsWnok2/Pl8DYsRfd36nWOVj3IYhPd3fkdeHryufP0sSrpRu/odlLE7K69I/qLiw+ipVl1OmLUkeJQraLZHfQxF+f0PNnr/h0xz57fM+0H2e4XtbwqtTo0KH2uzdN1G1DN1aWj+KZ/IPbj2P8AFuBYnETr1aWaDvObpqjSj5J6J/BH93xnmR81287HYftbwephpQpd7Z5ZTpqdvRSvFPzaZ1075/09nr/6c9mq439TV/y/zlxFDu5yjdSs7XWz9DRKNj9d9p3s5xnBcXOPdcQbg7KNWMJR87Si0v8A4o/KsThqmHqOnUg4SXJ7k3abhf7PRp3TOdjkaIZyiYNHmsemVAAZVQAZAFFwADAAAgUKENwAFigAGAA5EKBHuAUANgABQRgAOQAAhQBSAAUAAQoAiKAAAuAABAKCFAgKABAUAAAAAAlxccwAFykAoIUCFAAEexSAQC4AhkYoyQCxSFAAAAQpAKAAAAAEAAXAY5ACAoELYIALMAAUDUACFAEBSagPUpBqBQQoAAABe4FgKAABCggjAZCimLKQAALAQAcwAKABNikAgRWSwQMooiRupwNSIsIHp8H4PW4ri4UKbhC7V3OSivg3ZXNvAeEf5pjKdKU6cI5km5ptW+B/X3sc9jXBsLw3DcUxMcPipNJq0W4v4Sf4o9GOEk8svThs2Xvhj7fM+yX2DzxGEjLjUcLicBJKUIVcKlOz/r5/P423/oLgnZjh3AMLHDYSEu7h7qnLNl+L1PRoUKGDoxpUKUKVOCtGEIpJfBGM8TGO2pzz3XL6npdeiY/eX3W/wrkTPE8+pi3fc1vFvqcnd6udEajJapM8r7W77syjjH1A6cVwzB42nOFbD05qossrrdH4/wBtf8M/Z7jPD8UuCQp4HGVG3Tk1eME5qTX0kl5StyP16njE92jphVjPZm8c8sfTnlrxyfivsj9gmC7JY2eO4lQqSxlKTUZTaakuqs7Neq5n7dZRVkrJBBjPZc6uvXMf8oCC9jm2jMZStsWT0NUmS0HIxUrEZLkFcr7mLZGyN6AHLzMHK5JMxuVRu5rbMm9TCTKMbmLlYrdjWwLmMXMwcrMwk7AZuV1uapzMZTtzNFSpbmVGx1F13NbrWin0dmaJ1NLp7M1zqJX6MDtp1fE2+RVVtJL5HDSqNuUW+Rm63ghIDsjVtG9+hrq1bX10OaVX3Y31bOavir5352A3YjE5ISlzekTz6le0Mmazlo/JczTiMTmaX3Yq54eK4i3OclLnZGolexW4lTg5RhZ5VZM4J8Rina6fXp8Tw6uMktL66v4nK8U1GxUe/U4oqd8rvf4XNa4q5b2cvoj5+piW7s1PEvqywfSS4pdWzJeSZrfE5cpa+p88sRru/mZrEyvpY0j6GPEqr3f1OqlxCpZavXokfMwxcvL5G+ni7PV3N41mx9VDHytrJ/F2NkcZma1T/I+ap453vt6nVSxUprWTaO0rncX0lHEueib9T0sPXjC13qfM4fEStpZedz0cPXjG1223zNdc7i+moYlabfHU9CjiVp40fPYaurJ2R6OHrSeySXmS/bFxfQUMTe3iOuMlJHiUakl0Z6OHrdWjz7MPzGsMuPlfaJ7OuF9seH1O/wAFSq11F5W4Jy+DurH8ee0bsLiezVSth6HZythqSnrialVVG+eltF9T++E1JdT899qfYSv2h4XUqYHEVqVWMX4KUY3l80dvj7ZlP083PZhcL+pg/gGrSlB2lFp+asaGj7Ptp2V4lwjiFVYrPUak1eTvL422Pkpwa5HPbquF5Xr17JlOxzNAzkrGNtTz2O0qEKQyqghkiAAAIXkABCgBQAbgACgCAAACgALgALAAAAAAYADkBYAAUCFBAKQDzAF1IABQAAIUAAAIUhQFgAAAAEYAABAAUAAAAAJYMXAnMAARGSMUUCoBFApGBYCFAAAAAAAILFAEYAAAAANgABSAAAUAAABCk0AMAWAFIUAAVAQpABQOYAEuUgAhQBNgGOYEBSNAQoHMAARhBgBgQqJYyiijOEbs78FhJ4mtGnTi5N7pJt/Q5aUT9H9kHZutxjtDQlDDYaulJWVSq018E0zvqw8rxx25+GNyftnsD9mWBxNCHEKuHn3dN3tVoZW5er1P6Ppwhh6cYQioxirJI4eAcPXD+GUKTpqElBXS5G3GYjInFE37PPL69Rn4+vxx7fdY4nFW0TPPqYlX3NOIxDs9Tza+O10Zweh6MsRd7mPfnjvGyfM2U8WRXqd70IqxxRrKSM1Ngd0K3melw9ynK7eh4+Gg6kkrP1R9Dgqfd01z8yyo6uRGxcxlKxBb2MJSMZTuYuTHQk7GLkRvQxcrEFzIjaMWyZl1ArZi9SN6mLdluVUbMG7Gcnc1SZRGzFu5HKxhJ6gVtN6mEpcg38iSdyyIw6mqcrGyTsapPQDVUloc9SV1f5m2ozlqTs/JgYVJ6tdTXCeek09yVW0r846mqU7O/UCqq41Yy/mj9UbFUvTkv5WmjjnJty3vCV/qZUZud487NAdTqWWZ/dTOKUs0rP1ZulJ5GmaLWpzl10QHl4qtJQlfds8LETaW57uJp6Wa0X1Pn8VFqVjciOOpPVmtyFR66mvNqa4ive5MjkZ0oOo9j0MPhL8iK89Yeb5FeGmj3I4JJbGX2NfyljNfP2lDczjM9TEYFSjojx8RTeHl5G+MumFRaeR10qzdlc8mFbXQ66E7l8l49mhVbdrtroevhKl2rJHg4a7t0Pbwadloa8mfF7eHqW3d30R30q1mr3vyR5uFpupZKJ6NKEKVs89ekTUyYuL0KdVprMkm9lzO2lWytcjz6coW5ryOmjlvpBl7HO4vaw9a6SOlpTjZpNM8qlNKzSkvid9Krdannzx/MaxvPqvyT219gcVxDhtTF8G4fw917eKtV0lFeXI/jvtHwjH4DG1I4xRlOLyuUFp+CP8ASHE4eni6EqVRKUZKzufzB7dfZ7VwteVbC8M4nxDNtJ4iMadP0Vlf5nr05zbh4Ze489/2c+z1X8vziamj1eIcLxWCnJV8NUpJO2q0Xx2POnE82eFl+3uwyl9NLRLmTVjFnCukCkG5lWVwS4AalQADYABQAAUAAQpNxcALgeQFIABQAAAKBAUgAC4AAFAEKSwC4AAAAAigAAABAUgFAAAAACC4AAcwBQAAAAAAgC7DKRgTYDYARFIigUpCgUAgAAAAAAIUjAAEAoA3ADYAAAUCAACgjKAIAAA1KABAAAKgAAAhQAAAQAC4ABggBgMAQpAAAIBRYIBEBQIIZxMVubIK7NRK6KMdUrfkf1p/hn7PVlh44t8L4TQoWv3tJzqVZvzk24r4H8o4SN61OLUpJtaR3Z/dX+H/AAGIwvY7Dzr4bGYbNHwU8RUzadUrKx6cb44WvNsnlnji/T6ryU9NDw8VVcm22erjp+BroeFiZtXPJXqefjazs1c8nE4mNOLlJ6HZjaj1TZ8vxfFSc8ieiJWomL45NSapuyORdpcTSlq7nn1pN36nDWlvqY8muPuuEdoaOLtCU4qfS+59DSnmV1c/HI4iph6satNuMk9Gj9H7H8efE4xp1qclJaZrN3LKzZx9rwqhKTTcWke4lZWOfBUe7pJ2Ok0yjdkapamUnpqa2yA2YvUEfqFYyfkYv0DfmYNlRlp0IzG7fJkc7aN2CjbMc3W4z9TFyT5lCTtqa5SMmzVICSka5S0ZXLfc0ybXMoyzBz0NDnqTvPUqNrl1Nc5GqVZGqVbzAVZ2OOrUs2ZVK1uehy1aikQZOd2aJ6RcVvuixd3b4FcbqPW9gNcleqnymtGbMLRblK3mixpOWWNvdlodWGpOKk7bO4GmdO0Vfd6ElQbeVclc9P7H3lmlezuZwwMnKTtd2uVHz2JwrkpyUfDFHznEMHKKbs9D9Dq8NvTypb7nkcS4TmUlFe6reprFK/NK6s3dHOneVj1uK4J0ajdtHqeNGSjWs+R0qPYwdFNLQ9WhSSSPOwU1Zanp06iS1ZzadCjZEkjHv482eRxvtXwrgVF1cfjaFBcs80m/RFhXo1ZZb7Hi8VcZQd2rn5/xn234WcpUuDYHFY6Wymo5YfM+L492+7aVcPLFywsMHh1portX6nXykjn4v1ihXTk43V0z2MFTc7aH537MvtvFaCxWMxNSvOpZvNFK3kj9d4dglBLTU59b434HByklyPbwmFUbaORhhaFraHp0aWi0sTpxso0nor2XRHTF5NIU7vmxTo3W0kutzdTpRXl66I1KzYlNVpPwJLrZfmdMIShZTbb8nc0uo9u8btuo7GdOTWqS+Gr+huVix108yX316M7KFe1k9PVnmqWd62kzdTva8YKPnudPbjlHu0auZbnHx7hT4rw+rRhPu6ri8s8qdn8TDCV7NJyPUpyUkcLLhl5RZJnPGv449sPst45gJ1cfxDjtGpRV3GFWtCPyj4fomfhFWnaTWjt0P9Afaj2C4X2k4dUxWKwvfTpxv4adNv5yhJn8X9ueGYalxGeH4fhKWHpUG4t1K1OMn8PD+B7bJuw/Unty1ZXDL9OvhpKxg0dFSGVmlo8OWL3SsLEKyHOxtSmOxTIqGrFriwUG4AAcikAAAAAgAAAAoQAhQGAAsUARgANwEUAAABNygCCw2CAFIUCFDAAAlwAAAoIUAQpAABAKAAKS41AFIUAQFAAg1AEAe4AiMjFFAqAAFAAAAAAABLjUAAPgAAAAAcgABSFAEKLAQFJYBYDUAEUgApCgCFAAAACbApAKCFAAgAMAAAABAgABCgACFQQDYIwKtzbT3NK3N0HqjeKV73ZjExwnGMPWnjp4GKlrXpq8ory6PzP759lc8PW7LYWrhsXiMXCcb99XqOc5ebbbP8++EzqU8dQlSpd7UU1lhZO79Gmf3Z7EuO4rivZ2nDGfZI1qUVF06E82Tyk7vXyPRZbqrzZWTbjf5fdcSueHime7xKLy3seDid7nlr1R5GNTcWz5PiUH30rn2OJg2fPcVwUnLOlpzMVqPma0XqcNVanr4nDtcjhnh3OVklcxW418L4XLiOKjTUaklfXKl+L0P2Hst2dw3D6MMtFKVuclN/Ox8r2O4U4WlbM3ro21+h+k4Kn3cFc1IxlXYtEkjGbsRyMXJPmVkbMH6hsxbClzCW4b6owdrboA2/M1ycuVyt9GvkYP1uUHJre5hmb6keXfmYtxKM7+pHJ/tGGaxhKr/Un6AZynbqapVF5/EwnVTRpnUtpqVG2UjROWvMxdRPr8Ua51EugCUuuv0NcqtuphOrv4jmq1YraS+YG6dVdTlq4mzNNbEeZxVq9wOmpidbXNMauZnHKrrubMO88tAPRoq6uzqjQz8t7r8zDB0XJJnsYbCZo7a7gc1HB5mnbZ6nbTwijKSs7PU7aGEWjtozsjhl02COPD4TKtjrp4RKT0OunSSsrG1QSCvOlhfwOapwyM09NGe5kT5DIuhZU4/P8Aj3Y77ZCTpR1sfkvaDhmJ4JirV6coxbtdn9NOnF8keN2g7IcI7S4WWH4hhlJSTWeDyyj5pm5nPyz48fz/AMP4hBx1krI83tF7T+A9moONfFKtXtpSpeKX9viex2y/wz9scTVqLs/2rw/2J3tRqxlTqW6ZldN/I/Fe0X+Hf2j8GrV5VeA4jEUacZVO+pTjUTS9G9X03M9aYdpPbpxzieejwqEOHUXpn96o167I+HocVxNfiMeIcQnLHSUrz7958y57nNieFY7B1u4xODr0aqdsk6bTv6G14eWHoWqLLLmnyLj9lfu/BuA4N4eniKVOGWcVKLS5M5e2tGhQ4BiqagpTqR7uEEruUnol82ep2adZdnOFUKdKpWxEsNTXdwi5Sbyo+n4F7OsRisfR4nx1LNReehg001CXKU3za5LkejK/TlJ9uL2c9lanCOD0KdaNp5VfTc/RcHg3ppY6sJwjIklCy9D18NgbLY89dXLh8K0k3od9Kio6pNnTTw+VbI3KEY+fwA0Rg+kV9WZOm1q4X85aI2eJLTwr1sYNPmlLzuyxGtye3hf9Kvb6mM3Vik5OMI/D87mVSpk07xR+Ov0OaU5yf3vVK34m4zY3KvdaVJy9XZGaxMr2eWXndHJaL96pO/R1DbGVKK5SXVps7Y1yyj0cPWT5Sj8HY9TC4laLNc+ej3bafeSi+Wjsd+HrWtacZepcsZlHK/VfQJqpBp6pn4b7bewHaLiUJ1uC4qmqct6c7fLSD/FH7ThK2ZGnj/CafGOGVsLO1pxa2Tv80znpz/Sz5+E3YfqY+U9x/nV2h7McV4DXqQ4hg50srs5K0ofNaHgTjqftvtX9m+H4Lia9SjwXi1KSf+tQjCdCWu+lrfJH4vXpunNxaaa5NanT5Gvxv16b+Ns88f7uVmLM5IxZ469cLBC5EZVkCAgoIAKBcXClwCAUhUQCgXAFCIUABcAAAAAAApCgAABAUACAoAAAQbFAAAASxQAAILgALgACAAUXIBQAA0FwUAAQCkYDAgAAiKRFAu4IUCkAAoIAKAQCkKAIAAAKQAGUgAoAEKAAAIAFgAAFgBQQACkKAAAAhSAAUgAXDAAEKAAZAAYYYEYDAAAAUgAQNkHqa76maeprErqpSs09dHyZ/X/+GjtTg8RwylwzDuKnCN5QhTn4X/VJ7s/jynI/ZfYN21h2d4pSw0q1Xxy1hmUKSXWT3k/I9Wn77j/LyfIn1Mp+H9s42m50nY+bxUdXofR8PxUOIYGnWi041Ip3R4vEqEqVV3PNz8PRL37n5ePWjc5qlCNWLjLmdc1dmu2uxmxt87j+EyhdxV0cGD4bKeIXgTs+ex9tClGatJJo24fhNDvVNQXyMXFrrq4Fg8lKP5KyPoIpRjY04SkoQVlbyNzYQb03MM3IrbMW7AHYxvqRyMXICtmuTXUzzLyNcreRRg7dPmYuy5fQspJGqdSPVv0KE2l5GtyfUwnV6JmmVV82wNk5XerZrdS2lma3UvfU0ymr82VG2dbzS9Wc866Td2jCpUSWsrHNUrRKNs8R0NE6/maauIjbnc4MRi1G72+IHZUxVrrQ46uLV7XPKxPEtbZtfI5ftVWb0i/iTo9Sri/M0SxF+ZwSdV6swlUnB3ZFd/e3PS4ZTc5HgUa6nJK59XwKlmjF2CPe4fhb20PbwuEsloa+HYW0VoetCCigNcKVlsZpWMm7GEppIozTMsy6nHKs09zXPEpbsDvdRcmYuslu9Ty6mPjC+pzVeKwSvnReI9t4ldSfaY9T4viPbbhXDk3ieI4alrzmrnzmN9tHZrCNr7bOtb/7VNyNTHp1+sLEx6ozjXi+Z+Kf/wAfuzsX/p8Sa6rDSOrC+3zsnVko1cVi8PfnWw8or5mv07/DPlH6jxPs/wAD41GUeIcMweJzRcXKpSi5We9nuvgfnON/wz+zrF8QhjafDatLJLN3CrSdKT809fqfRcG7dcG47DNw3imGxXlTqJv5bntU+Jp7S+omNOvMh2Pp8NpqlgsNh6NJKyVKCjoZ0uAzi9Yns0+Ip7u50RxEJrzF6nY8qnwtR3Nv2RQWh3TaezNMpE411yTpNXNM3bk/mdNSxz1FHyv6kHNUqJbJP1ZzVFKWueMfJG+o7c7eiuc1So/57LziBLSj7s16/tGirO/vVIy8hOrJu2eHxNTrJO3eTd+miRqJWvwp+7JL/YbITg3pKbfR6GE61KG8nJ76Ruae+p3unJeqOuLFj0IVJQfhv8JNnVCvKNrxv8Dyo10vdmvQ308Wo6SirP4HfFxzj38DjUmknY9/D1VVgj42hiKbkrXi/PU+g4birpJs57tfZ2MYZcr869svs+p8bwdTF4biOKwWIytpU8Q4Rb9Nj+Me03Csdw7iNWjjJVas4yazzV3Lzuf6M8a4Zh+McNq4bEwjOEov3oppfA/jj2u9gsBwzH4mfDOLYJ31dJSdJ/8AtejOmr/d1+N9xif7W3+1fiE4mt6HRWhkk4u107aGiS1PFlH0IxAYMNAAZkABYAWwAVCoACDQpAALYAAQoAAAUbkuUABcACkKAAAEKQACkKBAUAAAAAAAAACAAQFIAAAFCAAIAoEBQABABSFIAYIAIi8zFFQFLuQoAAAAUAQAAUgAAC4QAAAAAABNxcCgACgAAAAICgCCwKBL+RSAAUgAXA5AAAQAAALyFyXACwILgCkuHoA3AKBPIWKwEQblAEKmRkRYNsW0z1uBcVqcI4jRxlNQcqUlJZ1mS87czx4s305WOuGVl+mMsZZyv7l9intBXFODUVxXG1JVqjUabq2i59MsVyP1XiWEWJo5oq7SP4M9lXbv/wCl+L051owqO6UKlWWlJeutlbof2h2C7e4HtdgI1KCmkllVSccsaj55b6tHbdh5T9TD/l5dWXhf08v+GrEUJU5O5o2PqOJ8NVeLnBa9D5vEYeVKTTTPPzvp65fwkZbapHrcOSdmtTxItRaurn0HCoSlFSlouRixXqRWhJWXMtzCTMqkpdDW35mUnYxbIqNGLa62DfUxdulyjFzXqa5SvukZSd900a5Ppcowk/U1Sb5WRnJ+tjXJxXNga5K+8n8EapZY/dv6synNpaJ26nLWq8m2BlUqu2ll6HLVqdWYVa8V1OSpXu9So2TrpPqaatfTVpI56layvfToeXise5S7unq2B14vHqLtHc4JUa+Kd3dI7MHgb+Orqz0oUowWyA8SlwjLrJX9TdLBqC91HXxHi+A4VRlXxuKoYanFXcqs1FfU/Lu1X+IHszwqU6HDu84pWV1/CWWF/wDc/wBAPv6lNRTPn+N8cwHC4OWKxdGiv65pH5Dh/ad2v9ofFXwrh+JocIU4uUYwXikl/V1sZ1fZViqkpV+K47EYuo9W5SZZLTvH6FwDtfwrjXE/suBxtKvU5xiz9o7M4GU6cG1ofzL7H+x1Ve0zu8NTl9mo0XKo7Xtrpqf2Fwnh8cHh4q2tjNg7KFNU4JGxsjZqnUsgE6ljlrYhQTdzDE4lLRHyfaztlw7s5hu9x2IUZSXgpRd5z9EUe/iOIqF9T5nj3brhfBYN4zGU4S5U4vNN/BH4z2p9r2P4hKdLC1PsWHemWm7za85fofneL7QzqTcszlJ7yk7tmuI/Y+O+2jEVHKHDMLGEeVWu7v8A9p8JxTtxxfijf2rileS/ljLLFfBHwlbi9Wd7tnFV4hUd/E0bx5EvX2H+ZUHJyqTu+repnHjmAou8lGVj4GpjZvmznnjJdT0Y7/H1HHLV5e6/TF24wVBWjRg7eRH7QMDLSeFpyXmkfls8VLqaniX1Ok+bkx/pcX6tDjvAcZVVWnTeDxC1jWw8skk/VH23Zb2t43g1anhON4p47AyajDG2/iUv965rzP50hipxd1JnrYHi1RLJKTa5pmv1Mdk+59p+nlr9X6f2tgeN08XShVpVo1ITWaMou6a6nrYbiLa94/mn2T9u5YWt/keKqt0pXlhpN+6+cPzR+0YTiqaTzxa/3HCzl46T7ffUsaprdGyVfMtWj5TD8TTt40z0KWPzL3h49Ttj1Z1V1uaJzjrdNHJLFX3Zpda73v8AAxcG5m6qlWHxOWpUbvZRfm+RqnVk171l5HPUrS2c383+hz431nOWlsyT8rGpymrWu7cm/wBTVncvvRT6XuYZLv8A1NfKCA2Snrqmr9LMwlVitXNfGOxrqTqUnZ1YLyat+Ri6l4+Oco+cXdfgdcWa3Xp1I3vRn6GufeU34NY9L3XyZzyjO7lTq05+TRh9oqQVpwvH0ujti5ZO/D4xJ2kpU357Hu8OxuVr8T5mlWhPWnVi+sZP9s78HXySV04+mx1n3Hnr7/CV1Vp2PyL21dhpcRwVbGYSOGnUtd08RRU4y+Olj9K4Tik1FNl7VcDo8a4XVhOmpSyO121+B59eX6W3+1NmPlh2e4/zt7RcNxeCx9VYjALCWdrQXg+D2PFkj9N9qnZatwniVbucDjKVNSeZqXe038Vt8Ufmk1qZ36/HJ6tOfljK1MhkzE81d1AQMquwBHoQWwJctwoCF5AGSxQAVwwAA5EAFIEUByAAFA1IBQAABQBACgSwKAIUAABcAAABCkKBAUAQhWAICkAqFwABWRAAUhQAAAMgsAIBYAYoyREUIFAChQABCgCDcAAQoAAhbAABYAAAJsCkAFIALuUxKBSbgaACk9AAsAQCgACkAAMBkArAuQCggABhgCAAAAAgAAoCkABAIItiFIBUZxdjAq6m5UdVKo00z9V9nPtg4t2exlGnVn36TUYyqTaUF6Lc/I4SsdNKra1nqd9Wy4uO3XM59v8ARLsV2/4d2mwdGH2mj9qcLunmWblq1y32PocZw+lio3ilc/gDsH7QMZ2Oxjq013lKWsoqylLTRZt4p87H9J+z/wDxGcMx1HCYTisnLiGLq5FTp2UKS9W9Fy6t30N5apf3a/8Aw4zZlh+3P1/L9MxHDJ0aqTjzPcwlJ0qUUzqlCOIpRnl3VzHLY8uX29WKMwbM3oa5PyMVuMWyNhsxuZUMJNfzW9CvozBrokvgUa23fR/Uwlfqja0tvEa5Jcr/ADKNMornb5GmeVbJm+cktNDRKz6Ac9WTfI4qz8vkjvnBP/o5a1KL8/oVHm1XqcVWdrno16a8l6HmYmLV9wPO4hjFSpt3OLhMlWrOpP4HNx2GJcJdzRnOXRcz8U7Y9ue2mD4q+DOlLg1Oa8M6es6keqn+hFfufab2i9nOx1JvinEaVOqldUKfiqS/4r8z8u4n7eOIdpftVPgFbh3AsHh45p4ziNW9SSe2Smk235JPzaPzntv2TqYPgvDuMwVWr3snTxVacnJub1Td+uvyPjqvCqySlTtJepeI3cc7Q8U47jKlbiPEsRjpZmlOrJ6r05ehwYe/fwt/MjohwnEzfuxj5uR6nCeCSeLpwpQqY3FSf8OjQg5NvyS1YHr8Grf5H2n4TjqXhdPEwuuqbs0f0j2hhnksNhabq16rywhFas/Luy3sF7XcfxuFxnFKNPguFp1I1MuJd687a6U1qv8AlY/qDsl2HocIX2iu5YjEyWtWpv8ADovI1LxLHD7MewMOy+AlXxEU8biHnqS6eR99srBLKrLY1VKijzMKs6iXM48TiUk1exMRiErnxPtE7bUOx3Z+vxKradZvusPSf36j2XorNvyQHne0f2mYTsdh3RpuFfiVWN6dFvSC/ml5eXM/m7jvafH8bxtTFYrEVK9eo7uTf0XReR5vF+0OL45xKtisVXlWr15uU5y5s+w7Idl8PUpRxeMalf3Ys1B8dT4bjsY7xpzt6G+fZ+rRjmqqx+mcRxPDuG0WoqnF7I+A4/2hhLMoPco+cxtONF2PIr1Ur6mzG8RdSTdzyatfM7iDdOv5mmdfzNEqvmapTuXqN0qzZgqrNV/Mlx0dUKlzqo1bNannQkbYVLPc3jlxmzr3uHY+phcXSr0pOM6clKLXVH9G9l+N/bcFRqd570U+Z/MOFqeNH7V2B4g1w6hFyekUjr5dnWOcfsFDGdG2vK7PSw+MaWqufIYWvKUU03bzZ6VDENNbPzUjpixX1CxakuhrljFF+9c8uGI0WrJKvv8Arqa4xHqPGwas5O/TkaZNTvLR+VjynioxlbNLX+pmaxisvzlp+LOGUdsa9Fy8NlRbX+00SrRu42S6LMk180czxVNazpzt1imy99RqRi1VnFebaT+JnjToVSrGN4qpbqrSRzzxNS+koQ63hZP4mmbjDVKz/mXh/JI11MTV3alKNvvR/B6/U1Ga3VKlS/8AEhJf1Rea4jiJx0UnLy3t6p6nNHF04vK33Lf3ZLT4r9DYrVUk6OeL2lSlmXyOkYreqqq+8mnylFfkdGHxNWi1mkqkL+9E81qpSvKm80VvGf7/ABN9HERm1KzhLnfZ+vU74uGT7LhGMaytSTXU+ww81icNa+6PzfhmKUaiVnB81yZ91wWvmgtTl8jH66a798fzx7f+w9SVetxDgvFatLExvKrQjPKn5tXSXyP5dxUaiqzVV3qX1d7n91+3DsfheL8KeP8A8rhia1KP+pSruhWXpJJr4Ox/GHaXB4OGLq93i8Uq0XadPGU/Gv8AlFtS9dC7J565nF0ZeOVwr5toxNklYwZ4a90QAGVUEKZABAALAALCwsUKlhYvIgE3BQBACgTkUhQG4G4AIoAC4AuBSFuAICgCFBAAFwAYYAApAAKABGAAAHMANgBoAAAAAIAUACAtyAQAARFIigVFIigLgAAAAIAGAICgACgCAAAUAQAAQFYAAAAAwAAAD1AAAWA3YACwAEuUgAFABkBQMWCgCAAID0KAIW4AEYKAIDKwAgLZAohUQqKirc3U2akrm2CNxK6qUj9t/wANnZaHGe1VPHVqanHDtSX8Nys/NtWj+PofiuDouvWjTXNpN3SsvVn9lf4b+D4PDcGzYempKCV5O8kpPo3a/qlbzZ6cPrG5PJuvbMJ+X7dlUY2XJGqasb2aqiPHHsrnka5GyRrZmrGv4kdlsvmZSWhrkRWLl529ESXqytWMJN7lGMmYTd939DLLfXT1MXHzA1O3myShfy9WbXlfVkyp8rAczop+hhLDQtrH6HXlXkRxKjglhI8kap4CL+6vkem4mLh5AePPh0P5EcHFOxfBu0WF+zcW4fQxNNaxzx8UH1i90/Q+m7q5VQ8iD87xHsZ4XX4fX4dDG1ZYCvHLPD4iKqK3lJWaa5M+GX+EfDxqt0+2denQbuqbwSnKK6Zs6v8AI/oKOHdjNYVy0uOq/FuF/wCGXsRw2SqcSxvF+LzW8JVY0acvhBZv/kfoPZ/sjwngNP7N2f4NhOG02rOVCnacl/VN+J/Fn1kMBTveSuddKlGnpFJIDm4dwinhFnks1R82ekkkYKQnUsgiVJ5UcVeq9TZVqbs4K9Ru92Uc2KrtX1P5k/xD9qKmO7SQ4XTqPuuH01Frk6k0pSfyyr5n9H4yrlTZ/G/tHxE8b2t4zWm3d42qteim0vokIr5mhXcKil0Z9Thu2lbC4VUoyd10Z8Y24s1TqvqVH0PEu1NfFNtzfzPBxPEKlVtt3OScm3ua5NlFqVXLdmiU9Cyua5E6JKRi2SRALmMoRbdkYHRSeSjUnzSshCtNSdnlXLmYwbTMTKKbehB6GEk3JM/Xex0+5wtKLclovM/KeD4SeIxVOkle7u/Q/W+B0u4hGNraHow9OeT77A11KK1s/RHq0cRbRy15ZlY+WwtSUUvLyPTo4uUVqm15aHbFzr6KniVe19Tc6t42u7Hi0sRGfp+J0xr2Wj08zp1ix0Vas47y+j/IwhWbWk4tetznq1cyvqvNHM5zi8yakuq3MZRrF68ayTupS+E/1sZKcLtxld84yh+a0PMjWktVL5rT6aGTrzdm45kua8X90cuNx2/aIqVlPLLo3Yd/kbc0lfnHR/Nb/E5FiVUhZyUo84z8S+uplHNFfwG0v5b5ov4chCup1VKHgcatNva35bEhCnOV6aUZc4vS/wAGcy1vJRyy55HYKvJtxfj80ssl+p0jFenTxVRWg28y+7PX5P8AQjlB1Lxjkn05M4o16c0lKbv0kbb5o2z94vPdHXGuWUezgaz00zJfM+y7P4y0lHY/PcJiJU5pSzSXKR9bwevacZJ6HTKdjl6fY8dwv+YcJq0ozyuUGtk0/VPRn8R+2DssuG8VrTlCdKom3ZQeRryT8UfTVeZ/cVLJi8HKE4qUZRs11P5g9t3ZavSx1V8K4rnTbbwGIq5l/wAYy1T/ANpx+P8A05YUzvNmOb+Z5I1s7MfSnRxNSnUpunOLtKLvo/icjR4spyvoysQUjMVVAQ2IoCAgoFigAQoUIUgBoFJuBABuBQCAUcwABSACi4AC4uABQCAAwUCAAAAAABQAIAKQABYAAEAAAGgQAAACgAQMBgQCwAiKRFQFKQoAAACAAUgDAbgWACwQsAAAAoAAAE3AMAAACgQoAEDQAAAWAABABcBgCAMANgAAIUBuBuAAGxAKUgCAKRgCmJluAABQAAEKgUsRlFG2mjXDU300dMYzXo8GwksZxChRi4Jymlee2/1P759kXAf8i7KYak8U8RJxTbVNQgvKKS+r1P4w9lHBMRxbtZhIYfDzrTi8yS0jHzk+SP744Bh3hOE4ajJpyjBJtbNnfb+3VP7vNj+7d/iPQZrqGw11XoeOPXXNPexqlvobJ3Zrd1oKsYXWxH9Q3008yN+ZFYSaXmzCV35Ge+kdF1I0ltq+oGtRtuYyyp3k7+upnJXXikkYxUb3S+IGFnLk0iuyWhXJXslr5EUepUYWb/Vlt5t/AydlrzGyAlg0W6F0+fwAsYo2KKNalYzzIitkUjYrI0RkZqYHRF3Rk2jTGehc9wNjnZeZpqVBKVkaJTAlSpocdWW9+RsqTfU4sRUsmkVHBjqme9r2P5M9pvD5YHtpxehNWz13Wg+sZ+K/1a+B/V9bxXvstz8Z9tvY6pxShDjeCpueKwsHCrCO9Sle/wA0238WIP5/r0nG5xTVmerUtUjdHm4pOCZRwVsQoOy3Od4io3uvkY1L53cwIcdNOupaT0fUtSnbY5TvhedCLfQQcklYwN9SBqcbFGO7OqnHNhqkVvoznUTfReV2LilaoUJye1jpp4dRNiaex7PAuDzxtaNWpH+Enov5jUkS17XZDhHdw+0VI2lPbyR95g6ShbX4nncOwapxjHY9ehTcGsuq3aOsYr08O7WSlZnZCpKOt2vTZnlqsotJq1jqp1VdZW/RnSVnj06VdN66PqjpVdo8qjUjN2aaaOtSTW7ublYsdTrKWl7S6PZmHerNqmn6nNKo1pJXXUnfdVmSJVjrVRaq6T9Surdpqzfm7P5nJGomrK75pc0bKdaSva0lzTWpixqOmFfVKVpvo9JL4myWJikk2rdGrM5O+jNWsotcmroz76nOOWcUn80RXSqs56xqXa2u9fmJVszUasXGXJnlyvTk3TnePNbm+GJc45XqunNehuMV3yeZeF57cuZso4hNaptc+qPMdaUdU7x6rdG+ni1NrO7S/nX5nTFyye7h6qsr+KPX9T6PhFe1kpfM+KoVZU5J3t+B9Dwqv4ouLdjtHKv1DglfPDLc/MPb52f4XxLA2xNKlHESi+7lUVlJ+Uup992dr+OKvuYe0fhmG4j2frLERulF6ZVK/wAHucMf27v8ps+9ff4f59ce4dX4djZ0qyqWTsnPV2PKkj7T2h8J+xcSnOlOEqLk7d3NtL/i9YvyPjJHD5GHjnY9unPywlYMBkPPXY5lbIUyqFAAAWBBQiAAwAAAAEAAAABVAAApCgQoAAAAAGAKAQAAAAAApAUCApAAAAAAAAAGgAAAAAUhQICk2AgF9QBEUiKgKUlggKAABAykEKAUAAAIUAQIFSAmoAYAeoAADkALcgFgBSWDAABgAABSW1KQAyFI/IAGCACkKA1IUbgGS4DCBSIAUtzGxQDAABFRCoCghSiAAAVEMkjSVnA6KaNMEdNGLlJJK7OuEc8n7j7AeA8Q4tj6DxFdYLhUZ5skPDLFSvs3vJH9k4amqNGEIqyikkfz3/hs7JYfCUVxCvJYvFSgvEm2qC/l/p9Hr5H9EI38rL1j/Dh8WduWY9zTV1NrZqnseV6q55mqTNtRpGicrIVqMZO2stOiMbZtXovMKDbzSZJvpexFHK+kVoTluR231b5Ij6y18gMd31JJq1ndvyE6nJaGF+STv1YCLtsjK62vqY6rfV+RHe+ur6LZFRknHW2vmRy3XP8AAl+W/psa5y0tdsgzzLYqkuRqv52RHO2yKNylfmZ5kuZy975/IyVQDpzoqkjmUjONTqFdUZGTloc8ZmTmROspyOepOxnOWm5zVJWKE3prucGJlaLb9DqlO+5w15XYHLVdo5b+b/Q8fiFCNSlLMrq2qPXqp2f71OGvCKvKSvbl+YH4N7Q/ZZUjVqcT4HSV5NurhVpd9Y/ofkOMoTjUlRq05U6kXaUZKzTP7GxGCztyna9tltE+F7Uez7hHaCMu9wyVfVqrDSS+IH8wy4c5y6E/ytp+8fo/HvZZxPh9STwNVYmmm7Rn4Zf3PkcZwfieAk44rBV6dubi2vmi/Q8iPD4xd27mVSKirR0SOhp82a5wuVHHKJhKmdjpXI6XUiuSNJuxshSa5HfgOG1sbPJRpt66t7I+l4X2XjCUZ1V3kt/JCI8bg/AamLnGpVi4076Lqfd8M4dGjFJRSttobsHw1Qgmo6X+R6lLDZLaep0kZrKjRtFJ6Lr0O6MLOyVmtfUlCNvBYzpvI8r2W36HSIydsuq0fIRSjrF5o9Ohi5brf8yNWaadkzUZdUKkZ21d1z5o6aeIto+XNHmqdnd3Xmjop1VJLVG5Wa651W/EvjbmYqWfVfTkak2tL7mtTkpNrdboI6VO1lLbkzY6ji82rXVcjldWLTvz3T0FOo4aXt+DM1p0Sr7Nq6f3ohVMyzRlf8jQ56Zsqae6KrOKcG/VboDZJ3eZPLLm1+aMoVGmpKyl1WzNKk29Wk+vUNKT8Gj5o1GbHW6yl/EgmmveRYTjJ3Tyv6HL3jduUls/1NtKSlys+ceT9Dpi516dCpybcX8z3eF1JQlHaS6L8j5unKKsk9vp6foexw2q4tNO63O+Ljk/Suz1dKcGfRdo8PhsZwOvDFwz0XB3SVz5Ls7iIzcb7n3EsssBLO/Dld2ebf8AWUpj942P4W9rfDuG0eJ1Z4PFYiMszWSqnKMvR/kz8wktz919vHBXHiFfGcOxlLHYVu86cWpSpv1tt6n4ZNavQfLn7uu3xMu4NTI0ZNamPM8VetCoBGWgAMgAhSABcXsAAuAoGNwwiEKAAG4CqOZABkQbD0ApAHsAAsABQAKCXFwAG4AcgQoADmABQQA0ALAAAAAAAoAEBQQQoBRAUgEYAAiMuZiigUpCgCFAAgAFIAAKAAIVsgADUjAApAAAAvMAAAtgAAbAAAXAAXGgAAAAQrIAIUgFBABQAEQFIFAAEUBACgWKBALagoAAAUhSgZpGKM4o1Ga2U1c9zsvQVbi+Gj3dSo86tCFlmd/5npH1s/Q8enByklFNt7JH7b7DOG4XC8aw6rYbEVMdLxLD4eMZ1Wus3ZunH4xfqerTj2vNvz8cX9P+yzgtTg/ZvDwqUaNDNFNU6UWkvmrv1f0PtTmwNJUsPBZcrsrrodB5duXlla7aMPDCYozXUtY2M1VNFbmYjV9uerojneju9WbKkrvU1NhuJdvVmM5W1vr+AcsqsruXQwl4dW02RVzaZn/2Yyfh1+Y953NVSondLZAYttvS7NkdFprL6I1pW8U7u+yRkk95NK/IIurel5PryMW0rrkt2i5s2kdIrdowun0sig3pd2UeSMHortGUpJeK1+l+RqnNzlku7Lfp8QMJ1be6nfyNbk0rN2vyvqWclFOS+b5mqzSzSdm9rbgbYyt+iM1Lq/kaIyst7RRnm05pfiBvzedl+Jc3N7cjRGf3p2SXyRe9+81for7AdcZW1uZZ9PM5o1NLv4GWd+YGyU9DROXMspaGmpLkBjObtY5Ksra6eRunJW6LdnNNreXPZAa1F5W7tPl+pyVkpyu9EtvJL/pHVOd4tLe5x1ZpSf8AJFfH4Ac+Jd1kV1md5enQ82rGMm3FeG7tbn+9TuqPvKlmurlrsl+7HFLSLS0cny0sv+kUeZicBCok8vkvI8bifCKWKUk6cW1ok1sfVSahmm9qavpzPOnTvDOt5xbsVHwmP7EcOrX7zCUpJJJtxW587xD2a8OU1GNBRclfwtrqfqlSgqlSUdLq37/A4KlBV6qqN6W1+SEH5TV9m+Dpzuu8cbKVsz21EexWCwraVGLklvLU/RnRTo0nbWULW9LnDXwtsra5Wf4FHxOD4bGhj3Sy2UoXWnQ92lw+NNrw7q/wMcZRVHH4SpbRycPmenFJzy6K2gg10cPBKzjbMYqnaclzOjTJFc1fYwdlJu6ZpGuzi01vsJPNrb4GbstbXMG9eZuM0ev/AGYv5FvqYyNdSsm+TLTdnv8A3NfOxnTXlc3GK6Yybja1zHW/NtEjppokSa189yozcsyaevlzZrzyhs80fMx7yMm1qn+Ak772T6rmStRthNS20fRmSaUrp5X1XM51Jr/8eRM8pK+rXNMiutyuvEtzK/J6vqckartvc3U2pqyaT5XLGa25lJ66SRtzaZorfkuZzvbXRrT0LCdtOT53OkYrvpVFO0r/ABPYwFTLJPk3v0PApStLMviuh6uAq5JpPY9GFcMn6F2dqWnHWx+kYSXe4Wy3aPy7gFZXjqfpXCKmagtTj8qfXTX7fzP7eez2DocQq4urg8RgpcsfhI5oJ9KkVqvVXP5vxiccRNOpGrr78dpeZ/Ynt5wOPvKvw505VnG0qOfu6lSP9L2l/tkmj+ROLUZRxVVzpqlLM80MuVxfnHl8BvnlhjkvxLy3F5kkYM2yRhY8Fe+MQAYsUA2BFAAAADIACAAPYpGBCoAAQoAWAAAAcgoANQABQAAAAEAoIUAAAAAAAbFAEA5gAOYAAfAACkAFBCgAABLApAJYAFERkYopEUpChQEKAIUAQoAAAgAAAAOQsBACgCWKAA8gAIAABSACgBAAAAYAAEKQALAAGAABCkAAAIAWC2AoQCAoKQoAACgDmUAgZJFkQRsgjFI2wRuRi138LhCWJgpycdV0/FvQ/sT2FdnaOA4ZRrYPs9HCd4lKriasrOq+qVk38ktT+TeydCdTiVJ0pUYVMyyzqaqPn/2f2z7IeztTh/C6eNr43E4utUjZ1Ks3b4JaW+LPRf26rXmy/dskfpEdEUBo8L2oaayuzdyNNV7ljNcVTRmibOipq9DRU00S1DUYZsi03Zgk27vf8BLWWm/XoYydtFp1fUirOemWL06mt22VzJ39DW29o6X58wLs7vV/gS+fS+nUxl4nkiScrLKna/0QRm5KWi0gt318jCVTVJLTkkYSmora0VsjGDbV7+rAzqTadk7y/A1JrW+kFv5sk5qnFu129IkV/vtLLu+SKE5feau+S5I02s8zd5MzlJPxS0i3aMecv7GuUnfX42Aqacs0ndL5IzlPW/Pl0RpUsz0KpZbNpNrzKjY5ZYqUteivuYqTv1fQ1OcpPR2lzk9omSlGmmoavnJkG+NTKs0nt9TJVG7N6N6nMvElKct9TN1Ltt7vTUK3uejk+RolO12w6ijHc5pyk1vpzCsnPk+ZonU96pfbSJjKq8ztvsjVKSbUV7kFour6hFm3TpN7tuyXryOB37xu+kfk3y/NnU55tZbLxfI4nNqGZq7bul+/3qBqkrJwb8Unb15nNPStC28bm/PkUqt3eMcsfXqc05ZcrT8T8Kv+JRrrvNTlBPVvXXc5arSqRyvSEbetzdKpZzlfZ6HE56tv3bXCMI1MleF9pJtvzZwwWTDuP80tfRbHVOScaTvrBWOJyvBX0fM0OecckXblK2nJNr8mcte2S6aWqNuKxMKcJO9tdfn/ANHwnant/g+GS+zUZOtiLW7unq7/ALYHpcdq0qVJVHJLLJSv6M11+N4aGWXews49T4KeH7UdrdHF4TDS5Pdnr4L2ZymovGYmvWfPNJ2J1XsVu1/DqGk8VSX/ACRjR7acHqafbaSfnIUfZrwyC/0Is2T9nfDnG3cR+RqSo7MPxvB4r/RrQnf+VnUqmdJrW54VL2e4fB141sM5U5Rf3Xb5o9+hgp0YqMnc6RipF3Qe/Q2Oi4vyJk5FRjYyi/7Ea6bhb3NxmuiLujCeitrb8CRevQrtNWekjSNFTxeUls+pYzVrSXqY1b2bW65GMJXehFb7q1nqvMwqZlrGza2vzMc1ttuhU9dvkBM10pJWZspy3t7y2TNUpW1sn18yX1+qYiOxVM8E0tVo0SElbT5GiFSz1+Jlm1fXf1OkYrrpTcWmtvI9bBTUmjxKFRN26nqYCTur+jR2wcsn3HAKrjKKd/I/UOAVc1FI/JeD1LSiz9L7OYjSOo349xc8byvlvblwfD8U4FKliYyytNqaWsH1TP4r7Q4Krg8bUhUxaxai7KpfW3n0P7+9oWEw2L7OV1iXJU8vvRV3F8mfxH2/4XRoY6pUVWnWV3atTVr+Ul18znh+/T/gwvhus/l8JJGto3TVjXJHiyj6Ma3oQyZgc1VjkCIlaUIAgAABbQIAAAQgoCAAAAACgQFAVAByAFJ5gCk1BQIBYXApAgBQLkAoAAIAAPiAABCgACF3AAEsBSkRQABAKQpGBLAACIpijIIoIUKoAIAIUogKQCkY5DkAAIBQAAA1FgICgAAAIAAAAAFAAXAtoQCsgKBAUgAANgAEAhyAIACBQARGVACpAoE5hlJuUCi3MFEKgBE6pmkYxRnFGolZRRthFvREjE7OH5o4mDhS7ySekerO2Mc7X6h7GuzLxfGMNXlhIVnGaai6d3ffeWi+R/a/BaVWngaffRhGVtou9j+bfYrwHiONqUnjXKjFu/dRi46W6fqf05h6So0IU0rKKSsb+V+2TFw+N+7PLJtMW9Q2YJ6nje2s2c9Z8je2c1aS6FYc9RrZHNO/XVm6b/saanhTk9yNNUml4V/2IqycnqYXcnZcyylay5BScub/AOzXKVo3td7Ebu7vkYt6X5sDJWpwvu3u+rOdy8bW75+RnJ5nZbIwaUY32v8AUDFpzdr2iveZlOahHM9FsomEpttQjolq2aptSm5SdkvoBldzbb0S59DGVSMoXa8F/DH+Z9TCc8qzW0W0fzNUpO6V7zfyQGzPJ3lLWb/+KMZK+l9XzCaSS/bNcamaUqkn4VpFFGcvA/FrLkuhhKbVr2crGvPeTnLd7Loi6RWafr/YI2Rvl9eZMyk8sWlFczVVq5Y+LeWyXJdCOTp5U9ZvWy+6B1Z1ZPWy0ivMwlNqPnt8eZpzNuT82r9F+ojLLDNJeSXkRW2crWjvzZoq1L3dzKU8qcn7z/E0VbU7RfS/qBipWWrs2ScssL/L1MXK7V+f4Gtzz1JSekY7AKmlPJfV6NnNWlZWW1rfn+SN05XTb5K9jnd3JvlH6sDnrO7jTs0o6v8AfzOPEVJKpGMemp1VvdlbdvT0/dzz6k7ucl6FGuTahUk9bysvI5a00oJeqN07xg1fzZwV6jT15II1TrZYtXPJ4rxrD8PoTrV6sadOKu3J2SOXtDx6hwfB1cRXlaEFd9T89wnDeKe0LiEcTjVOjw9SvTobZl1Zeqzx/aDjXbTEPB8DhPD4K+WeKkrOS8j6Psx7McHw21avHv8AEN3lUqats+34F2Ww/C8HGMaUY5Y2SSPQqRUKjja0eX5kHj/5bSw9G1OCWmmnkZKlCcYWSV0dk3np2e+q+JwRnJRaX3Xf4FgiiotO2zszNxg9kk+RjUq3k5JbrVdUanWSdns+ZuVmspqN7GmdNPVWZjVq2eV69GaZVX/c6Ss1jVikaHY21JXNT1b6FRg10MHozKTNbld+ZYzWeb+X5GWZSV0znza35mXe89uppFqS5/M0pa3T9GbJSV7Pb8DW/BK8X4Xy6BWTlmWujKpX2dma5OzMc2zTA3t5vJ9Opjfoa8z35BS0t9So25jJSta70NSlfR6BSaNRmuqlK0j1cHU8SPGoy1Wvkepg9Wup1wrlk+w4VLY/QOzle1tT834TUskj7fgdfLKPI7ZTsca+/r0aWPwM6FWCqQlGzi+Z/Jvtq9nXDcPjq2L4bKpgcRJtzw9ZWU/NM/rDhtVVKaPiPa/2UwvGuCzqV8JHFRgr5HpJekuR5NOXMrhfyuzs5sn4fwhiKEqM3CatJaM5pI+v7WcK4bgsTUjhvtVCSbXdV1f5NHys4HPbr8bx69eflOuZqxgzfKJraPPY7SsAVkMtAARFABzIAAABgACkKQQFIAKS5QG4YAEYLYmgUAAAB7AAAABSFAEKAAAAaAEAoe45hgCFsACAIBQAAAAAAAAEAIAwBijJGJkBQQtwKQAAUhQAAAgDIBQLAAAAABALyIAALyAAAAALAALaCwACxChgQcw/IgF5glwBQAEAAAexC3GgELYhkBCoWDKAYIBQECihEKEDJIiRnFGpEVI2RiSETfCB0xjNqwgfUdjYZuI06Sq9zmkryowzVmukdHY8DD0nUqJZJyV9VHex+5+yLsLw3j1fDYnD9mcdUUGs+IxFW8b9Vay+h6tWP5v4ebdl9cfvnsjwuHocKSw2FdGK3c2nNv8AqfU/Q2cfCOHUuF4Gnh6VOMFFbRVjrk9Dxbs/PO2O+jX4YSVhNmEZeISephF3loc3Wt0noclSd3obqs7I5KkipGM5anNWlneXYznO2nM0uX76kUvlWml9rmmUs0rcuRlKWY1Tdr9WFZOXIwnq7Ebd7Lf8CSkkrc3uBVb4c2aZz1zfJCpO2+3RGvxTldJ+QRW8qd3eTNea91bSP1Z2w4XiKlSNouzinsdlLs/NxUXpFvxPmXieTw5NyvUkm43tFfzMwza66u121+B9NPs7Gc75rWVkumgfZumtpci/SdfKVpS8Sbs3v5IwcvBG3LRLqfR1OzM1Kc3aTfisufkcFfglfDNydPM3oOL5PMpxs3KfqzW6+aopSX+1fmbMVCcbw92EdZSOVX956uXPogNkZpSlXm3LLpFdX5CF1eVSXi96b/I1azaa0jDbp6myLiknrb7q6+ZFbe9i42WkVpbn6GKq+LPJ6LkaZeKapr7nilbl0RKk1mUXq1uvPoQblNZ+8m2oraJqqzTzTmtd0jVGo61VRfuwd2/MwqVXVrpL3I7vzCk5O1+b0Mbaxh53f6EqP+LfW0NLdWYqds0m9evmwLVd1ZeLX5muXhWVO+u/VszSUYqezer8lsYK0m57qG3m/wB6Ac2Li1ot3ojgq0reFaJaHozi5OUumiOecEn5Io4KlO0LW/ueXi6dr8z3JxvdtaLY4atDOrvdso+L4jwGHGKypV6feU73yvZn1XBeA0sDh/DTSypbHXhcJCE75VoejBKClH0RBhWik7LRRsvqeTiJ5qSmtMq/f4Hp4monGTvq3+djxq1Zdyo30s3r5NfqVHNKaUm76Znf5nBKq6dWSS0kr2N05PK3ezcU/icNWbzu72Azrzyt5XtsaHUzRbT+HQlSrmV/JXRq0cXY1BZ1NEnqkYqpe6+Zg5Xjd78zW5a+Z0xYra52NeflyI5XVzByv5G0WTua5PUrd/JmDfzRWaj20MJysrr4mTepjazt1CCmnHy/AZuprtlbtsE/uvdbMKzb08jDNroVS3/Mxvrr8Ci5romezMWuaNebXYI6FNMqkaMyMou+zLKzXbRauup6uD1a0PHo8r7Hq4K6aO2Dnk+l4dJqS/E+w4RVslqfF4GVrXV/Q+n4bVScW9VyfM9Eccn6RwTEXjHU9+rQp4qhKlUipRmrNNHxfBsXlcfFofYYSspwWtzwfJwsvlG9Vn9Nfzf7b/ZVjJOtjYVMHSwrd1kwt59d0fzXjsBPC1ZQtNxT0lKFrn+kXEcBS4jh5UqiumrH4h7SfZphaWHr4ihFynJOMadOn3k3fopOyO2rKb5zL2523Refh/HlSBplE+s7U9lqvAcQ6U4V4SvpGrDK/wB/A+anTab0OGzXcbyvbr2TKdjlaMbG2cbMwascLi6ysAitEMcaALggApCKXAQAoIUgEKAIBsHsABChQX0HIAAT4gCghQKQpACKQoDcBgAQegApAAKAAAAAWG4AAAAABzAAAABqAIAwBCkRQBbBIAAABQQoAAgFJYAAAEAQFwAIXQgADUAVAABYpBYAOQAAAACeRSANyBgAUWAAAgRSAACkLYAUiBRQQcwALzAAApU6IySIlczjE1InRRubIxLGJ6PC+E1OJ1e6oTod5yp1Kqg5+jeh0xx6za44QPoeD9lMbxXD/aKNPNRU8kpRnG8H5ptfO59J2Z9nuLxXEoYSU8VwjGtrJHF01KnV8ldJP636H9Mezf2f8XwOGVLjeHwE3T0pYnCw7uSXTK1t5beR6ZhMJ3N5c9tv1g/DuwvsU7R4rHUsZgoVYzpyvGVfDrJ/+tSv8Pif1l2Q7PT4PwyjHGUcKsYopTqUFJKX/uu/qz0eH8HwfDlejhqMKj96cKai5etkd7Z5t2/y/bjPp21abL5Z+xs1yZXqjVN2RwehjJmtza2JKTZreaWyCLUmrHNKdzbKlKS5kp4WTlqmVHLN3dkaZP5PRHprBeH8xDAfzLyIeTzLNK/kaVFyab5nuLh/hSe+z8zCHDFHKujuXh5PHlBpt89zBQvLbbT4nuvhifyNlDhtKCakt3cHXlU+DVK9r6c7nr0eF4emtYRb5nZGKirJWF0Tq8FFRVkloLoxlUUVvc0yxFtUJEtdFxdHFLFGt4y3M14p2vSuiSjGSs0mjgjjFzNkcSm9x4nl/LTjuB4fGRayqLPl+I8Bq4RuTV4t+95H2ccQnuy1IU68cs4xkvMv3+Wf8PzKqm5NOGWlG1o9SSk1Tu0nOfhVj6bj3A8l6tKC6ttny1a1Obu3K2idiVrG9WE1ThOTV2rfF8jlnPIpTk7ye7/E2Tb0jdOV/m+vwRz1ZqVTKrNR892RpsUstJ/dju2+b6FT7uGaW6V7ebNN1PL/ACJ6f1PqSvVlLLCPvzegVm5t2X32RNTllWqTt6s1wqJOUo6pKyf0MqTSnlX3Y3fqwNlT6W1/P8jB3jTSt4pP6ftmDl3t4/zO9nyV9EVzvLMldLZeX71Ak5KKyraP4nO+eu+tzKq8qyp+Xq+bNTktL9L/AAA1VV8kaMqnPdaas21Jqzluc6nlhJt6vmBsjOycl1siVsRaKae8kczq+JQv5J/icuIxDlU0+67oqNuJxDdWeWXhVLfq7pnm1aikktt3+H6GdSpaSt6fLQ5akrLTlt8yjQ56Zei0OOtJN3RtnK2q6HLVfia8tANcn0epgqlm07iT8Ul11Nc5aliVlmabuYt+emxi5XdtyJ6WOsZVyadw+pNyJ3uaQfzMZb9DJs1ylexUE9DGTuhfzMW736gS+6f1MP2iSetiLS6u/IIykyZt7kcrq7NeezfUozlLVpmpvW5JTzeTRLthGyLvubIKz3NEdzqpLRFjNdNBWt5+Z6mEk4tc1zR51KKVkro9TCbK8vmdcGK9vByaScVfyue/w7EK6tp5WPm8LeDvG6XNbo9/ATjozvjXGx9lwuumon1/DMSklrofA8OqJSVrLzR9Vw7EWa1M7cfKMz6r66E00c3EOHUcdScalNTvyvb6mrD4i6Wp3QqKSPmWXC9j0yzOcr8L9pvZXB4WnNUeBYKtJ63dTvKl3zUG4p/Fn86dp+z3aXH4j/8AwWOoYZStTTw8aUZfCKSv8/U/vjFYOliE81OMnybR+c9s+zePrwqvAylhJtWdfuqdoryvqfR175tx8L9PLljlpy7H8P8AFOBcR4S4rH4HEYVz1j3tNxv8zzJRsfsXbLsHhcNjauJ4hxTjXFsQ/e7nB6/++Ttb0TPzDi+AhhK7VOnOlF7U6k1Ka9bJWOO7Tcft69O6ZPIaMXsbpRNbR5LHolYAtibGFUgLYlaQFIyAUgApCgggACoWwAQHIACApAoUgAoBNwKUhQAAAgAAoIgBQBcABcATmUBAACAUWIUABcABsABAGAIioxRkBQCoCAFAhSAAAAKSwAAAALBgABa40AAbBAAAAKQAAB8AAAAAjKQCWuECgLXAAAhWQIhSAClJcqApACgAPMCgFNIFSCRnFFkQijbGJIxO/huCrYzExhQpqrNaqm/v+R0xxZtc8Y9T7jsDwjCVsRn4pgqUqEakYOdWbiry2TWV3+FvUz4Z2G/z9faOGQnB0nbFYSov4lF9Y33j+HM/evZF7LMPgKEsTiFOdPEUYwrUFfScXeM484v8NT2a9cw/fl6ePdt7PHH2+69nvZLhNLARpUcHVp0o+9QqT72knv4VK9l6H6Th6FPDUlTpRUYraK2Ro4XgafD8LClTbaS3ktTrtc8O7Z55d/D0aNXhj9+y5Gy28wcndg3cjhczsNEBqVGNzJUorZGV0RyIyZIrki2XQxckiZy8TrPRDMjBSbLqxxesrluTKVJADJESLyI1wbsjnq1+grVd9TjqVbI0ntnOtzbOWpiLvcwnUuaZXbtsTyWYs5V/UwcpvVK5rclGN3vuzCWLVN2vpfqOrxuvKO9+tzNVZLr8DilxB220NMsRd6tOxqVmx6rxjj/M0bqPEUnqz56eNqU2rNLyZjLiEmszlb4aHbH7c84+yjVp4mm4uzT5HyHaXhH2WbrQajG97s3YLjWSSUn9T2q0lxPBSVNxz20zK4y1+P8Ahzxz+35tUrSjJy2dvkjCSyxjH7731O3iOFq0MRJVkm47JHDG+Zyle5xsemXrJr7iS8O/6GqcrSlNb+6mZJtUpSvrJ7vkjRVmnOMVookVsj4Eknq3q1ySMabtCpN89WyTTyyaV37iDs1Cmtb6tAZRbVO/OWi/fobElmUb62u/JGqVSKc5v3YJRXm29TX3rVOUnpObsvX+xRjOqpzcnotefL92NHeZqspO2liVZqCsvvPLbyX/AEaJTtfrJagZTnm3Oec0ppX8KTkbHqpXfkcTlmUv6tPQBOpaN+t18zjz5qzvunY6JvO10SucW0r9ZFRg55oq/P8AT+xpqT3Tfl8zKcnGyNE5XT9bfUDTUlpc5qupum9fU55PRlGlytJvzNc9W/PU2SW5q+8aiJe6T6F3JawS1OkZZbMjfMS2v01Mc3mVEk+a+JrzLYynL5miT1+qKM76WMJy0dtyxlda/wDRhN2foQY5swcn8UYN2v8AMma/qWIylOxpnLoVu5g18jSCldmyJgqbZuhB31sEZxhc30o2ZrhTt5HRTXJ2KlbafS7PQwtRtrmcVOOuv4ndQpt6pJm8XOvZwjTWj19D2cFV1Se58/hZZWrqUX5Ht4PxpbSR3xcq+lwU7NPkfR4Gre2p8pgW4pbn0OAqqy1NVivqMPiGktdD0sPiU7anzlKs4pNHfQxLVttTz7NfSZcfRQmpI043A0cbScK0FOPR7HNhsTyud9OopI8OWNwvY9WOUznK/JfaBwHh+HwlTNwjEVIO6UMPDI5fHMrn8z9puAQVeq8H2Qx1NXbz4is39F+p/dHFOGYfimGlRrwzRa62PxDt37FcJi6tSrguHrNJ3lVq1JSt6K59HVvm3Hxy9vHcLqy7+H8j4/BVsNVaq4fuf6TilE/Uu0nYnhvA8ROj3PEOJYu/uxio04vztc+A4nwnF4OcpV8O6Kb0Wxw26bj9vZq2zJ47iYtG+UDVJHlseiVgUNAxWgheYZFQhRYgXABAAsAAAYEKQXAAXAUAKBCkKAAKABLlAEKQAAOYAAAGUgAoAABgAQFAAFAEAAEAAGKMjFGSCKAAqgg3AApGAAAACxQICkABgAAAAAHwAAAANgAGwAYAAgAMMAQoYAbEKAIAQAVAWCBUAUCggAoBUDJIiRsjE3Igo3NsIFhHQ68LhJYiaSUrPS6Vzpjixa6eF8GlxCMpQcpRh/qKCvKC/mtzXofc9mfZdxLiOLpxwVdRq1IOphq6/wBOo0vdb/epOxvYvGVsVTrUJd1OLTzpyjOn6xtdfFNH9GdhewNejllfuo1PFUp09aUpf/cg17suq2PTjjjjO5PNs2ZW8xcHs/7H8YhLC1uPYLBPEuGR4igrv0qLn68z9o4Xw1YGll0V7eFbR9PIy4dw6GBpJeGU/vTy2bfmdp5Nu65/Ttq0zH7qlIhmRwd+qRtGMp+ZqdRl4zcm1y8zCVRI1uTZLNmvFnyZOpcjkVQuVRRRik5GcYdSqyLmSMrIqVtC7GLqLkzXKqTjTdnQUkzldTU2UpXYXjqWxrrSyqxsjsc2JeoVy1Z7nJUnc215ctjkqTyt2Zm0g9NTnq1lfzJVr6o4q1ZNtp3cWiKzr4hxab2byvyPOxGMVNq8uV/36r8C4rFLxRcrZtn67fU+Vx/FnHxTb0aTa6bX+bHR7tXiMIYizk1GcVd3+TLPiCXieqWjsfG4riyjUlTnL3Ytr0uauH8flJQhWndXdJ+ZqU4+wq8RU/4bblpeJoo8SzPKpJtbKTPma3Esk7Z3enLRp8jKriYzSrRfhbs3fZno1Vxzj6SWK8V0nTkt0z6jszxFzai2fnVLiEqkMs221ome52b4i4YuMbta6p8j3STLHjxZ3l697tTSq0q7afhlqnsfNVP9NR+8z7ftLBV8FSlkvpvY+JqqUZxvprdI+fnHt13sYzs3GC92CzS9eRzxtKTb2jqzfXU6dKNOKvUqS8TMFTjBwgr/AMzfkc3RamkYwinf8DldVwrOfT8Fsjc5uFKrV5vSJytSTpp7t3f4IDbiJNOnTte7cpL0NFar40r37tJXXOb/AOkO9jLFSlKVoKNvlv8AgzmpSu05S1c3UfolcozxVRatPZuK+i/NmmdRTeZOyyo01arnhlJ6PM36af3NbneSinvHP9UUbp1V3c355jm7xZL7bmPeKWFdnq3a/kaIVMyqLdIDOM7p+ljnctl1zEjWtf8Aq2NUp+NAa6rvttqc9aVnK3N3NlTVTS63Rzzlm+QGub1v5mqb39DOo9E+Zqk0yjGSua2vFczbMHJWNRGL2sY32fMs5aGty3XxRuMs3I1uVk3yMXIwdS1+ZUJzuk1ua3JSsv2mYTlo0n6Gh1NR0b1O/wANGiOemvLmanJtqRHOz8ijNzs9HoYXMbO5lHoyot9dTJR1CirGyGmmhUIpx5aeRti/JkijbBFRlCJuhD1MYK5uhm2ZUZxg+p1UFOLTUmaI5klsdFGck7pJ+hqMV6uFne2azPUw3heaDTXNHi0KsLrMnFnrYVrRp6dTtjXKvewVfK1rdHvYKonax8xQu2vxR7GDm421OjnX0lOu1o7nTQr2as7nlUsYsqzxfqdMav3lqupLEe9h8Te2p6eHxB8tQxWp6uGxLaRw2a+tS8fRU6ikjDEUFWptJRu/5lc48PiOV2d8J3R4csbjXpxymU5X5b2/4bxaFKosNwvC1E0/4kY2sfy5244bVwONqVMXh6Fes3tGUmo/CyR/eGLwkMXTcJLc/MO2/s+wk8PKtDulU3V6N038Ee/TumzHwv1XjzwurLynp/D9eF5N5Ur8lsjmlHU/We3HYfCUMfOdXiuEopauNLDz0PzninDYYaf/AKeVetTSd5ypOK9Tlt0ZYvXq3TN48kYs3Sia2jy2PTKxZCvQjZitAAIoUEIKACCApGBAUAQFsQKoIABSFAAACkLuAICkAbgAAAAAAQFRSIAUhSAAQoDYIBAACAARgAUiKEUeYQ2CiAAAAoEKAAABAJcpNygALAAQoAXAAcgAAsAXmBAW4AjIAAAAEKQAAAEGBuAKBYpRC2IygALAqBUtQjOKNSIJG2ERCJ1YTDKvUVN1I029E5LS/n0OkjNrbw6hUrYiEadGdV32irs/UOD+zGpxqFHHcFhioVYxvWoRtGon1jGWkvg/kcPY72edra8lPD06mDpbrEUM7zrynTUov/kfv3sv7Fcd4diIPGZKtJ6yr5ZU6l/6lFWl63PVhjMcfKvJnsty5i6vZd2TxUcNRji/48IbSxFHuqtN9HG7sfseFwtPC0lCnBRS6IyoUI0oJWV7avqbTx7dtzr0atUwiDYMwlKxydbWTlY1yqJMxlNmtyuakZ9snJthamNypmjjNKw2MVIjm2Tq8bM1iZ7GvMTN5k6vi2OpcxdR9DDMTN5k6vGVzFyFzGTJaqOWhtoT8Rztq5gqrjIz1XsJ6HPidTOhWVSCaMKz3KPMxDs2edWqWvd6Hdi3bU8rEzsmla/O5kaK1bKrnn4jFWm2nq1ZrqbcTW0crWSVzxMXiXJu3VZfnp9SDTxLiDg077vK9OfJ/Ox8ZxXHKVSrSUsuZyTS81f8z0eNY13cotq7U03yvpqfI8cxko4ic1peziufp8NfkGjFcSlWUJzficXCS/q/7OLDcV7uqoyu3LVvo1seVisW4usk/C1Gy6banmLHTWItLZqzXTUsH29XjGZ982rJ5ZenI7MFxNwqSpuV6dSKX5H5++I3c45nZvVeZ6mB4qpd1GT6K/79D0a/bln6fe8MxqnUcW9bc3z/AGj2uCYlPiUIwldO2p+e0eNU8HWqTlPVbK/Nn1/s/VTiGPhUadro+jr9Pn7X7hiMDLFcLpqLd8qvY+RxvDZUJ6QlKa1vLkfZ0McqTjSurRSR01cJhsfT8UVc+fsl69eqzkfmlTDWnmbW30OXIk51ZJu6b+HI+x4p2enRcpLKoPVt8z57EYHx2UXbm3pt0OTs8mdGdV0qe2Z5rdEaa9O1VztrmtBdVt+LPXnQbk2laTWVPouZwuh32KjyhTV18v7hXk921Sdl4pxko/J2ZzulloTW+WnKHpbf8j05Un3uaKvZwpeV7tv4JGl0n/FU46TlKTXRO/8A+Jeo8vFJ5qCgnaSk7fBbmijJyxF3ZeGUL/JnpYmjLu5ya8cYzlGVt7pnFVoShWUo6JvP8Lf3A4Zt06U0k7J3NUHeLX88eR34mlmvOKunF/O5yUKDU3TS9xFHnxn4YS3V/kSpUblJJ87GcqbjeCX3rpfiYSp3lJraUbxf79AMZytdef46o5nLR3fmbq94KUmnbKn8m7/RGiay5lo2r/v8QNVWV7Na8jRnstTZVdlJef4nLOWW75FGbn5mqdS1mYSk4ydzTVlb4ljLbOt5mp1srXQ0VJNI1uqtnz/E30dEqumhrnW5/M0qUlJq+xPPky9RlUqNLmY3vr8ypPVcixp2ewETa05Gai2i5Hb8zYl13LEa1Gxkom1Qb2+RkoLo0VGuKv5GyML7fgZxo3ve7MlSstijGEfQ6IUrpaJ/ExiuisbYpX1iajNZwpN/dsbVTf8ALcwik3pl+JvpwfJten9ixmpGG14NP4nRSpptXjH1u7kjJ3ablfyZsgs0rZvF5tG4zXZQSStNS/E9LCqMWnB78mebSnVpK0qba6o78PVo1bbxl9TpHOvZw+143i101TPSw1eSauePhnKnJZZXXnoepRkp2d7PzWpuVix69LEQlHVuPpqjopv71GevRPRnBQqxirOKfnFnTBQlr9Ssu2niMztKLUvNHdh6rurSseVGpJaPxI208Sou62JYPpsNXel2z1MNiOTZ8pQxe2v5HqYbGaK7+Zw2a+tS8fSxmpLcwr0VVg1ZO/JnDh8Una0jup1VI8eWFxv09GOUynK/Mu3vAuIKnUq8O4HwuvUs2p1Yt2+CR/NPbvhfanE1Zw4zj+G4WitqSmqcUv8Aalc/t3GYWOJptXaduTsfjftP7GVq0ZYilTpqa1dXEUIzpr12v8Ue/Rsm3Hxrw7Mbqy8o/jvGYKGHm4wxNKvbnTTt9UjhlGx9t2w4NxOjip99PB1oRbs8JkjH/wBqt+B8jUw1WLd6U1bfwnm267jecfQ1bJlj3rkaMWbWjCS8jz2O8YArIZUABKoUBEEKAQQAACFsLAQCwChSAClIEBQAAAFgHMAACFIAAAFCAQFIUATmAUCADYAQoYGLBWAIikRQioWACgKS4ApABQQoAhSXAAAACF5AELAAByAsAA2AAFIAAACxCkAAAAAAgBzAEBQgC2L5iwKA3AKG5QVFjKpGyETGMTfCJ0kSsqdNykopXb2Pt+y3ZadatTVXHzwFSpsqlHKn8aqhD/5HlcB4TwqvCNTiOJxlDNon9jdSk/Vxkn8kfufsz9l+CrThj+z/AGgVCtNLP/DdSnNdHTlLNH43PVpxnuvLuz+uT293sD7HMfGvTxq41iMNUjaUauGdKOddG6av820f0BwrBVcHhYU62IniJxVnOas2cvZ/g8uF4OFOq6UqiXilTiopv0SVj12ebfu87yenTRrsnll7AyNmEpnCO9pKVjVJ3EpmqUjUZkWTMG2UjHWuFyrQmxJStoTq8ZZkmHLoa0xzM9XjLM2W7MEVzstx0LkckjCUzCUgNjnqSUro1Zmt7MkqliKtSVtjRVm0rpmU6qsclSVsySvf6AejgcaozyOWh21aiktD5WeJnSknCLbXNbI7MJxi6VOq7SX1EHXjXaJ4OLqq7T21PWxlZSg2mnofL8XxXcQlK9tANGLxNo73zO9rbo+ex+NjTqTjm8EldW5+nwt8jh7S9pKeHpRqwqWyNX12TPjuL9p5Kbi/C344a+d7Dg9PiuNhXpRnGonFyazR/fkz5DiWPVS8p3au5ab6K/6llxXxSoKTbazJ3+8ndfVfU8PiWNpqrKUPdeZJfv4Di9c+PxuWpJKV0nZ+m36HkcRx7dWm4Skr2zX5vmauI42des6isk46o82bcnqWROuqrj261VqVlLax6vBcVVxWIo0n7qktfI8CnSlOSSV2fS8Kw7wlK6X8SorLyR11ztYyvI9TCU6uP4lLVyTnof0L2D4RDgnA5cQrRs4xzbH5p7N+ybx2Lp1asfAnd3P0Ttp2kpcKhS4XS/02tcrs01yPo448xfO2ZeWXI9nD8dlVm6ikmm+p9HwzjWaycj8gwfGItpxeh9Fw/jeVrxHDKdejG8fr1DFU8TC0rO553EuCqredOMWt7HzvDOPbXkfUYHisaqSbOOWv+HSZvlMVw+onKOXWWlraJczhqYFwlKy8ctP9qXNn3+NwMMVBzpq07bo+YxeGVGThJSfV8zjY6y9fNzwkabSt4Y3d3zb/AG38Tz8fB0vDFLvMqbvsuSf/AOp2PoZ03Ko5OHgXJK+Z9PM83FYWzzTXeO7qSVtW3ol++hFefiqCVXuo3/0X4vjZL5HndxnqyioXetPT7vO34HtY5OkqjcrVHHKne9ratv4nLVw7Tw2Iw8vCtKn9TS3CvEqUp0Yqdk0peK97OPMxxeEtXpzpbSbu1zVj3K2EhVpzlDLNSlfLrZp6M5YYSUaMciv3bvG7vZjo8D7LfEyUtM17Oz3X66HH3SoVKaV5LVx8o6afJn0lenCknVVN1HNpNpbLqc1fBRqLRZYxlm1W6erRejwalBOlCC1ahm9VmZw1I2i5fy6S9V/a59E8LCFaEb3dKnZLW+XqeNWhHJioxjKPezUlFra29voEeTiqclKUVvlzL5mqVLPSmrXaSZ606ClGhVTu1FqWnyf76mmeHVPFWUdJRy67Pn+ZR43d95Bq+qXQ0VabdFOzvf5Hq1aCpSbirqLu1+Rqnh1Tm4aShUSlHqaiPItmVn6fE193fVI9WeCVNNxSs9Voalh1CeWcW4y2fQ1EcDp6XX/TLGm7tWPR+zWbuk1bdBYZb6O5R5/d2+BshTvo0dksLsk9d0wqLWjSt9GVGlUr6dSqlZ2enqdCp/FdGZqNt4q3lyNI540ua18jOMG9LM6FSurpKS6ozVK6ulf4FRzxpctE+j0MnTtz+DZvlTV9Y/UysucWBzZXdeD63NsYTW0WviblTp7NL0eg+z03tFfNlRjFraWVPzNsYbNKK87lp0Glpl+OptjSktopP+kvWasUprxwjJeUrsyVOnosziv5ZRf47GUXLnGEmuavc2xlJ+67+Teq/foblYq0YqLtCaT6XO6Dl/5KSaX3lqc1OUW8reR/1a3O6ipRs9P35m5WbHVhqkUlaUlHo9UenRraK6zLrHX8Dho2lprF9N0dMEou+W3mjcrNenSnCa0qWZ0QlNaxqpv0POjKm7Xdn1ubYza1U8y6mus8enTxVRPx5H8bHXTxEJrxW9L3PKhVlo5RUl6m+FSD2Ti/kGePVpxpx1jNRO2hVlG1mpeh5FBvdt/A7IeJKzafkSj3MPXenvfI9XDV31PmMPUnTeqlY9TD4n4HHPDqy8fRQmpJXsasbhFiKMopRldbSV0c2HxG2p306imtzyZY3C9jrLMpyvwH2ndk5051q1LsjwXHTf36lCab+Mf7H879puD8fr1ZZuBU8Bh4a93hqLhD1ber+LP764pwjDcQpSVSM7tW8EnF/Q/BfaX7K+BVZ1cViMBxarOKb/8ATKTsv/a0e/XnN2PPy8k7py+/T+T61GVOTjJWa3RolE+o7R8J4bgq84YF8Qi4v3MTRSa+Kf5HzsqUtbxenkePZruN4+nhn5TsczRDbKJrascLHTrEFYIqDYAyoUhQIwAQAAAZCkCgQAAoAAtiWKAQDFwKRi4AMAAAQAUAXAAAChEKAAAEFik5gRgACIpEUCoAABsAAAAAXAAhQQC3IAAAAF2BEUAAABSAABcMBoAAIAyAUC4AAEAoACAKhYBcDkCikBSxAySIkbIo3IlZwidlDDVHUhenNJta5f1NFODdktW+R+h9hqPbfEV6cOHUJ1KG1sTQUo29ZK56MMO/Thsz5H1vsv7L/bEsRT4vgrTspUatFZl8aTuvif072F7PYXAYSNWnVp1m+cUml6NpP5nhezzhmI+y0XxLgWFo17K9aFGCT+SP0ynFQikrIfI2cnhHLRr8751mtNECbEkzxx7LeMZyNUpa2QlIwbNcZkSUjG9xzIyWtwTSdySegbMbmeqCwsUiliMrIBG7IwbEpGmpU5pgZTnbmanNbGE6tzTOrlWlmBunVtzNcqt1u7s5pVbxdtTXGo3UjFSu0rMDonWaV9GjnrPTRtej3J3qqK0XzenU0t+Jptxa0WujYGurHbSbvu3qePjs9BucMz/qvex7MlUSzpKS2dtznxLTi/4akud0B8zV7bSwMnTxUZKCWkv1NM+0OD4vQ/h1YyTW1y8d4TQxcJWp5Lrmj8q4/wAD4lwutKvga8oa3ai9GWI9HtXwivGpOpRqOdOSd4vVWPjcZOtOEIVb3p6J87GE+3HFsDJ08dSc47XNdTtXw7HPxJQk+peHXFWq1O8dTaW30OLETlOTfV3PTq4jC1LtTi/icdSdBvdGvGnXl1KLlyMYYKU3oj0s1FO+g7+C0ijUwTrHC4KFC0pq8j6LgHD5Y7Fwuna54mGTrTV9j7fsx3eGkpvkenTh9vPuz5H6Pg+I4fsvwZzTiqjVlfrbQ/L+J9pqvE8dOvUnK7el97dH5rqau2naWpiKv2eM/BHRq+/73PmcLibzzTV22ejbt/7Y4atXP3V9xw7iMm1qfQ4LiTuk5a7nweBxOVXtp0T1Z9Jw+oqrUHOMdE35Lp+Jzk61l9PveG8TlBJtu3qfV8M41bKs2m6Z+b4bEJuLgnlae/0/BHscL4g1SclPOlrp9034seT9e4ZxdTSWZWOzH4WnjKWeMVKS3Vz864ZxfnGVrbn2HCOMd5ZN6HHZq79xvDZx5uKjOnJwUcqWnTQ4srzKTgm1r5I+l4rhoy/jxgnF72PErRbTUYqy53PHlOV7Mb2PCxVGM+97yLlneW0b7dTmpqmmqfij/JKX1v1PWxPe5UqLiru11HZHn1qLz3ypNuylzZlpphgqmFcpUJOTi14Xa1v0MZSp+HNScZSdmns/NG7EUJywrqJ1XdrLbfQ53Qm593VqQdTLmtzinyA2To91LKoXW99rnFUoShSxEXHK7pxaj6nTUpt0E6lWcU7SaT10f52MK0JxUHFtqDlnu75lzt57FHkYijKVF1VQlJKFsievnv5NnnVsJCTmoyjLLrG/NNL9Ez18R3kMbH7s8jcnra+6uaMXQjiaso5HdLOpWVpQktV63L1HjSwjpK8IxcVLLUhvl0toaMVhYzoxdO80lazfNeZ6n2dvDqopJXeXVWbtyf1OapQlBtxm3fxRtqmijylepTqxnFxm1bb6nJUpRlTi7eDVXS2PYeEboylCbnG14y5x6minTjUhKcmslszSWl1u0Ojgg3Fd3WjrykvxNeIwOqnStLnZbP0PVq4WnBKnNpJvwyf0MO7UZOLi8t9ZLk+prqPLVFS6xlbVXDoP3lH18z15YWKV5wu76SRgsIozTTa9efxL1HlKi0vDZ+Rl3Kbs04vqehPDWlo4qT6PRmDjFPJUTpyXloyyjidCUd45l1juiOjJaqLaO+VJq0oNv4blWVvWWWXma6jz4qL10jLobI01e65ckzqrU5bOnn56GuFNLXu3HycTURryxe/1RHBr3UvyOru3JeDI162KoyjpKFn6XKjljCadnFfBmfdyf3fpc3uGnipN+kTZDDNq8aUogcsYW3jb4M3wW3i+lzpUHHSUJ362M4xg9Xl9LWZYzWqNusZesTbFUp+9pbqtAqebSnNLykw6dWDv3V/RrU3GbG1Qp20kpr5/U3Uo046Rcot8maKdWO06WV+aszcotq9Np/0s3GK6qVTu/vfA66dWL0dlfozhpVX7tSn8zojTjKPga9LmpWa7O8s7Npv0Ksy1gkk+mhyxjKO6XlY2xqVILWN0XqcdlGtUhyujpi5VNYtxfQ4ISUtVdeZtj3m8Kil5MvU49XDVa0GlJp/Cx6VOsmltfqeBTrTVs8bejO2jWcXpJ/FFZ492jiMu7ynbSxD+7KL+B4dHGvaVvkddKpCT95R9GTiPdw9eUWr3R6dDFbanzdOvKOi8S6pnZh8Tru/ic8sOkr6enNSW5w8W4bLHUJRpVO7nbR2uviYYXFLROR6dOamtzx2XXex25jsnjX8++0PsxxXhka1eng/tU9XF0aMJfSSZ/NXaTH8bq4mdLiLqUtWsipKimvNRSv8AE/0C4/2ewvFcPKNSmlJr3ktT+e/aN7OcVgozq4SjDi2rbpYh3svJ2v8AU+hjnPkY87yvJj/8fPlj+X5xNMkfS9oqGKwtapSq8Gp4Dk1GnL8WfOzieLZhy8fTwz8p1pZizOSsYs4WOiFIDKgKQigAIAJcoUIUICBAAUEW5QKNyFAAm4AoIXkABCgQAAOZQAAAAFIigACAUgDAjQDAERSIoAqAuBQQXAAAAAABC8gBCFG4AhQAA5AAUhQCAAAhQBAAA2JcoAgAQAIoCAAAqG4BQKAwAsDJI1EqxRtiiQid2Bw+HrVlCvOrGL/+3DM/kdcY52vR4Hw3B1qlOWI4pHCylsoUXUkn6I/efZj2Vl3tGWG7YdprSekYYVwh/wDJn532O7EcNxOIXg7Q181n/CwFnB9U2z+m/ZZ2JpcGpd/So4y19HxCiozS6LLJ3+J65zXh2+3jzyueXMX6FwPh9TBYSEa+Jq4qdv8AUqbs9MkVZBs+dll29e/HHxnBtGqU/UTkjU2JGfZJo1tu5ZSNbbfUWtsmxe5iLk6vADzF7EU2FzFyI2QZ3aMJyJm8zVUqeYEqS8znlN3MpzujQ273uAlJtM5as/FbSxsqVV4lfRczkqttJX1btcDJyk7RT0fib6Gp1XTbcV43ea+BslaUJW0b0T8jTKV4xVk2lbXdp7gWrkUb3yc21yfI2OlHEQ8dsz3T2ZrjKGXxWcYeCS6pvR/gbI0rKrSm8sbXhPoBzRwNSk1PC4mfh96E1fQ2qTaccRSUf61t/YySqRyzWXMtHyVjbVlUpqbcNL8tV8SjysbhG4SdOqpwfLc+P43w914uLVKXlezPu6tKliI5oRUZNauOzPB4nhIxzOpHLfm43+qKPxXtD2djKU708r6JHwPEuBqnJ+E/eONcKqzjKUIKUbX8Oqt6n5/xrhesm6bj55f0NRH5fUwVSnK8JyVttTD/ANRD7zaPpMdgXCT0RwrDq9mjpJ1m1wUqk5btnZSd7CeDyO6WhYLLY3JxnvXpYNqLR7UeJLCYWUs1tND56nVymjinELUciZ2xy8Z1yyx8q047GyxOKlNyvdm/C1L25Hj0JOpPU9zBUb2sjjO5XrpeSPc4bdOM2lZcm/xPquH5adNd5JSzeKbXM+b4fQeaL8T1+R9BhJRg8zV4x1ebmevCPJnXrSxccPh1UlLLOybTei6L99DswGJWEoUptvJK8nfc8epOEownV1ytTl4efJfA3Qryq5p1pRVOdSMacH6bfmdGH02Hxrw1eE4JqnJ5Wv5Xy+B9XwvimS1SElbmm9j85oYydWpiZZk4was10SPe4bj0nmukr6/v6k4V+w8Lx0MXRySs01szgxuDlRqZWrpN2S2Z87wLizp1Yxc7x5M+uxbjisPGtF6rR6nl+Rq/Lvo2ffHjSi5OSbypK2hyzpRk8+kVFaSktWd7gpeFK6b1ZoxCywcst3skeJ7Hk1Z1KcH4pVXvJp2sa8L/AKsatWnGbasuqXVnoVqUXJKbSS0a2bOOvBxnB0XZxWVRfQg5cS6k1eUYt5mnFaeG/Iz7uKjOEszjHLNJ/ebXia/fI2VoqvWpQlFKztP8mZVL1IOinaSu4y6Na/K2hR52LioU8Q55nVhTi5aayWW+nyOF4KpnUVJNwqeF7qUJatfG+h6uKjKdV5brLq5PklG//wC1/M4o1ms6lpSqJqnNaP8AmT+GqKOCdJVsNUqZXdVXFuW7s7XPOo0slBwjmyxk8r6PofSVo1FGp3UaSaqSzx9N0/N3R4jjKk++hRcVUu5Ztsz2QHNQpOCU1pracbbHIqHdNqUZU7TaSjqmnzR7VSjTpydSEnJTjFyilfK1yNGGl3OJnhq0FONR3hJ/yv8ABlRwYzK6dGE4WjONoza8Ka5PoYdxKcVGcclTk76NX5dTtxmA7qhVowlNxTdSMXyfM04LM4QTkp0ai0Uvuvy/elijRSlOm8slFRbas9U9RHIqkqdWGRN/dd0dk6WSm6jpymtVJL8beQy0qtOM80o3572Kjjq4JSjJwSl8dyfZs6ULpvpLdHb9mUHkqeG+0o7GX2SVv4jzJe7JaodHmyoVaTbcLr5E7iNVPKn5prY9F0pxso1XGXRrSRhKNaDvlhro7aI1KjzJ0cqTzyi1y5FirK0pNW5x1R1z7xPK4x/2zW/xJq/eo2fVI1KnHMsMqjvTqwfk0V0qlPSTVjpyNpWhB+admyylkV5U5X2aNdTjRGm3dq/w2Kqco2cZyj1RtkotZlFwXVEUrrWtFrzL1Bb5nUd/Uyu3ZeCXr/YOKlzjLzX9zW5Qg8s8y6XVvqjUSrKlC/jpKHnZtEVK6/h4hxfTNobqdSSXhaa6S/UzcM6vKgnfqvzNRmtfdV7K+WZhepB3lRatzsbFkovSlOHnG7RmsS0k1LNHzVzbK060pLVZkbo1JRd1DTqnqYRnGXiyp+cTfTqQntNX+ResrCtGfNxf9SNyVSLuskl6mmcXz1S5pmHeOnzaXpdF6nHZCT/lSfkzYpuNmkk/Xc44V7818DohU0V5RfqOjrp4t/fpv1R10sRB7I81VMusUvgzZGsucGXqcezSxai/dv8AA7aWIo1OUYv1PCp4vJayS8jrp4ulOzlG3nua6xcXsRqqLVpI7aFRzt4keVh5wnHwuMl6nZSnFP3X8Cs2Pbw1RxsrryPXwmItufM0atvuux34bGJPV/M554eUJePp4yVSOp852q7L4fjGFnHuYSb3V2vwPUwuKUktTteWpCz1TPHjctWXY65SbMeX2/kn2i+zv7FOpKXC+KVYNttUa7cUvifiPG+FwwVVqlhcbQinZquj+5+3fZWGKoSq0sbVw0ns1JpI/mL2i9j6iqzqVePurZ6Ktay+TZ9DOTbh5T28+jZlry8cn45JGto9DHYCWEd3VpVI3snCVzhkj52WNnt9PG9a7i5WQ5thSLcMyoCLcpBC3ICACgKlwUAAAAKQAAUAQAoAhQBAC7gAOY3AEKABSAAUiKAIABGAAIjIxRkgA2AADkBqAIUgFAAAcgABCgCApAG4uAACKAA2AAAAAQpAAIUAQoCABLgUDmUAACikARRVuZx3MUjbBG5GbWyEbH1fZbs1jsXVpYxY3B8Po3T7+tiYxaXlFXl9D5mnFXV9j9I9neDrYzE048K7FQ4tiLr+LinKVKL+LUT06se37ebblzH6fsfs27OcOxtSnCHaetxGq7J91hIyj6ZpwP6F4Tw6lw7CQpUk7JatpJv5Hx3s64PxfDYKE+LYPCYKrZfwMPF5IeSv+R98tFYx8rZ2+MZ+Lrn9VhY11ZWNjdjRUd2eaR6sq0ybe2iNbfzM5Ty6czVJ3YtWQvclyN9TBz10v8SNMmzKKMEbE/KxFRytoRvzDS5GL0II2zFy8yyZqlOwFlI1TmSU21qzmq1Lp8lzuBlKpoaJzco35cjCMnWvZtR2XK5KtaMrxWsY6u3PoBqnUvF+vzYcHVrRhHktWYU71YQkldJX9Wb6cXCS11tq0gMG70pSUbZb29DVJOFWFTo2r+V7fmdWVST002t5XMakYJLNHwSi3mQHNXj3clVu1C+SovLr9Ubc3d3jVjeN8t7cn/e6+KMp002syXdyyqXxvF/ivkaaFXLalUjKSd4ddna3ysyi0nJRnCVpTpPK3/PHlf4G6FScFmg3VpNXXN2/M0OOSblSabhZOL5x5PzTVzRSzYWvOFObVGWqjf3G9fk/owNleFJydXDTUM28HszjxL/h5pN2W8bXt6HpTlGrZThG8lo+vkebVzYVPJSlKF/di7p+n6AePi8Lg8SnKnJNrV28LR8lx7gcZJu+ZcntL9/E+1xVDDYuSnSlOjU2jdWs+n7uePxCl3cXCvTk3tnoRt/8dn8NfI1EfknGODzpZryll/qV0fK4jBypT0tJdUfrPFMPWis1KpGvTk/Dns/k1Z/DkfIcW4b3vjeGdKT2lDVP9+R1xrFfNUML38XC2p52Lw7w03GSaPbpU5YeonqtT0OJcKjxPAOrTinVir+p6pj5R57l418PVxGRbnk4zEurNRTubsdPu5yg2rp2a5o48PB1Kl2ebK/h6JPy9Th1HZtH0OESjbQ8bCeBJHqUatktTph9OeX29/CVciT5+p30sRmSjNxUFrZP93PnYY1pJJ6eRmsam7t3ud5m43B9M8SsVUhFLSO176s6oeOFK2tKLcYX+++dj57C4u8ckVZyWv8ATH4HZHFyclKnKWVWhH87XOky653Hj3aWIdB/Z4tOVVWlpsuR3xxUo3rRs4punNbbPc8TDzVDFXcs1aTuo72tsjZg8XKM6cZu8atKebTRO9/zZqMvtuGcTUWrTu4u6V9k+XzP0jgOPWKwvdyd01zPxHh+KcaalfJKnNq/WO/4a/A/RuxXEM01TlJOy3Gc8seJjeXr7CtaD02RzV5KKeXlrfodOJspZ3L0OSos6tJvLzuvofIynK+nj9xwVKU51ITlmza6dImNdrv6clDS/iudNTLJd42lDfbkjmUVNKpJZW220+SMtNKpQhDvG809Xc18OTlh1Uqx8cZNyu9tP0R1OEXBOScc3iStz3X78zWsqo1JO0lUnlSS201fpZFRplBvDzpVZLPaVFtv7uXS/wBTzp0Y1Kcc+VQak5TbtZPa3wcfkzuyuVKUqqg+8g3KT5RypN/JS+fmebxHvJUKGHUn452lNK2VNb/FJIolSSqV5Rz5JVM8U485NKy9UrGrGxWIX2ao3ByipwlHeMk9U0bFJxxcpSako2tG12nfR+uv0NmJoSlrFJ5oKSfNNbgctSjGCoyTVOq+m8vTqc+JwsakZSnmjJt2/qT3OyrGMKPdZXUjScXHTmZUYN0akJd5Gk3eMoN+BP12f0A86Pe0ZOjUkqlNrwTi7vbZo54xjCos8akFCV5qCumutvzR6bwznKULJ3l4KsJWvp9NX+JqlF944yywqRk2qdTR09P5l/dFRhOXdJTi41KLaaqN7fHp5/M1xw0aakpUHHMr3hqvWx2Rw6hUco05wbfijF6a66r8/wATXKnkUZQlOjJX8LjeEvgtvVWKjic6MYqnWhKVKWibWi/QsKU6ac8NUc6fNbteq5ndFxxLcVGm5yjrTzfg+ZolhMRh5N06mWy0jl1Xx6FGnNTrUnqo8lbVX6eRpdOUFbvLcrVP1N0sVDv3DGYecZS0byXUvPQ2KjGz7mrmT/8AHPVLzXNAcylvCu1Gyum1mXzRJUrQu1GUJbTi7x/sdDprM4Ooqc4q9p+KPz3XqYww6hOT7pU5S1vTbyv1S/uaiOKdJ05vLGbX9Orj8DKnUVTRXl8UmddSk3vGz6rVP8foaZ06E3/FjPN5NJ/lc0jX3KcrwahLpez+mhjLBZ3f6p3/AANyp0UrRlUS6Tvp+JlGjh6mkcTGT6OWqNRK45YJRu41orLrqtDZTjPLbLCa+Vzp+ztStGqr9J2/sVYeUd6VOS/pbi/zNRlzOinZKk1L+VpEdHJsqtP0V19TscZRi8spNc4VUpL5lioSSbpzp8lKjJtGpWa46dazcZVnJ9JrUyTp1Je+qcukludcqSkn/p11/ttL4o1uFC1nSaXNbo1GXPOlODzWT/qgO8lH34qS6pbG90qcEpU3NLy5GUJ02rOUZP8AqNRGmOIpPSM36NMylKT1jdeiLWhTv4qL9U73NSvG7inl53T/AFKiuUfvRXysZwlkd6cl6MfabPK0k/6luYup/NCVuqKOiGLi9JNJ+TN0K8Xtlfmmv1OFVqL97fq0ZxhTqaxqST6rYHHfCbe1R/FXOmlWy6SUJea0Z5SjODu4wq+ezOmlOFS2lSDQ6j1qNeLd4afE9KhidbSueDGMtPDGa6tanXQr/d19HqalZsfTYerTltKz6M7YTnDeOnVanzVHEzhazU4+p6eExzdlb4M0xY9/DYmStfY9jC4rMkmfM0K6lumn5Hp4asla0r+py2YTKEvHs4qisTQcbRd195XPx32jdnMdThVqU+zeE4jTs3eDcZW9EfsGGrKcbNnLxfhssVQk6E5wqW0y7nHTtuvLxqbdflPKP4N7YRoQrT+09mMTw+pqlKUqkfkpHw01vY/pz2p0O2HDJVHh8Y+71WWeHpJW9czZ+AcbxWNxU5fbqeDUr6yjCnGT/wDars779Xf3Ovx9nZz/APXzzRizZKPkYNHz7HtjEvIgMKAcyoihNiggAgCqQpAFykAFAAAoAEAAFBAACGwAFJYAUAgFuAiAUEKAsQpGAbuwRgCoBFvyAWAAAWBQIAAAQ2FwAKQgAAocgAAFgAAAAC4AAC4AciAAGgAAAIEAABSohUBSFIUCgqRqIsVqb6aNUEdWHgpzUZTUE95PZHXCMZPT4Lg6WJrxVWph42e1ebjH421+R/RHsl4TGrWpUafFliGrN4XB0pUqC834Fmfm2z8T7McP4LiMbRod1xLi2Km0o0MPBU4SfnJ62+B/Xvss7LY7hXD6SqYfB8KotKSwmHeeX/Kbtr8D142YYdrwbu5ZTGP0bhWF+yYWFO0VZbRior5I7CQjlikivQ+bb2vo4zxnGFSWU551Ffe5a03c5Z1PU16Zk6ynPWyZrfqYqWpJT/bMWukJPpqRGDnfZqxFK701A3x9TLMa4u/IyvYKrZh5lZjOVl5ga6krmpvQspeZqlNpXuQSpO3Js5K7dtWlfRLqbpTvHN5HNJ3qSqzfgitCAm1GTa2XN83+0aJzSozk3ona3XkVOUoQUr5pzzNfH+5oqyahh6aesncDrppRnSpw0jTSbsbr5U5JK7WiXqcuFbWecddLR8jqSy1Ir+WP5FFslCaWritfPmYpJzhFXW/ysZUpJtSSvnWphKyrQTTWWN3LyehUJrNB2a0bpv8AD9+pxVKrpP7RaXglna8ouz+jOtaSqxcV47P46foaXHvo1ae0lNpPq5R/ugrKtTjKcqUcrU4PJJdHt+f0OVKlj6cZJtSlFqUW7OMua+JlTfe4fDV1JqMb0566pPZ+qaOKu5UcXNrWaWdx2zLaVv3zCNaxNbB/wq0ZTpReVyd210v+pniJOMG4VHCVRXjVi7JvldbP8ScSjUdOGLwvjqQhrF6qrHo/PzNdPH4bHYGL7tulLSUXvF/qijiocR+05qOKh3WJg/F3a0fn+/qc/EFXpwlKFRVqcdWpxzPL6qz/ABaNuMpxw9WFR1LxtpVWtk+q5o0TxkKbgqtVUqjsozv4J+V3+DLEeDio5pyfdZk1dwkk1LzTX6anznEuH06sZzw86i/mSsvmtn6/U+vx6XeSS/hybfhto/NLr1XP6ngVHTqznGcYKdKVpZG1/wAlfVfvc6YpXxeJwLtJ2vbeyat8Ht8zfwup3M8ktYs9zG4akpKyvmWjlG1/RrZ/Q82WGjGpempRb3jJHq1ZcefZOvg/aN2Z+x4lcSoaUa26XJny+Do2SP3Krw6nxfhlXBV0mpx0v1PyXiHCa3CcXPD1acoOLdr816k26uXyhq2dnjWqirJHTCRojojJzSOTo3urbZkVZt2+pz5ip2DT1MPiLWgknfe/M9ahjcskk03DeS0UfRdT5qnVatZ6nbQrZadls3ov5mdMcnLLB9FhMT46s7ydatdRa+6j0MLVy1aEY2koLu9vednf6Hz9Cp4Uk7ST974anoYPGO0NtJNQ12bX9rHfHJxyxe9w6pGo23qnHNlfKz1XyaR9l2LrujjO5k28k3FN8+R8JwuSdaajdSUZwv5+HX6H2vZB/aOIqstppSdutkdp665X3x+oVJ53G92rarqc7Uq9dRv4ei5IzlPu3fS9iU55E5pWck7LyPj5+30sPTViJJyUIrwRaVrbvoctZ3/hx8Tb8T/JG1zcpZYNZk7WtzOWiu+nKUfcg8qdvelzZzbZ1qjlUvT96zy6WVlz9DllOnOEYpOcYpJvZNvf8zfiLZJ5d4wypLfzZqdFWhGTyxtaKX1f0+pUc926Veu7Z61qVPok2tbfvY1YmlD7TTg0lCF51JX5X0Xq7/idsZKVWU5pRVP3I7avRfjY4rueIqOpZppTd/LV/PRFHPW/iutbwu8X6S3f4pHVOPeU/sc5yVTJeTvrblf4kw1NQUZVI5p1aiv0V7yZz41z+3TaeWpHKk1z8rlEow7+nOFWVqtJK3wej9Tco5MNF5oQqJ2dnaL15eu5hOp3mMnUneMnC6a6NfqdCj/6RRUI1FBZm+tvL0bA4MbhpKTlKKjaKkpKVkv3+7DG0VXw8KtSnHNDwuW9ua+F/l+Fi1hJTpSnek27L7qTWj9DDFr7LTUUqiglJJweay/f4CDlq95w+UXZ907ZJ023k5215fvQ32eIjfC4unmu24P3Z+TVrfT4m2nOi0qFbNKFVJRcldX3tc1RwFN5o0r5uUea+f4GkcslKMnRxFGEJe8u7dpJdVr+htoYjE07QnNYine2e+vxFajUcoxqxjmhfK2/zM5UaWIWWcMleL3i7Zv7gYuqptWhJKDaurO3kaqlKVSlnhDvqau9HlqQ80/yMp4OnGo60Lwqy0lHb6M1qhXoVE6KpVEtUoycZr0KjV3k5pKVSNaKWjcbSh/ujz9UY1adWnFd5SWW14zi9Pg90b6kaf8AEqSw77yOrcUlfz8vgYU8mkVWcYzd1CTsm+ev7ZZRzqur/wAZKpDk5JZl+vzOhRpTinCOZdLo1zw0I3nZpbPJLX9+pFh5xi5Rlmjtdqz9NNGaiMqkVDWm3C33JwuvgYKcKrUJypQfW7j/AG+he9qxjaEpafdksy/VGtVaVduE3TjPo/3qa6jq7lpW71Tj521+O30MZzp0r541Ix5uzf6o4q2bB+OMKmTmoqSX1TQp4/D1l4cTiKE/6leJqVnjrjWp38FeCfJSVn+X4GUqSqXcqEXJ/ep1LN/M4KmeHizUqkf56btf1S/QtLEypWaprX+V2NRHVLCNK8Z16NuU4pr9DWpTbyzqQm1zlC31TMqeOpyvGeeD89PyJVjTlZxqwv0mtviajKqo4aulC/8ANGWjDrxl70H8fEannhd2lG/3k80WTOpO+ZX68jUZrcp0npCbg391PR/A1Tg09Kj+OhVUy/6iaXVao2pKovDUjL1NsuFxitU5p+TuZRrRv71n0aaOmph4rWWj6pHNOhSl96D+NiDbGV9pNetpL9SSta8qdGfnFuLNXcSjrFK3zMrVGrKK+DsSq303SqaKrOD/AJZNtGahVpu8ZQl5xsvyOKdB2u5u/NSRaWJlQklON1y5fVDq8etQxlaFr1Mq6SielSqyrJPPTk/gzxqOJjU9x38nujpjOne98r9Cys2PaoutF+OEGnvZs76U5WXdTjO33ZM8ShXdrRamvWzO/D4u71im/Pc6Sudj2KGMSdpxlB+ep6NDFWtZ6dUeJTrwnZSX5HVSlZrJKz6NFYfU4LFu68SZ7VKoqkLnx2FryurpPzTPf4fir2VzzbtffuNYZcrT2l4HDi2DnT7ypRk07Thdpeq5n80+0/2d9pcFRrVXjo8Qwm9nhad4r1bP6wlFVqbjdq/NH59234Fx2NGpU4XxmOHbTsqtFVIpm/jbfrwtct2Hjl5R/CHEaMqdZxlDK1o1kUPojgkj9X7e0+0mHxlR8a4dwniCTf8AFp08jfxWp+a46phqjbp4SWHnfZVM0fqr/U4btfjXu1bPKOBoxM5GLR567hC3IzNaVMMIEEsUAgAAKEK9wAAAF+BAUAQoAgAAcy2IUACACgIACFIBQQoAgAEYDABGRiigVFIAKAABCgCIbgoAgADYDkAAAAC4HIAxzAAAAAPgOYAAEAXAAAAlwABQgUxMvMCk5AFFKiIyiajNZwWp10NJK0cz/l6nNBHucAqYGhWU8ZPFeUMOoqT+MtvgejXOuWd+n6p7K8P2hxNSEOHcEwmEg7J1lh7zfnecrfQ/rDsfwvEYLAU3jJzqV2tXLl8Fofg3skqcW4gof5NgMNgcNH3sRiqjr1ber0R/R3CKNWlhYKriJV521layZ2+Vl44TGPHonns8q9DcwrTsrGd9DlrzbbseCR9DKuetM5216lnLM9NSPQlrUiN9dDXOaK3fVmuT6EaRyb32ClbQwcm9nYxzqF3e/mQdVOV3e/obkclCTk+h1LcoM01G9jfa5qqRsBztO5rqarKnZvmbna1jTN5U5/BeZBpqbKmuf4HJXce7m+XhSXxR1S2berbV/JdDglJ95Kbf8NJP4Wd2BlUvKuoxdoRjo/6uRoqpTyppxyO9lyV/7m7K08/3st3FdYv/ALMKqWaL1VptS62v+0BZSjh01FvKvEvM7b2rSs9GcVWmp5o3002W3mZSqSpYikpNWytevmB00JJQaV1kd16GShmkpX0lol8GYYVpuWt/E7G1JRhTS0toijTdzjFyesoK35/kaIOUsRmjvOEZWfVaP8Gba0Woxcb5Yyenqzmq11SrwzLwRSv8lcIk1GjKtTppZXUcmut1f9Tl4hTcoQxFO0kkmnzs9H9LP4HRUusQqbWsldeqkrfjL5nFVvPh04xbh3NSUNOVnoFZwrOE8iSyOLdl1PMlSh9irYig7QU3JKPJ8zqlXpyxf2ep4ZSpOV/NNHJC2GxNeDk3SxGrXJNr8yo1rExq0J05RinHx5X0fNep5eJpyoRlCGSvhqj0hU1SXTyOd4mrhlUlG7ngajhJb5qT3Xw0fzMamJ76lUy5KtGUXeLLEYKvDFUXg6sZU61NXgqr1yrpLml1PFxdSVKrGrODdSHhco726PqaeJYieAxFOtTqyWFk7rO792/Xk/PZ8zqxdOWPwsasMve5df5ZL9H9DcSuSpVXhsoyoz+7yb8uhprwjKGuZKK8M97eT8jlzzpQn3qc6Tfii94vp6mylinSaUnKrSl7s1uvXqdsK55Rtws6kLN/CUdUzwe3HD8+HjjI5ek1JXT8z3YOEnmpTTfOK5nRUpUsZhZ0asc8JKzTPZh9zjx5ftvX4vVqRTdtDV3uZnp9p+Cy4Xi52uqbfhf5HiKpl3Z49ksvK9mFlnXWpWGbmc8aq6mxSzHOVrjfGWpup1XG2uxzJmaZuHHowxTVJ5ZO7eX57no4Wtk8TesVdI8OlPxR6J3OyjWeVtPVnTHJzyxfR8Oxrg5yUm25NL5r9D9N9nkHKcZPkfkfDc06igtdj9q7FYb7LgFNrdHoufMLXDx7lx9ndVKknL3U9F5llUyzbv4pLc0U60Ywcnq1r6mDm3aTbk3qfKr3xjUbSlTpvxSdr9FzM6GSjCy1jBbPds1Z1CDktWtF5tllbuVTcndvV9SKxpy7xSdm5TkkvQeGpJu/8OPhb9N/rY116/dWyvLdZUuiLK1Okr+GlBZpP8PzA1TvOzktF/FkuvRfV/I1UKaqqrOb99ycW93FNJ/NJL4lq1HDCTrffqtRivN6JfUzpK1OMm1pmikuei0+dio5pV3OnGd/9S+i5apfkze8Mp4qeJy3Shmavz6mjDUVUnQhLSMV3kn0Sei+p0QWedWSlvFQ35gaKVKNWnGcvDKUWtd1Z3MEpNRSupQfiTf3ZK5scZKrSi9YzThN9HyZowtTva9eMr5lGyfW37+oVxTSqU5U5axnB5JLVaar5HVThVxGCw6lJO9PJdfzLVNP0OVNUcRGDg4wavH+hvn8zbNSwsadWkpd06qzQW3n+K+RYiYWtGvRdGrJRlCWVu+1n9DdTk5yd4XlHwzW0k+Ul1VjXWor7VHERtlqxtO2j8pfhf0MKcpTjCea7Xgdl06lR04ihKovDaT3s9Jepy3hrCutYvK9ORurVJUqsO8bdOWkXzizbWp9/CNVWlbRtb+jA5a9KrGKTiqlLTLLdwNNbDPOpOToVOVSn7svVGxxrUdKc52Wqi+a6G2hi41qdpJytun70fJoDmi5O8a0Gm1ZVIeKL/Q1zowhFSUFOVleNtJedzurU6co95CTX9cXbTzNcYOrNtVIuetp2speT6MsHPKMan8XCw8SXioy5lowpzUZ0pOlJ6SjyTMpwvNxcJRrR17u9nJdU+YVJTbrRzS5SsrSX+5G0aa9Pu7/AGrDwcd1Wot6epz1OG0MVC9HEKS6OR101SrycKddOf8AJJ5WjVUwKo3fdSg395bfFGkc9OhjcJJx7qNSPTMvoY18FRxLeem6E97uNkdMa06LjBtNPk/FF/oboToy0bnRaWq96L+ZYzXk/wCXV6GtRZ6fKcbNGxUKijr3c0/u1Fv8T1JThh3dyUU9ppaM1TVGSX/jk9pQ1jL4Gkry6lKVNWVBxtyvdfB8iU6tOosllf8AlkrM7qkpUneUFUivvU3+KNM6VGvqnd9Ho0blZck41aLzU5zj5aWMFi4T0q0k3za8LOrSl4c81/TUVzTWcZLWlGov6XqjUrLGNSF705uPky+NeKLXyNFqDekp030kixzRd41k/Q11OOqOLkvDKLi/J3RKlSU7+H4pHNKdaWqnCXqjDvasXeV0vIvU4zcpJ2u16MzinPV1Xf1Zzyqwls3fzMVKLepnquuVGc//ACadb7GqVDE003GvGS5qSTMO9cfdkpIn2iNnmjr5aEVtp1HFpTUVzvHQ9ChWlayqZvjZnlQrXeivy01N0Jq97OIlOPZp1pXupa+aOuni5rRtfKx49HEPZSjL1O2nVlJWyX9DcrFj2cNjG3ZycXyselRxVrZrPzR85Sm+V/R7no0KuayldM6SuVj6LD107NO/0Z62CxMoNWd0fK0KmXZ/U9XC4pvS+qLZ1h9xgcYqkUuZlxKlOthp91GMp20TdkzwMBjbNXdj6LD1o1obnj2YeGXlHSXynjX82+1jgaxLrf5rwOo1ratRXu/+3f5H838a4VTwlabwss9FPa7bXqrH+gHbPgk+IYGc6GHjUqpaJOzZ/KXtM4fLCSqxx3AOJYeX/wB6lZxl6tbnrvjuw646cstefi/FmjW0dWIVNVH3cZRj0luaJI+blOPqRrD2KNjDSFI9wZVQiFIKQAAxsGAoCF3QAAAUAXAEKRgCkAAAoAAAANwAA5gAQpAIwGACKRGSCAAuFUAgFBABSDYAUgGoAC4AIpAAuAAAHIXAXA5C4AAACF9CAOQBAKQCwFBChFsAUojHINXBYKjOJgjZFGozW6mm7JK76H2XY7snicfiY1a+GoRpp74yqqVNeb+8/gj4+ldO6dn1PpezXC/80xUXjMfSwmFi1nrV5Nr0S3fwPXpn28+68j+rPZw+E4WnQwEeKYbiOIha9Dh1JRpQ9X+p+04dfwo2ioabdD8u9lHAeH0OFUPstCrTw0EsjdFUY1H1S3l6s/VaayxSWxj5eX3xy+Jj7pUklE8+vUu7cjrxEtDz6rinpds83qPZ7rXtq7GE58ySbbu3oa5Sb1MNxZT5t2NUp30+pjKV76muUtNtCKyzX5mFWoo2jvYxlNW12WvqaXJ1JeQHfg3eOZ7tncvxOLDNRikreR2Q8SRRsilY11FobeRqluBzzVtEctV2jbklc65qzsctXSLfNsg0VYN03FPxS5nFJqpSnK3hVl/xen5HdJ5ZddLHGo2jKC18LSXVrX8wI3apO7vTdNSVt0SulJJuTs3a65GNJqUou+soJ5Xuk3+t/mSTcFGnJ+Cq3DXry+hRspvNB5oqM0rafiV3n4JpNNaPmYwUqkZau6Vn5tfmZOoq0I05RalHnbcDRRrPCOEHd3mlfyPSp1FUUkvgeZV1g4yTeUxp45YZ3crxVld8wO6cnKVOS9ze31/JHmY2WTAVajekYZ0/LLH9DtVRdxCz2jb4bHFj7Swsocu6UPg0l+QFxNXO0m9cu662RyVMT9llWhNZlUV7eZW1OlCom5XqRXwsr/izz8bi4171ISukvjdL/sDDiT7rFwkpq6alB83dWa+Ohojio1KcYvTK7xvvlvp8ma8TVzVcPmV1BqOvJp/pY8+eNUIqpLR0ZOFRdE3b9GUaKrjS4vUlGTtiPDJcs3J/vkzy1jHgMVUjCH8JvJOm9oP9Do4xOVPE0pNtUqjdJyT2b1izkrVY46msRJSjiaUnRxEYrnzbXNPf19TSLiHQxUI4eU8kK2uHrPZSf3Jeuqfp5Hm8Nr1+HVqlFrIozcJ4eWuV+Xky4+cOH41YLFwTw+Lp95Td9HLmr+dk0+tvM14/AVKtCFahUcsVhkm7v/Vp8n6fg0aiOrF5IQnXjF1MNJ+LnKn+sfwPJxSqYT+PhJxr4aXicHvHzRhg+MtzeaSi9YzTXu+f6nLjK6oV5KpHLTlvKn9x/mmdcXOu2hiadePeU3kktWuZ6WHxWZeJq/Vcz5Wk5UK2aMm4y1jJbHo4LGRzZk7we66M9WvJ59mLx+32FcoLEUG4y2ceUj84lJyb8OVrdH6r2nprEYKatmTV7dT8xxFBxqPXMr6SOPyZ99ddHrjCnudUNjTCk+ZvVkeWV3bImXkYxdzNROsrLOJ1UdbLmc8ItuyPY4Tw2eKrRjGLbbN4/bOT6Hshwx4vFwutEz9l4fTjh6EKa0tbQ+T7McHhw6jFyVpc/I+njW3tuTdn9eMZ14ffa9F1brLHW+5k6l3v4VzOGFaMU29WHiHmXlqeV3dcZ2mo3T10t1DxKlVbj7sNLtczjdSVKDal/EkrX5JFg1ljSTvfV68gddainHvp653lhHy6nPjK8qqVJXam0rdf3oZVqzcakoauEcq15v8Af1MMOmqve3V6a8N/5ub+pBlj5qjFyTUo4eOWPR1H/wBv6mymnSwtKm5eLfNzbaX5s4sWlKlRpK/8WWWy5X1l9F9TpxdTLF2/8Wt+st7/AFKJmjBVKcLprK79FbRfRFzZMOp3UbTi3fm7/wBmLK9Wo/du1brsvyZjODxNKp4b5o2t0aV/zA2V5y1la2ma/Janl0KjpY6UU7pSs/O/7TPQwk3Uw3dzd3KLs3zsefXpNTlL+eCjfo1/0BvdGNWsozTScZbdbXv9TGMpVML3L1rUu7k3ylbS/wAbs3QefGU4bPI3bra+nyZyRcoUpP8A8lCTj/uSakvp+BRniKmanDEUrZ6Us2VvScZa2f1XwOaqlRxFSWHk5RaVZRv92X5pnW4xVZU3pTm5RjzvF+JL11bXxNWAlCUo4evZyaahN6Xd7OJRuVeli8MpyWzSnpsuTMfFhFmUvBbV8mabLCV1CTSTeXM1uv1/uYqU8M+7y5qfnsr/AP7WEdXe50o1IX3aa5+n6GithY4qKqUpOFeK0lHmjQpSoL+E89Fu6UnfL5HXJ0mlXSdJzt4n7twOani6mdwqRSqK+ZW38y4VvPeOSpGTfu6O3p1N2Lw0ajTlLLUvpOK1X6nnVoRwlSHfXinp3tPaD6tb2/AsR6VWUa0Foo1IaXa1V+vkaIV33kYybpVVtrfP6PmvJmNTGukoQxqWV/6eIjp82YV6TlDLKMXppJKy8rrl6o0jZjMP9os54f8AiR95pWua8PVrQi40KtSWXelU3Xo+ZIyrUYUqsakozfhcZyv+0bq044hpTiqFa14zjqjUHJOvRxNRxco0q3OMllfyJOjjKSvFRrQXLmvRmdStWg1TxtCNSL2m1dP0fIkHGnJqmpNdL2sajNMPiqcm43nSnzi1f5oYnB1IQ7yEYwg7PNDVX9C1XTxLyXTqR+7UjlnH5f3JCOXw3dOT5p7/AJP8TUSuV13Tt9pjZPapHRP9PiYzwspePD1n1yy2Z093UoOTnTVWnLdwf4xexqWBoVk6mBxbgr2dOWyf5Goy0faJ0/BXpZrcjTUeFqNqE5UZdJHTWWIpeGvTVaK5rc55wpVI31t0a2NsuepTrRV041I25HJOtTUrSi16cjs7iVm6LjJ8tTlq4iSvHE0NudvzKCqUZbOS+Jm4pLWSa8zlth6n+nO3k2ZJSjdJya9Ljo3OOn83oS9no8r8zXmp83KD6rYyvPeMo1F8mBs7yqlrTU0SVeLspQlTfmtDRKpUXuKz+hPt7j4a1J/Ag3t63STv8Aq1VPSEvic+eM05UZa9OnwLCvLZNoiu2GJWirUmv6lod1GpUilKlVzLz1PH76cV4oqS6o205uPioya8iypY9+njZXXeRXqd9DFp2SfzPnqHEG3lqwXqjupVI3vTllfR8zpK52PoaWKmt0pL6npYaqqiTi1f1Pm6GKlJKLglJfX0PQwtbNKylrzi1qdJXKx9Tg8TKEkpXXmfR8Oxd7a3Pi8JiMtlJtX6nu8PrqMk4yGePYy+xlGOJouMtU0fk/tI7Byx1OpVwfGamAk+U5Xg/g9D9PwOIzRV2YcZ4dT4hhKlOVOnO6taa0PLqzuvLjWzHynlPb+GO23YXjOGrTlUxOAxSvpUjKEG/qfn+MwFfByy1opekk/wP6L9qns1xMJ1a1LhcqcW7qpQ8UX82fgHF+FYrh1SUa9CtTs7XlBpM6/J1Sfujr8bb5fVryGicjOWpg0fPr2pzBGDKqAgZFuDEoC4AAAAKqBDIAGLgAAABCgBYAACkKBAABSWKAIANgIwABijIiKgKAAKAQCkuCAUEKAACAAFAnID0AAAAAQoAWAApNSkYAhdibgNiFAAhQBA9ygAikKVABgsRUbYampG2BvFmumglmV20udld/I/U/ZnwyrjMdRqcK4XhYShJJ8Q4k41Mj/ojLwRfwbPzHATcK8WqUazvpCTaTfna34n9Wexbs5hcFg8JxTi+IjiMZUjelCdNKnRXSnb3v8Ajoe3RyTteL5OVk+n7P2P4PWwGCp1MXip4vETis1WT0+C5L0SPpdkcXDsVRxEL0PFFfeS0Z2t6Hi2ZXLL7ejRjJh9OXEvRnn1JJM7MVJLl8zz6s0r3M3064sZy01ZonN+gnPqapS6LUw6JKfRerNUpNXvtyX6llNLS92apzty3ATk5NLX4GEJPPZRur2uLpxb3v1InfVWS5aaEHoYeVrJPV6I9KnpZLkeRh55dm993oenRldp8rFHVbQ1zjrY3R1RhUW7A46nOTOeorX525HXUV0zlqPxX87IDiqScptP+bIvkc9aTjmmt4O6+dl+B0XXeJLeLztfM5qyzKcb2eV3fkmmBrlGDdZPeNVOnZbRdn9GjCpPvISjNXjKUZRa5PT8HcixF8LiZzWWdKrKNvL3osteiqtSSWsai0adrX/aAsZy7qUbtVIre266mdOo6kIyp2zPTbS/mcCxUlgIYipK1WjPJJ7eRlGp3bnCUnKEvEmt7PZr0A6pVqdSUoSjkqLkjzsfSeVyVrfNP9GdFTEuFem66vGS8NaP4M0Yis6kZqnONRrVxvaXw/R/MqOOhxaVGpCnV0jJ5U77HY8RGrlSlonb1s3+h8/xFqTcllu9HK1n6M8+jxerg5Rd7xVTNe+ltb/iQfUVJulhION7uWZfCV/wf0PHqNwTzeHWWvw/sdVTFU8TgqazbNfT9o5cbNtRjHmop9LPQo5OIVlGnnb1cVL5WueVi6yo4ytn/wBOrFqXrbQ6MbJ/5fWj95Rbh6HncQqxl3icbqpCEtfJWZYMMY3isHXwrbbpZZwtu42vF/DU8KOPqYbiMa9s0K1O1WNnZ6eJfLVfA9HvlTqOErudOlKLadrr3o/VHg4qbWITpTuo5Zwbez3V/hdGketxfDvinZ6VCE1Wq4Kcu6mt3G6sr+f5rkzycBxWvVwVKvQknXo/dlpdPSSfq7JrzTM8LxOGB4nGT8OGxdNRnFeJZbW+a2/4s8uqqmCxdfK05Rk1VjHVST+8vKUXf/osGeLnTxdR4nDRdKpf+JSfJ/ocVfiLtGMn4LZU/wCXyZni8Tly11fvqcrSklpUj/dWZx4+KclWj/p1dVbZPodIxW3D1Z02oP3b3S5M7KNTLU3sn1PFoYnI+7k/9rO+FTOktny/Q64XjnlHo4mo6mGnTk27bNnw+Mw67+Tjtc+rlXtFp6Ox4joxqY+1rqUtka2/cTX9V5X2WfmFhpdD7yj2To1knCq46bNHRDsPm/8AMvkeW48d+vgIYWS5HVRwFSo9Is/QsL2GoKV602/JHr4Ls7gcM0401K3NllkSvguF9mMTi5xSptJ8z9A4H2docLipySlU6np04U6UEoRjH4cjLvVEXZ+ITH+XXSm0rbO9zcq1v7nnqq3pcvfnJp6Ua+W7f1M4V0lvdvc8vvvMy793S11CvS73vH4n4Y6vz8jbSq3Tm9ObfkebGpm0ltuzZ9ocp5dLR1f6BHqqs1SyWtKXitbYUJznRSj71SVlpy6nnxrOSbb8Und67I6MDWjLPVbtGEbL05/MDstGWIUou0cNTfxb/aMKqajTp28VTVp8m3r+K+Roo1Zd4ot61JZp2+i/fQyxFdKq6l7pPLH0/dyK3Vp5F4X4YSWj56f9mylVShCWt5K6/A4qtZOlRdS6dSp3jVtlq/0+Zvp3jTcpa5YqPpzKMMFfPFSsnebvfRaGmpOElTblmUbNpcntf5NEwlZZ1K7VNRlnfLVEwqbwkYWzSlHOn5L/ALYG6rKVDFUKkrNu+vK+m/75GqspU6VWtC7pS/iJbuyvdetnJf8AE1qs62BqRnK1XD1L9br/AKZtwM1Xq1cPJpqU5KN3tK234gYqrGthe8pNuVO001u1vovK9/jYkZ4evOhU275tTjs4SfT98jh4fXeElQo1fCpXad/dak1+FvgzPHwlgcQqjismk1Lpyf5MqOiCqYlVsNiFHvKSu7/fXKRrdKpGmpRco5VZu98n9jPFuVStF05pyqRzUnbRvnExwOJhiKtWlOklVk3GpSl4cytrYDX3jUu/go3elalunb7yMnWWCqOFk8NV1s3fJf8AL8DRSvh67wzk+6qX7qa/C/UzjfEU2m2qkLJvJy66FHRO9GM4ShLuo6uK1cU+a6oRVOdCK72FalZ5asHeUPKS5r9s006rUZKcFSqU3ZST0a6ry5+XpoacYqvDKyxOGWalU8UqW1/Tp++YRm6dTDJ0HknFxzd17yqR6x/T8RhqlHDKOSu44aekLyuoPon+TN9LFYfE0ISSc6MvFBXtKm3vZ/v4PeVMLhY95UnacZpOdTlb/wD2R5f7lp6GoiYmNaEY5suX/wAdem24y8muRrp1KWKTg5wp1Y707aT80/36mFJvAqf2eUq2H+/TbvKmvzXT8RVo4fF04VV3sY38FaGrg/Pn+ZqI5lXhRnUo1O/Si/FTn78fNdUZ04Kur4bEQxUF/wCN+GpH0v8Ag/mZuWIc40MVSjiWlenWgss0vLqaa2Fp4m7dCWeOuanpJebX5rXqjSLOniowv3Xe048pX8P5xf0M6WLc24xdp31pVlq108zkisXq8PiasqkNE07u3mufqn8tjZLjE4wVPiWDjOn7vexSa+K/6ZpHS8sm7Z8PNb31j6eXxRor0205VacJxf34aMz+y0qkI1MFiXBW8N5ZoenU1KVehU7mtBwqPaUfdf78jUZsKXeJWoV+8gv/AB1PeXoaakMRCblKkpLnZWaGIlKnUy1qboz5TWzNkMZUistVNw5TSv8A9G2XM5Upf6kZUpdbWRhWpS0kqt11a3+J1yjOavBxmnql+hxVp93JxlRnBdY7fIqOKthqc75sifJp2ZpVGpTdozb9Vc7JOhNW0T/qVjTOEI6+L4aocVqz6+JWfVFUbeKOq9TCdVQfiinHqmWKUvFB/FaNEFcpLxJXXVbowlUjNWzLzUtvmSdSUHebdv5uaMJeJ3Tu+q0f9yKwl3lN5oXT5We4+1Kf+pFxkvv2NM5yg3b5bEhjY7VItrrsyK7oVXBLNrF7NG+FZQ927T6HDTkl4qLTjzj0N0K0YeK2VP4r+wHo069Oek7X89zsozSsouLT5XPMhUjLVOKfK+qZvhUj7k1kvt0fobxrFj2qOJXuyun0kejh8TGUrSd/N7o+foVZWytqcekvyZ2U3OPip3f9L3X6nWVysfV4eu5JJ/rc9LB4lRmtWmfJYHiCckrpPpc9/C1lUSu2vM6S9c7H3HC8VdI+gpqGIpOMldNHwvDcTOm0r39D6vh2LzJann36/wAxcLy/b4nt92PqOjUrYTiuP4ffd071Kfxi76fA/mHt92S4jh6lStLA4biad39owsJRfrKMXZH9yYmhHGYeUHbxLmrn4L7X/ZnxrE4epieztGpTxEW23hKmr9Y7v6m9W6Z4XDL253HLXnLPT+QK9GdOpKM4Sg0/dkmrHO0fRdoo9oMDVnheLvGQkm041otfifPyR4M8eV9PDLs6wIysjOVdC5SBEAIAgoAApAF5hVAAF2BCgAABCgAAAAKAABCgCMBALgEAPcBgDFGSMUZICgAAUgQAAAAAABABblIFYAUjAAMpAIUMgFv1FyFAAcgBGNQS4Au5CgAwAAIUIoCKURgjLuUVGyJqRsgzeLFfQdncVT4biI4qrUpU2neMu6VWov8AbGXhT85fA/W+w/bjG8Vx6oxrV+HYJWderGTrYvE9FKb1t5LLE/FeE8PxfFcXDC4OlKrVlyj+L6I/d/ZPh+AcAx9KGOxlTinE4O8cLw+nmhSl5z2lL0Tt1Pdot5x4vkyf8v6i7JTqVeG0pzo16V4qyrPx280tF8D3ZaI8Tsxja+Lw16uCeEjyhKeaf/LzPaq+6zw7P63fT9YPOxU3rqedUlr5nVi5NSaPPnK2xnJ3xST1u39TTUqPZXXmZSfNuxpnLS99PMw2mrv+ZoqVFFvRyZlKo7WW3NmmVk9dX0AavxVJeltvgYSr2aTu7cjGVTM29315I451VOold5OX9T/QI9WhXcmnv01+p7OGrLLG23LzPmKVdLR6RXPqetgsQ5LV2T5dEB9FRmnElV6tPY56FbRWOiq8yugrnqPfyOOTvr01Omq7Zjkm1ZPm7gctS8ajaV7zjE0VY2lUjJXv4VbndG1yzTm9rVF9EcmJrWqSV7Ja/BPR/X6BHPGcK81Co0/tdFOXRtK1/ovmYUnKeFdCUvHQ8El6bP8ABmnEpUcfhJpO0KUo6dc0fyQpuccROLspvNC/J2f/AF8wFe+KpVkm4r/yR9Vv8zDDVZSwmrWejrqtfMxhVhUpLFQ0WS0ovye3wOd1O6qPu5X1zLo0wOl1VClKMvFSk7rS+TzXkcWIlTlCNWMsuXRTho4/qiLF/ZqUJOL7pNwmr3cOhxYmHc5cVhajyfegvdZRrxkq85ty7vERltODyz+HX0PEx1O05Xgrt6P3ZfFczvxEqdWEnTvRktZRWln16fkzhrVJTjkr5r8qkNVL1T2KOejxOph0oytZNWtfy019D0sNxOGLz2mnGKcb+dz5/FJ2cqVWDXppc82hja+AjUi9nLNZPdgfU8Qn/F8PuONmuSPHxs+7oYeonzlTl5mynxGGIoxc5XzRUbX5nJiqyr4dwTV08yT6lRoxFTvMW5bOpBTXp+7nzveN5lHd02reaV0elicXklh5K6s5RfxuvzPMrvJiZ26Zo/v4lGjE1FGjSrrxRpzeZf0t2a/fU1VsQniO6crzyrupvRPnb0v8riDzKrQ5Tjp6tfqkzz8RN1qNJ7SgrfG7KN2JkskVtFrw8rW5fijlp1XZ0G7xk80b9TbOq6tCMnvs/NnJUunbk9jUZrXVcoz0ummd2Gq5opPRP6M4qs3NqT32ZlTqWV18UdMWa761VuOr1XM1cPpd7jqdtsxpc3Jbnr8CwyT72XI33rHp9VQllcV0R6FKvbmeLTranTGvors4Z+3XH09hYh9Squ1zPMhX/dzNYi70t8zDT0e/8wq6uef3/mFX6EHf3zSst2WNV6O5wd+o67t8iQru929yD0/tFnuZ06yXi3PMVbz0NtOs5O7ZeD0o1s7veyXmZ/alFabvY83v+SdlzZlSq56qd9APTjNvLTv72sn5HTWxqpQjQp6NtXPK+1RptzWr5IYet/E76bu9o+bIPawks2MUE2lTh4r/AMz/AEX5mcKyxFWtV/8AHFWj6X/F2PNjWdOjUWZxcnZy5vr+ZvVVRhSopNZoqrJdF91fmB04mtJ0u+vs9F5ftI7ZVMmDq1LrM4ZrP5fgebXfeSpUIv3mldckbsdXj3UmvdlJU1bpaxRjRmo4Ou5WSm7NdDowcf4VGEn7rs1ztr+pxp24ZVdn4bPX6HRhJ5quF10nB/PcDXGXd4ilVfuVkoVF0fJv4afAks2Ex9VU5XbVOuo8rq6fzS+pjUm4YqVK13ntl5W1t9TKtNTo0cXCV80XD1V72/EKx4vHI6demnOn3ienNSX6x+Zuk4Y3COjKXd1INKV1dOLX6/mYUKka0JYSrZynHNT9U0mvon8WaqlT7Lio1ZXdOtFU52esZ30f1v8AAIylFVcHKhd1alNZ6bfNL8+XxNVT+JOjUg/FUjnpVL2d1y9TB1HTxLpqTjb+LTa+q/AzjD7VhsQqcUqlGaqpcoy5/BlG+daliaN5QeWovFZawn/OvzRohGpiKcZN5MfQ+/TdlWj5W/DyJSywccRS9yp7y/l01NmIpKnhm1Lw2U6dRP3WtU/S+jKiUsZGvK0lFVUruOV2qxX4SXU2YbEQdN0al50W7vMvHSb525r0OelL7bTpVLpYmEvGvPkv0fPYwaVF5tVQbSlFe9Ql1j1i+nIDKpQXDq0lZVsNX8TUXs+q6hfaaNSFfDYjvsO1ZOOk6f7+vMxpyjXX2fExcamtqi0zW5rz/exoTlg6ycpJqpp3ifhn6/yyNRK3yx+HlilQxKVGtHWE4/w7p84vb4O68jLF4SrRh3tGrOEpO3epWTX9S2LisLVx1C9KNOc4bQqLV/H8ziwHFYYWf2eq5YWS8MqctYP4cjSHcyqQ+z98oVHtQqLwTfWPR+nyMnLFUf8AUjVlkWkk/wCLD/8ANDiGHpKKeSPdzeybcX6dPyNdCvioXofaO8jFXpuqr2XT+/zKhLJjrOpUtUfuVqLyZvjyfkzW/t+HetaOJg/DmaSn6MzhHD4qVSEJvC4prx05q2b4cy16FenpVopqySlF3Ul59PwKjThsZGhUlGVFwvvkeV/Lb97nXPiVGnTUa2WtQlzSs4+q5HmyjKbccnfQT2k7Sg/Xc6aU3Km4vu6q/lqO0vn+ZqJXbGFGVK9Gbq0Zfck02vS+5zVMK4fxMLNJfy30/scUaE6VScsDKUZfeoVNL/r6o6Kdd1NZZqVTZ339H1R0jFHnm3mbp1eaWl/hz+AeIzeCvF66bXRtk2o2nl9Hqvh0NcnG2WWnrqvgzXEc9XCxf+nO66M450HHVX/4ux3VISirx8XlfX+5yVarfvRuur3HEcdWDfJet9Tn7yVOTyyv5M7JuE9pOL6M5atJRf6EXqzqSazZnH1Rpc5dIyXRaGSnk00cTGo4b2a80ZajCVSnOycn6T3RpeS9m7euqfxLUlzaVSP1NbnTa0bSIram4NOLszdDEtNqcbPquRzKbgvElKHVGSa0cZNr8CK76dTK04WcXyR206qksr09djyVPa3hfXkdlCsqiyy0kuj1Nxmx30c0ZeF5X5O6Z6mGrpWU/DLryPEjKULXd1yaOqlXeivHyvzNysWPe/hyku8jb+taNHp4KrUopWfeRXTc+dwuMcVkns+TPUwlTJJOE8vlyOmNcso+uwGKpzs4zs+lz6HAY5xtd3PicPWlpL3l1R7mBxrsr2a6nTnY5en6DgcXGrFK5y9oeDYXieEm6kKqnldp0ZuE18UeXw3GpNWZ9Hh68asEtzw7MLry8o6S+U8a/lX2pcCeGlVlHtRxKCV//T42iqy+Dkk/xP5+4pShGrO2Jw1Wz3hSyX+h/e/tE7K1OMYKoqOE4fjE1d0cTFq/o0fyX7QOwuE4ZiaksRwjHcLndvNRmq9F+mzR6dnNuHlizoy8MvHJ+UNGLR04qhTozapVlVXXK1+Jzs+ZlOPpSsQVkMNAAIAAsAKLFQVC3AtcC3A5EAu4AAAABuAAFxcEAoAAAhQBCke4EYDACxURFAu4BAKByAADcAAAAZCkAfEAagUAAAAAAAAAACAgF3JYpABSAC7EKQAUC4RRcAojBSFFM4swMo7m4zXq8MxNaMXQozVGNTSpO9rro/I/bfY7hK+KxSwHZuhN1p//AN1xSstKS6U4/m9T8P4XhlisRGNSp3dCLvUnyij969nPbOr3UeFcAwcMDwykrVK09KlZ85SlyXke3R6eL5PeP6l7NcOocJ4fSwlGrKq4rx1JyzSnLm2z1qnus+Q7B42pxDBRrU3OWHjoqklZVH1V+XmfXVW8jsePZOZcddGXcHjY2VmzzZzsm3ZI7cdK0nc8qtNuV3t0MZvRizcsyv8AiaqsrK+76EdS3PX8DVKqkm1/2YaYVKjjpo5eWyNLldKPJ/Nhu92zW2oxdR+nr5AYVZSl4UvB+P8AY5KuZfw4e895vaJurVo5XJtt7aP6I4qtTL71lHdK+rA205pTjFNuMXu+b82elhcZeSSd76LzPAqZ6jWa/W21jbQxapSet9bJp7vovJAfbYbFK2j8j1KVVTprqfE4DiClK8pN8lbmfQ4THJNJyu+gHZiZZb+ZxVpf6fT/AKOvFPvKLaZ5FStZqm37viA2KSU5J23u/meVVm5WT2lF5vSz/U7J1lnbvz0Z53eLJF391K/mr/2KNNet32EhVm8sr5L+rWvzQ4jL+Gq8I6SSnbndcvlf6HJiVL/LnSv/ABFCUb/1K7R0Ua0cRhaMl7lampLrsBzrELD4hRdu5rxzxfR21XyZyYmvKnTaUmp4eSyq28Hsaqk8uDcZeJ4eT+RhUrKFNtq942uvvR3XyHDrf9rpYqnUqRsm1acXszxoY18OxroOrKdGe0ZbxX52MKGKlha0lK8oPwyflyaNPHMNDFUmlPxxWZTjuujRR1YusqU8sknCWqa+76HBUrvuW4tVqa/l3j8DmwmOnjMO6GJsqsVaT81tJfvocVXEuhibyfdSvbMtm/Mo2YipQqtyjkU3pmjpdeh5eOi9XHVJeh04v+InUhCLk/E430foeZPEQldWlF39yTuvgODhqY+pQjli2tbnTgeMQxMlCb1d0/WxyYnuJXjKMk+h5NaEqFRTpt6O+hUe7xC8lTknqpP4HHiZ6wqLnG3yuca4m5wUJvxPb1M3XVSi4x15r53AwlZVbp2bjb5LQ45apy2Tlquh01ZfeXKzNNvFONtJIDSkleEtnt+/3uaKl9ntyfQ65xuk0aJ6eHk9UXo5qr0Wvl8TndbLK2xnXbTdtjVSoyr1lodJWK78JTnXqRir7n1FCKw1FQW55/DcJHC088/e5HT32aVzplfGMSdrthUfU3RrNeZ58ajtozbGrpa553Z6EazL39jh719dTJVH8QO6Nd9TLv8AocKlcveNvTZDg7O9131Mo1ruyenU4VUSvroZRq2euhEd6q3fl+LNn2hxjZM81V+b0Nkaqsm3p0Cu+NXw3b0NvfqMTy/tGeW9orkZxrZ3rz/AcHfTquo3KTtFbHVQqSq1Y8ktl0PNVRZU+XJdTbSxHcT/AKrWXqOD1/tEKmIyyf8ACp7/ANT5/mjbhcQ8Ri51JPWTt8LHkRrZIWWsnol1b3Z2YKvGhmu72pvXzA9SliVB4jFS+74ILz/diuTlQhSz/wCm0pPrJu7OFzvOjhn9z+JPzk9bfUjxDUHbnNyv5tge05xngMTld1OSS8rGvA1Mv2W7Tbr2TfocFOv/AP02UbtJtq5shVUqdJ7KFVeqA68RK3GJQb0klOPrGVn+RjO9PA4ijNt93UzR+d0/l+I4hpj4PZ+JRfS9mY1//UU66T1lCDXmpK6fzTXxAzxkan2WnUi13lKalH02/G/0NeLmuI8PVWmstZJuS6O+/wA7/M15nXwTi7xktIy5qWjT+g4dUjCTT8Nm1JLkno/35AWrLv8AF0lDwylBVFFea1RswFbu6rxEY6xbpVY9Uv7HnY9zw3EaMvdVJuMZPZ87HfWqQoVvtkVenUajVXR7XAxxsZ4CrKth3ejmUpR6pnThcbCanh3TXd2z09bpxe6+BcXOKjFSUZQfgv8AzLp+h5mSVGmlRldwlmg+TRRnRozwuIVKE70pXjSqPdc8kvxTOiLqxjKlWjadOKk1aza5P9+aNbcquG+2xu6W1SkuST1t5q915GNWvOisNi3F1YQvFyWssj/FLoVG5yzKOVKpFK+ulnyT6epzVYyrSnGnVzZtcs1pLyaMsRGVlXwklJ2uoLarF8v0+KNdSphK85pt05NJ2mtvO5plcBiauGrPD1lLJtC+8H0v06G3ic6demsRWoqtRXhdamvFB9JIwT+0/wAGU139HSKlpmX5oYbGZ5VMtNLERjarRl/5I/r+JYNVGkq1B0aFWlorwi9VNfkaM7hUjCpCVCvDVJu8Zej5GOJ4fRxVvstR0JvxwjfR/wC1/kc08dioL7LxCk5uN8re79GVHo4ucMZTi69JuKVo14e/TkuTXNGWElVcG6dXWN4vXRnPhKznDNSbr027Sje04+XmZ973UlJp+JWjNLfykjSMq8/Eqigk3o0na/wMaVOninejUyVudOezNk40cVeLkoT5Tjt8TiqqdGoqWJWSe8Ksdn+pYjbiIVKTtKnJ25c16MkMT3yyyee3OStJGyHEJ2VOulJLTNumjnxFKnOTqUZZJdHszcZo4yj/AKVTTnGWyMFipU/DUTUfLVGKr3eWd4zW6a/dzJVU42aTW11qbjLoUlJJrVcnHU11KCqaxab6bCEaUtYyyPqtjKopRSclmX8yNMvNxNNwXig0vmccpRatCpr0Z69VKon4tPQ8vE4RatZX9CVY5JVGnqteqNUqziyzoyWza9TTJuOj1RzrcZ9/GS0jr8mapTpzdpKxrmk5XTt+Bi7vfVGVjfG9L714vmZ5FduLs+a6nNGapyte6NqnZZo6rnFhW+FSUNHdpm+E1N3j4Ki2/qRyxmt1szbpLZ/qIPSw+JzK09HzOpJJXSTXM8eNR313R1UMTZ2zW9TcrNj2qE1Ug0pJ+T1OqhUq0na115Hj06jTzR0Z6OGx8LpVVZ/zI6SuVj3+H420lduMj6LBYhStpr1R8nSqxazJxlH6np4LEuLVpfBnXGuWUfaYPEZWj6Ph2MWmp8Ng8bdpX1PfwOKaauXPGZRj0+ur0aWOoOE1dNH4f7VvZ9iJUq2JwOKxkUk26V1KL+D0P2fAYpTSVzLi2FqYjCydHJmttJXueTXndeXjfS5zs8p7f539peGVcNVm6mDqQle2dQsvlsfNtH9P+17g+FrKtTx3DavDquuXFYenmg3/AFWP514nwDFYOcpU5U8VRvpUoyvf4bofJ02Xyj1fH3eU5XkEMpRlFtSTTXJmJ4a9YEBzM0UWBQJsAAqhEKAAAFBCgQoIBQQAUERQIAUACFYAjAsBGAwARURFAtwwAAQKBCFAELcAAQFAhQAAAAAgAtxcIm4DzAKA0JYtgBNgGAJcAAUX1IAi3BABSkKUHsOQ3AREZx3MSxNxK7aFaWRU8zy3vY/T/ZZgMXxLHU8Ti2qPBsLJTrVqzy0tNl/U/I/LMPJRnGUoqSTvZ7M/WPZ1wyfaLiWFnxutWjhKWuHwUPBTa/ma5R83a/U9vx+948vyP6ft/XXYbjVPjXDYV8HQqUsGnlpzqJJ1EuaXJH1s1eB8p2VrYelgaMKLSppKMNVZ+SR9ZvA826cz+j417i8DiC8TPGraavQ9/iEN2eBilZtvbqc8npx9ONzcm9UkYSqOTUIJ5evUknfrqYueVPy3f5GG1laK1/HVmirUc5W08OyWyI6kpyvz9dkYTp54qEvd3suf9gOepPXPKzjFeCN9/NnPUWZOpWknbV35HRU8cpZVFpOzfn0OPFSUpZNordvmwNcpJwUopqEvE22aZySg5TdktEuS/fQuKfjhSgnKo9lyiur8znxVSPeZU7uKs3bZdF5sI6sFi5Rk5z0j06eR7OB4rd3ctfw9T5SpXUFGzzNaKK5MUMa5ycE/CneTvcD9LwfEo1IJN6WOLicJRdSUecXY+c4fxXNJSzLmlFdOp68eJxxNJqbSfLUK0wxueVKObxaX89g/FlS0zxlD420PI4i5UK0a1N6eRlgeKRrUWr2nGWZfD9oqMq+Js8QnynGa9Gl+bOaOLeBwGFkpPLQrST1+7m0XyaN3EKKlOWR+GaktOSesfqjw61Vzp4jDvRVIZo9FK1n9LMD0uL1Y4Suq0f8ASk3Ca6xe3yuc8Ep4OLc01SlkzLpyfyOOWLeO4TSlOSzuHdzX9UdP0NXDcR/r4Vq7VOLt1AwlVXdzjrKcNJR/Q5a0qqjCdGWeKWaNnunuiYiq4Ve9WsZ+Fy8/+zhoYzuqs6OaSWrS6dUWQYVq0aMu/pNKO701g/05GHEKqq0ViYQUo+7OHT+xhjJKlUzK2WW9ldNM4KGJ+zurQacqUlt5MowdaMYy7mpKKvrF8jixk5Sbna75rqTENTTnTl447NfeX6nC8XLZ+Jc0BZ4iUtNrcmrnLVqZr62fVGVWrmu4ePy2kjkqVc2u6+TLwc+KzPZ6+RrwuOlRllm3a7epnOWZNXuclWDlz+A4nXtUq0ai0d9CtXd/I8fDurCacWetBzcUmuRfGnVlpdctzmqx09HdHT3U52szopcPi9ajuax12s3OR48cJUxEtIvfc9XCYGnhY5ppN9Dqfd0I2ikjkq1c8r3O3jMHPtybp13N25CMrHOpc7mSnrucMsuuuM46lUSZmqpyKoZKZlp2RqGcal9jjUzYqnIDrVR8t2Vz09PqcyndavQsZ31eiKjfnfrYxc3u3p+JhfT1/AmfWytZbsnBuVTW8tbbIz7xy1lJL8jmuvelfyXMyppzldqyReDo7xWstEbaM3bXnsupy5lKVuS+plCq3NNbbIg9CNRSn/TBfUzhLNU7x8vojjz5KVttdbmyNW0Y09XfV+YHfSnmWdqztouhtwlTPXd9YQ970Wr/AEOKVRU1Kbfur6lwVSUKTk/eqOy/MD06OKs69WWrcZSv0ZaM/wCEujV16HDe0ZQ5tXa8jfTnkUklppFEV3Oo1hKdPfxOTXxOujNKL28LzNeRwS2pR1V9DY6yh3z6JJgejj8S3KU002oQa9U7P8TLMnW7tO18Ol8Hr9GmebiKynh3HVXdr/C/4m+VaMK+GlNtKUFe3PXX8WODro1e9pSm2lUbV152bX1U0a45Z4mdO7h3lLMmuV1+TOOviPsv2XMt6uVvr7zv9TdjM1OUbf8AjlOKfl0+oG3G3xkYRqK9R01LK+TWj/UvDpzmpUKviSWWa6rkzVUryc6FdPxU3Ga+Ks0yVZuhVWIpXzQnsvvRvsB2V3KnGWHlPMoytCS+aMJRVeh3jmkpK1TLvGXKa9VujZinCs5Q0ipKMqcunS/o/wATjcnwxp5XKnVd3/S3uvmVGyhVqYatKKyrMv4kL+CTX3l+a+JhHPQm8NRlaFRSlRUo81vD1TtoTEUI1I99QlK9O2aNvk1+BjRxEOJU54Wt/DxMIqcZJb9H6rZ+RYJw/HwlUnFU8tSKtVw6d1NdYefNG7HU4ycY1ZKVOavSrPT/AIs4OJYapXmq9FZMatXHbvLb287/AKnVg+J0eJYBwxVO6k8s+TjLr6/iaRxvvMO/vNU3dN+9B+p2VJKq6eJdKFanKNs6dpIuKw9RQ7yDhOpTjo1tWh+pz0Kqo2lh9aVVpujL/wAcvJ8io1xlVwk5RcJYjDT8Th96P9S8zonVpzhGFep31CX+nVktY+T6M11JxWIkoJK6u6M/C2usX+RlHJBOOIWejPedtU+k1+aNMtE8FNV3Xw9eMakUszhtJdX/ANHV31SpTtiaaTenew9yp69GceMwcVNU4V1SqWvSqxe6/M5aPFsXgqrhiqWWaVnKGsZrq1zXmUbqsqmGnaqpwW0a0N4vpJc0dtHiOem6eIpRrwju4628+qMqOLo8Ti1SyqpbWCe69P0PLr0J0KlnKUGvdqQ3Xr+hYldlShSa77CV7LnCeqNE3OPiSs+aeqNcKk877xRc1o3HTMutiynGnUywUsstVFu6+H6HRlm6tPInVheHXexjPwrNSblHre6EXGSvB6fegyRjlblSeRvlykWMs6U05JbN/U3qTinzjzNKUZJtLK+aW1/TkZKqlLK9+kt/majNSdN6uGqfJ8jmrR05xfzR1vK9rxZpqP8Ams/NF4nXj4iMozbsvgcdd28Sj6nqYqknrFXPNqKavu157nOx0lcjq8nC5FWp31zR9dUYVtH4W0+hoc299Gc63HXKKmrxdyU5NNLZmiE3Hb5G1SvaUWRXXDXTYyjJxlvboc9Opm02ZuUs2j3KjppyzaSXxN0YpbnHF21Ts1yOmNVyimt+aNRK7aDb0jK/kzshn0tHVcmebSnGTutHyaPRo1HLST1X3jcrFjtwtbLKybi+lz18NiJK21ujPGpyu8s4qX0Z2YeWV6TuvPkdJXOx9Rg8Rmsno+jPfwOIy2W3kz4/CVnpr8j28HinbXW3mdZXOx9vw/GJNJM+gw1ZVIWufB4HFq6V7n0vDsZsrnHbr7El4+d9pXBFiuH1Zqq6Kkmm5Qzwv6H8d9vOzON4Vi6uIhLDTpt3c6FTK/jFn974/Cx4hhJUna0lz2Z/Nvtl9nTiqtaXDatWLu1Uw81df8eZvXzbr8L7jnjl+ns7+H8v1JSm7ybb6s1s9DimBWCryhF1dHtUg4yRwNHzM8bLyvrY3s7EABzaUpFqCCkKQKoSAAoIUAAAILlIAKQAUAAGQoALcAACFIBHuAwARUiIoApABQLgAAAICjmBCkKAAKBCFAEYLuQAAAKAOYAMEYAchyIBUTUFAgAAAgCMitkBQBQUCogRYldWEqulVjKFNTnfwpq+vofpXYt1MHjaSxs8TjsfWmmsDRlZx86ktory39D80w1edCWenLJLlJbr0fI93gvHa+CpfZcN/BVZ/wAapF+Oqv5b8l1PZ8fOY1592NynH9sezevOeEw1TEVKFXETi2lRv3VGP8sHz85PVn6VQmqlJNSUl1R/MXsxxnGOP1KEHX+z8Mp2VWrCTXePlShdXfnLn5I/pThrUcNTgllUYpJdCfKw5fJ5/jZcvi5+Iw1+p85jVmuj6rHQzRbsfN4unab6I81nY9uLyKiytpb9TlryvaMXljH6nZWjq5bW6nn1bp3d7vRI5tmdRurfGQk5SpOUEs89I3e3marbZr72uTEVnZxW78O+yCteW0csZ2jHwr+qXNnHUp97Vcn4aNLRf1PqdNSoo0rp2jHwp8vU48TNylHDxj4YrM1yvyX5gaKlVwg6jSdSo7Qjff8Asc04uD7qnLxr3pXu7vcznUjCtVm5K9KPjn/L5LzNKvDDqVRfxausk3or8vRIqOTG1O7p+FtOekdNo+S6s5FVioypwdqUdZy6sxxeIdbETcbtqWWFuZz4qqqOGhh6bzTk/E78wOnBY+UXVqO6TstPoj0VxOcUqanle87fgfP0Ze7GDsoP3ur5sxo41ydWTbsnda8gPo6nGVN5JvwxVn5PocTxKhOU6UrX0XroeFWxMqNGMZPx1LzlrsYQxryc8sHt1e7CvpsJ2ljVw8FWesXv0W6OjFRhWUK1J3jLTR7aW/fofB/aMtNxT0TVmvR/qb8J2hr4NxSlmgnquu2hUe3CdTD1a2Had5eOPrzJRxPc11Wi7SirNdUI8RwnElGpCSjUT0McXhc6cob25dBwYYuuoVqjj4qVVaro+p5OKqqhiY1YzzZWtn7y6m+c5Zcst/dd+p5uIvGzvbK9PNdCjqxNaM4zp5vdd4vqmeV3+SpKnP343cGtbx6G6rJqKcHy0RyVV3qzRdpxd0Ua67dOTq0tn70OTODE5ai7yKcXziddark1fu31/pOKreUrrcDldS/w+glOMvefi6lqdZR16rQ1Sj0d0VGFSKfR+exqcbvmZuLT0djZRw8qrWl7mpErLB4fvKi6I9CSTnZLREjCOGhlXvPcyprqdZHO1upRRnUqqEdzXmUVuclfEa7s6W8jEnVq13I0OpdmqdU194cMsnbGOpTXUyjOyORVL6maqHJuOnOZRqHLnukZKbQHWprQ2qetjjVQzjU5AdneZlbkbFJJeSOJT6GxVLvcqOvM2r31/Aidtle+yNSmV1lFWiryYG6KvJJvNN/QzlNLwx5b+bOdVe6TineT1lIzpSyxcpaye3kBvjDw2lpfViMru+yRzznKo1BPXdvobYWkueVAdCan4p/6cX8zbCoo3qyet9DllUz5acVZdEZ1LSqwpXso7sg6W5Spwg95PNL9DqpNQdNf0uRxOdndaOWkVzSRnGs5OUl5pei0/EDupzvXjf70Wjdh5d5Wknqm3qcUZd3CK+8ld+n7TN2Fna81u2mB6NOpnlZ/clY1yrP7NVk3rKTXyRppzvna/muka3UU3GlvGTlJtBXTGpJxi5bpr5G7EVb5KaXjpQcvha5zyllqpaWVRr9/Uyk7Vbq93RcfyCOnFtYnDYeo7XVO3/Jc/itf+JaNWWJWIoT0lduF+qbX4GihWU8NkcvDeEl+H5sypRabq5runUs/Tn+DCuulKM8PTyq6nBxaf3ZJ/wBkTDTfipSvlksylfRPZr8Gc0q08PWvdW7xTceTjJWZZVJ4abVs0FPOvNc/jYD041HRlRjUvlTlTlfz1X78jKNPv6eIwVSV3T131s+f4M14qGdYXXNCorZo/Rmn7aocSpYiTcVUi6U5emmpUY1MW+HUYVKkL921Ceukov73xWlvImLhGo4cQwri5xn4su227fmrfFXOjFwhi+GVqc1pGbpzuvdd7p+n5XPFwGJngqso1U5UZeGpFvbVXXrs1535Fg9itKFWpTWaaVZZoO1nColyfXyPL4lSdKSxMIJzknKooR8M3Hd+vVeZ6OalXUcJKTgpvNRd9YyXJfVfBGPeOSlCurSv4tbWeykvzNcZ61cH4taKtOORu/dyN3E8JOnmxGFeeE/E6Tk1Km/LyPKxWAeHk6lJN3u5xhz/AKo/odXDeKSqwjhcVJd5CN1O+k0UboYhYygnUhfzfvU59H6rma4VYwhnjJtRTz0ZLxJdY9Vzy8uRy1K1XhOK76lGc6DeWdN6uC6ea6G2tmhU+14SMMRSqJSnh5/eXWL6/VFZZTrU6NKycKtD34O3Pyf3fw9DHExp4ihmhTVai7twzZatN73XU04Z4Nw7zCRnGnmzONX/AMT2afRea06klCWDrSlTounOPKD8Ml5dPTYDhnR7txr4aqpJO8ZrRxfn0Z6VDiX2mChirKVrKa3uYSpUsbmrUJqhXek4NWU/h1NLyKeSaTezSbvE1CuitCDahU8EvuVI6J+j6+TKkqq7qvZTW0ts39zmoYuUb0q0VKG2qOxdy0oTfh+63yNxixzVKXdy/iVHCUdprczjOcbKsozi9pLmb505RhZWqQ6PX5HLGLi2qbzR5r+xplvhynTle62Zm9YXlDNHr0OTWPihJwl0eqZ00pOfii3Cpz6M1GazT8OjzLozXNKS3ysyvFttrJJc1sJqE42bV+vU0jjrUpNaWfozz8RSmld03/uTs0ejWg431v5M8zEzhrrKD8noZqx59eLd00pem5xSy3sro34lTTv3ja62OOVTXVpnHN2xbU2vRGyMssvU0XTV0Zp5lruYV0x1tZ6o3xlmWujRwxlbXmjpjPNG63RR0KX8zSXU3UvDo+f1OSjNSvGWzN9KTX8OWvJXNdR1q9s8d0dlCtom3+qOGEmvdd3+JnRrJvTwvmjXWbHswndLf1R24aWZ2zJS5dGePh6zgt7dUztp1oqzkrJ8+TNysWPdw045lGSySXLr6Hq4e+jU5J8mmfO0a7soy1XJno4bGSpaO8o/Q641zyj6bB4uUGlUSkv5kfRYDGR8NpXPjsLiFNKUHddOh7GDxDTTW/RnRyr9B4filUik3c8jtnwmpWwFSrhas6ckn93OvijTwvH+KKkvij6WMliMO0kpNrZ8zz5d15+UZyx8p4v429oU6VOpVjjIqOVtOrwyat/zpTvb5o/H+IU8AqkpYfFYio29qlFR/CTP629rnBo1nUjU4bh02nbMozv8HaS/4u/kfy/2j4Zg8LiakZ4avhakX/45Z4fKVpL4mvl4eU83X4efP2vmtCGU0lJqLuutjE+XX0gEKZGQIgBRcAKDYFAAAAQFAlykC0AoFwAJcoAbgACBlIBGAAIihFAFRCsAAAA3AAAAAAGBSXAAAABYAgAAAAUgFJuAAAADYbggFIUgBkKAioMAAACgmUhSjOMj0+E06MqyqYqcoYeD8WV2lLyXn5nlI68Hhp4uqqcGkt5Sk7KK6s7YXlc8o/efZXxvDVqlTuJul9mi331v4OEhzjDrN85bvkf1D2TxMamAoy72U86TWbRpctOp/FvYriCVSnwrhkW8JGSnia814sQ1yX8sEf1N7POIVeKRp4upUh9nowtTjCWnnJ+XQ9u2eWvr51/ZsfpeIhnhc+e4hTakz6KlUjiKKlHWLWnmeTxGjufPx/h75fy+YxMUrt7LU8yprJye7XyR6uPi28vmeXXSimkrye/6GbHRzN6ufPaEehzVKjnWVNaJazkjZiKjgm4q8nordTTVksPFUIeKpPxTfTyMq1zqJy72StTpLwxfN9TnpTk6bqSV61Z3V+SMMY5SmqDeZbya+poxleVCLhBJ1GlG/wDK3y/fQK0VZKtXnSik6MJXf9UubfyOWvXddzcJLu6Kk3N6a82zbXTw9OOGpq1apG7f8q/f4HLinCNOlhKXuOzl5pcyxHJWqfZsLFUk3XrNqN90cOKj3OSEXq1ljf6s78ve16leT8MP4cL9EtX+JzTp9/XnVdlGPhjfkUclaap0sq/2rX5sxSVKjCm95+KfkugdqlZySeWC0XOxrg+9rtyfh+8/yAwxL7ysnJZdr+m5yVajhTUfvTl8uZ0VJqs27W7yX/xOWus1aK2sm38QOWtUdtHs7nLUqPU6KiunLZSu/qctRW+YVViZ03eE2k9ND0cH2kxFNKNSTdtGeNLoYNFH1q4vg8RrLwtmEqdGvFunUi/ifKxqNLctPEVKW0mB9DVwlSKs728jhrUZxbaTTNFHjVenCUXK9trnTS43GdlVpRd+aKjjnTc001Z9Dknh5Q0se5LGYKpZuOU11KmD6jg8T7PKXJsfYm/unqSxWFp7K5zVuJ7qnBJeZqRGiHDW1edopc2WdSnQWWkk31NNTEVaz8cmSKNRmrG7d27s2p2Nadka6lWyep1jFjOrX0scVSpcTq+ZonO++pjLJrGJKoYOfM1ymTNocrXRuVQyVToc6kZoyN6qeZkqhz5i3KOpVDYqhyxmbIz13A6ozsbITsr3ORT6GcJ32COvvOjaMoSUW5u1+SOdSsr/ACMoy187fIo6Kd225b7szdS8lqrHPGTm8t9NzZCWad/ur6gb0reHm9WzNTT8K0itX5+RpzuUsq57mcbStH7v4gbqVTJLPvOWkf1OiCUFJye+nouZooWcnPotPIt+9dvuog30pOq22rX0XkkWM81ZRi9I9DWp2p+F3cthh2oN/wAuwHXOXjnLa0bfv5mxVLSow66s5LuTkn1t+ZnRlmrZ29ijtVbIqj6ysShNKam+X6nNKonK3V3RXUSq5XsoocHbXqO9PTXWZuhPPGM92otP6HLUeetHooqJlhJuFOz2u1b6Dg24eTp4Wpb7rS+Fzfg6t5VqcnaNRPblqzTGKjQrwb52/fyMY3pSst0/oxwdWJbqUIO6u6S26pmarKtQhUvdtL4SX6nJhqve0KWbTK3B+gptwc6a0UpaX5McR6sK0fs8aKSfdtTg+kXy+DNNeDqwc42tUlqr+7Pl8GaMNWvGlU1Su6U78jNycKdWCu0+XXn8wNmExrtUhU1zQUZ35paJ+qvb5GmrGGISqJNtJOcW/eWz+Ns3xSM5OMJpxtLvY5ot7Pr+jNFKopXne0oqylbdX3fmna/qywb6tNzwqhNxckllktnLk16rT/o6Y4uGNwlOvmzTgss4/ea5p+aOCnUlGlVowi5QpNSgt7Retvhrb0NVGcaVTvoySpVdW1pZ/wBvzNRHUqk4U+6nJyjHxU6t+X9mc1/tCSUILFUJaw2zx6oSqvDuSnd07+Ly80TEUVOzhJKUVeFSPNFiNn2p91CdRXjsm9cv9EvLozXFvDxdTDOXdN3cbu8X1X6FoYrMu7xMYxlLTN92d+vqaKlKrgazVNZ4Xs6cne3kVG2s3l+1Umlk97LfRPdpfj/YypY1zi4zkuryrS3VfoYRnFVHXox/hyd8q3WmsWuv4nFUjLDtOnqn4o2enwKOxylCaaWe1mtdUvJ80bKtaGIi86zNbSXvR/fQ5sPiIYhaJJ7OL2b/ACJVbpVrZmukraryfUsRuqwvGMqizQemda29RCTheEXdfysRrp2UkqcmuWsWYNqKy1IX6TiaiVshUqUrulNpc4T1RvjOlidbKFVc/wB7nNGUat4t6raVtfiYzThLxrXlJG4xXWpRvlqRSb+Ui926TTi/M0wrKoslS0jZFygt80Oj3RqMt2ZVY2atLyNUm4uzGkvFHX0Ms+dWdmvM0jTU1WtjzcbRU9WepOlp4Xf1PPxNOavl+TFhK8GvTlTbWq+pw1Er2dkz1cTJ3yySR5tem1e608jhnHbGsINxZtUuaOaLS0NkZnJt0Rd3obISyu6OdSs7o3Xvdoo3X1zL4nRTkqmv3kcdOpaVnzNy8Mk0yo7Kc2mnv1RvjFStJPXqccanP5m5VLO60vzLKjtpytv9OR2UJuG2sXvH9DhpzzeJHTSkpRsuXI3Ga9OhKUFmpPPHnF8j0cPWzK6lbqmeLhcQoT3SZ6cJprPHX0OuNc8o9nCVEmn7r6rZns4au003b1PlsNiVGSU20ntLke3hal4pq0kdca42PrOHYpOUbux9bw3E5opOV1yZ+dYPEKDVnZc0z6bheNs1qM8fKMx6va/h+C4hwqrHHYRYmlld1kU7fA/kv2ldmsFhpVXwecK1NN3w037v+1PVeiZ/Y1KosRQcW90fhHte7L8YjUrYnBywmJV21Tq0o5l6PmTTy43CsW3HKZR/JmKpqFWSySp2esZcjQ1qe92ixOK+1TpY7A0KNVPW1PJL6aHgs+Xsx5ePrYXs6hSFObZcXAIjIEAVSkAF5hkAFILACkLuAAAAAEAoIUAR7FIBAXmCiFREVEFG5OZbgAAAGoAAoAEsAAFxcXJqBbi4AAAAQFDAgAAAoAnMAALkLsAAGxAAsAEAVACAoLAehSWBRUbYTkouKbSe5qMo7m4zX1vZTF08qwdedWnQrTvVVJfxK9toLoup/R3s94tLicKHDqNP/L+FYbWpTpzvOvPkpP8AI/lTh2PnhaqnBuM9sy5LyP3X2UdqofbMJmlKKs40MNDeT+9Uk+X+5n0NGUyx8Xz/AJOFl8o/rjh9SLw9NKy0Wi5GHEaWaOZHhdjuO0+L4fNQmq0IvK6sfclLmovml1Ppq0M9Np8zw5zwz+3fVl5Yvi8fDLN9DxsQmm5NbH03FMNaT0PnsZTbdnsTKO+NeXUlkfey5e7H8zkjeMZ1H/qVZb9DqxV725vRHHWSzKF29Lepzac+fWrXSvGmssb/AHmzip2zU8ycqibk5Pm3z+R24tudWOHhbLDxTfmee3J061TaVR5I+S5v5BXJUqKpiJ1W7Q5tfyr92+JyuU61TNKKU6myX3Vsl++h1YmmozdKHuxis35L8zhlU8bcdG1mT6JbfX8CjHF1owqKhTs1D6/9v8Eaq1qdFU+b1lbqyUoLv3Jq+Va/D9/U04ypeKd9ajsvTmwNTeSi5bOWq8lyOWp/ApRpR96au36m9zVWWVe65W+CORzvVrVpbRdkBJNQSguiRyuTnUlb7118japPKpPWT1/T8jni7Sm+SVgrXWaztLZJROastWrGxvO10f6GE9ZNlHPJGDRua2MXEDTlJY3NGLXkUanG5MpsymLWoRjZ9WG31MrEaKNclrqSzRnIxuWIiRVJJamLlY1TqmmWdSrY5alW+pKlS/M56lTqLkcWdS+3yNE6hjKpuapyuYtbkZuegU+RqUixeplW6LvuZpmtMyQRs8yp2RjuEyjNM2RfM1K5mmEbE20jbTdjSmZqQG5Ttrz5FU90m+rZozNctXpY3RjktHd7tlG6MtMq57m5SSVlbQ5oytdR957voZJ69Eio6IyUVd7fidEJWp5rWvojji3KS5dF0N0qya8lohwdVLxLItnq35Gd7xyx0T3b5mmk8tO73b1Mk3N5Nnz8hwbk81ntyj6c2XSU4/yx+ppUm6rSVlbKvIsais2vdW3mQdEJuTaW7bfoZOShGCXW7ZrovLRcnvLYxqyvlUdUkUdFGWZOT5OyMr+O73ZrpqzycoJXfmISUpN8o7CDrhU97roZ5vA2t7zX5/kc8ZWUn5pGcZpO1rXdy8HW26kLRes0l8U7/mKtS7hNbNWfrdGmM8tTyvt8An4a0W97yX4jg20J5as4PlLMbJ1Eq01e6vZv4HLGVqvefzGWfLiJRe0orX0A6lUahVT2az6dTOnWclJu7TSn+popS/iOMt0i0rRWWz/h+B+gG/Dy7yEqG7py7ym/J7olOeSrd2Uakskk/uz2+v6HLQqzoVYaXnSeq/mjs/35nTilTp1G814VErv5Wl+HyAk5dxiYTi5ZZpwl+MfrcxpVIUp1KUmu5qar+l+Qry7yM6dTTw3v58/rZmispTpR5VIK68mt1+PzNItOq4z+zVpXlHSMuUlyM6blhpxpv/Sk/Cr6RfQ560I16UZQeWW68n0LhsTGrSdDE3VtL9OgRnNpuVNrR3a059DNYiq4R8WecFo3vKK6+aMa1J5UpPx7KS5v96mmnVlTkpSdur/lfJ+hUbs8a0ZYjD3vb+LT5vzRrnXzU0nFPW/+7zRpxMJwqfa8M1CrB2nDkn09GZqvSrUu+ismtqkH91mhpioufeUZNuO65ryZvq121Fta20lyfkzjqKccQ6lKWWS2b+8vM7KVeNaGkVfadMsRnSnGpDw6NfdZU5Rd6buuaZolSyyU6Lv5M3RzVVmi3GaNMslVjN6xyyXPZo2xq3WSfylzOWX8SWVrJUXJ8ywlKKy1I3V7NM1Ga6JUo2vrFrmbKVWUXab9JI0qo6auryh0e6NkbTTlSlrziyxG9q8tHln+JdHvozCOSsrSTUkZNNaS+EkaZZpJLVfI5sTTbTyvMjcs0TXUvurGkeHjoRs8yvbryPDr2jdwk7H1OMpwqx18MuTPmsdhMk24qzOWyOuFcbnd35mal5mjM07S+pYzs10PO6utSTSZthI5U+htjJWCt/Q6YPMl5nKndW5m+D2+hUb4zs0nv+Jug01bk9jQ0ppP5MyjLK7MqOqFWVKVnsdlGsm7rR80ccUppJrVGdNWehqVLHpRlGfiVn57HZh6zptPddTyac3GV46PmjuoVldcr8jcrnY9vDV6VVWdteR3Yd1KDvTlePQ8GKj70fC/od2FxMk8kpOMuTezOuNc7H0+ExCqrWPiPa4fiMkkrteTPksLinCazKz6nu4TEqaTvc6yudj77heLul4rnD254BheOcJn32GlUklpOnLLNejODhWIakmpH1lCUcThnCaumrNHPL9uXkzZ2cfxh257OyoYurRXdcQhH3YVX3deH5SPyzH4b7PWcVTqw/pqKzR/Tftt9mlTG16mN4VVi6qvKVJvX4H83cSljsHWnhsTmbi2nGprY4fKkt69PxcrznXlgrepDwPaoAIigAC30AuNwoAAKQpAKCFuAAIBQCAACgCcgGABABEZERUBUCFYAMDYAUiKAILgBcAgFBC8gIXcgAo5AACFAAgKgA1AAEAAAEAAAACgIhQAAAAEQuDQyKjEyRqJW6i/Etvjsfc9lONVk4cPwMaVGlPxYzEyV5Tj/L6dIrc+EifTdmuO/wCRJVMHRjUxsn4ZVFeNL+pLnJa+h6tGXK8+2dj+xPZ/xangcJg8JNShWlTWTCwt/Cgts/Rvex+qYafe0U20297bH80+yXG4qjh5uq6mL4jXlnr1678NKD18XTrl3fOx/Q/Z7F08Xgac6NWNWLS8UdU/O/M38vD68nj+NlzLxZcSwudNpHynEKGRyVj7vEU88GfKcYw7u9DzY3se6fVfIYiPju1sebVn9nhLESTc2/AvPke3iqLV9Nzx8TT7yor+7A52OjgX/p8NKUtZy1lfdt7I0xjlyzqbLW3XmzfVg6lWEbaXzW/M5qk1iKsnH/Tj4U+i6/voRXl46pJUZO6z1Zav8fzNTpqzbVnJJ+kUv+zbWy16+Zr+HBWh5r+/5GGIq93Tqze+VX/H66/MK89yvKcE/FK0W1y6nFjKmaqsu0dDqoxywc5bJXb6s4a9+8tz5+oEpydKjOb3ekUa6qUKMYP/AHPzE3pFXVo6mmtUcpW5OyAxUm4P5I5npSt13Ohu1P0uctR20RVYXtC3RGDWnwK2RvSwGG5LGbRjYqMGjFpmxmLAwaMWZSZqlOxUV2MZSMJTvzNcqmm4GUpGuVQwlV03NDq+Jq4G51OZz1Klm/UxdXRq+zOedTe7HTjOc/M56kzGdS5qcidXjJyZrb1K3cxSIrJMyiY2MkBsizNS1NSZmio2XMka07aGaAzWhkjFGXkEZJ9WZX2sa721M4bZmUbaatL03M1LdmrNaNnu9WZwV7XXqVG6mrxvtcyzre22y6Gtyc7xXIQ11Xu9eoGxSa2er5mdOTlJapGq2vTm/JGyDtstXsio7ITTdvuwXPmzbQkrOT6X9Ecy0hZ/HzM6cm45rbv5l4Njbbst5r5REXmkoR91aX6mEpZE3vJ6Cn/DpprdrQcHTKq3eMdl4V68yOVpKK+7q35mum9YwXLW/mKfjqtbpjg64vLSiucnmZjSksk352MJ1M0nbbZFg0oKP9QHUn4ZRvpv9TBz8ebpr+/kYwk7yemxhF6rXn+oHbKXibT5pr6GcJKTjd2TVjnjLRddvT92RVK2VPTVr9/MDcouVBxe+sfqSo3OlSqp2ktGKUs9J/zXvYwpyu5U3tfMgre6n+nVW68L/I3VKiUo1Ut1aXm1t+Rwp+OpSel0mjfSkqlPJJ+mv7/aINmMkoqniaLcstn6r/o3YrJPD5Ytyi43i1/K9bfj9DhpVHGM6E94vQ30Z58PGHTw35JP9H9GAjic9OnOpqpLLK75rR/O34GUFLuoa3lHw5+q5P8AfQ5M3dTdOSSjJ/J2/sjfQi6sHDPZuLh8VszUSpJZb59Ivn/K/wBGaJ3VVwmv4jXP76/U3Yep32HlTk05w015o1OCq/wZvb/SnzT6MqNicqlHupNysvD1a9eqMaFXNKUautlZy6rzRjTnKMslRPztun1X6FnSmp5otd4ldNK6nH06fgAlmo1cmaztaLfTo+qNaqKFRyjG0rWnDqjZVdOvQjulyfOD/Q5pfxk46RrQ/wDl5l6jNqMGpRlmpP3Zc4voyPWSl7s47Pqv0NdOampQ9yVtY30fmZ06mV5aq8OxYjrcHUhmitednuY0sQ6by1VeO2Zb/E1qp3Elf3X7s1+ZnKUKkrSWSfXqaSt9Txwuv4keTW6MY1ZJa2kvPc1U1Km/C3da+pmqy1ut3qrblZdMJRmtHZ7aiC7udpK1zSo3eaD35m6lWa8NRXRuM1vTj1aZnmdufqtTTKnopQd10M6Li9G3CXmajNbozjNWb1MZx+D8iSvB6xXqixlm0NI4cVCyd1b8D53iUcrbV0+iZ9XXimtVc8HiVBJNWUo+aMZT6axr5mpLNLV6kWvMYmnKM3bVGum7NHmseiOmMtjcndJnNFp6fI2wnye5lXVCXXc3xd0ceZtJrkdEZaabNFHTTk9V+0zZLxLMt47+hzwl03R0RlltLkyo3UqmhvjLPrzX1ONfw56bbr0N0J2a6MsqOvM5JNe8jooVMyOKMmn+HmdVKUZ+JO0ufVGpUsdtCpNOzlryfJnoUK8ZtQqKzPMhPI1mXxWx1RnFpXXxR0xrlY9ujJ6KVpLk0ephK2Rpe8vqfO4ao4pWblHomelh67snfNH+Zbo7Y1zsfXcOxWSScZadGfYcK4gpJLqfm2ExDi1q15n03CcZKEldmsp2Ofp6Pbvg3D+IYLvsVSaklpVi7OJ/K/tL7I47CVp4inh1xLCS1VSNu9h621aP7CnTocW4fPD14RqQnGzi+Z/PXtP7EYnhscQ+D4ut3GrdBty7t9YvdfJjCTLC41zmVwz6/metBQqNJSVuUt0YHo8ZlipYl/a3Gc1f+IrPN8VuecfIznLx9fG9gADLSopEXUgosArAAWxABRbUAQoAAAoEAAEKQoAhSAQAAENgAKUnMAXmRAoAEAFG5ABQQAAAAKQACkuAKQACgDkADAAEKQCAaDcCkAAouCAOZUQoQIUCCCxSmgMooxsZxRrFmtkUejwmSp4ulJ1I07P35K6j5+pwQid2CoRr1owlVjSi95yTaXyPRr9uOfp+qdme0H+aShQrVZ4Ls5gpd5VpU5ePFzvtJ7tyfwR/XHYN4qrwilXxdFYaVWKcMOl/owtonr73X5cj+ZvZNgeGf5thKNLA1OJVaDUqEXF5Yz/ntbfza9Lbn9YcFwtShhous06sleVndLyPR8u8wkrxaJ3Z9T09CavFnhcWpKV+bPdk9GeRxBJ3PBre/L2+QxtDVo8TF0LJ6H1OMp3bPDxtPR6GrGpXzWLTi5KOmlm/Loedi1kpRw0WlKpdza5R5/PY9rFU3e1uZ5FWDhOpVaWZ6Ly6GONOCKTnO9sq0scWJqOorPXPeTt0f/R21YqnTjTV/Hq2+n7uefKWZzlZauyHBqqyUKUYWd14pHny1zTa32udtS2W3OfLyOLEWvZbLQDmlqrdTS9Xdm2ei13NE3yDTGUtDRU3NsmrWNMtX5IowJ0Le9jGUtQMjGWjFzCUiskmjXKViTmuZz1aquRWdWpb4GiVS9/IwqVNWuRzqrZ6v1A2uqou19zVOp4fqaqk7W12djTKp4bdB0bJVNdzRKprcwdSzfmaZ1LvcDbKrujTKoYOTMHKzCs3K+pjfqYp35hu/oZFRlsYlSKMkZIiehkgMkioiMrlRkjJOyMLmS1CNidzJM1xMlqUZ3+ZYyuvIwvcN9ANkXmk2+RuptWbeiRqgrQ56lfiVtl5AbISdSVltzZvzKK0+CNUfBFJJJ8xmtbnJlRslJLwvfd/oZ03l8Ut39DUrRd5fBFlfm9X9C9G+E3Vla9onQql2unJHLDSNtr/AIGam5TUUru23QvRtu5zy382zZvJrpol0NatBWTTk+fVkpSvmnyWi8wjfKWSEkt3pcywryxlN7cjRKX3TbGV701a0fxA2x0V3vuWlLNUivVmF9Zv+VWFLwtS5tAb1PwVGuegi7xb/ld7/v1ML2il1Mo3yS/2NlG9vWpHrFNFz5qbd7OLTv8AAwhLNVXol+KJTdpOP8yaIN0KmWcmubTZlUVpNx5P6HM5306x/A3tqSvmSeW/yAzqPxU6i3Xhf5Ga8Cg1u5WZof8Ap3v++Rsk7wi1umtPy+RFZ4n31US/pfT9/qM/d04yWsU3mXX9ouIgpQlbVNNJ+a1X4o10Z97RVk9bNL9+YFrrvqd1dySvfrbmbcFKyjNpOM3bXk1/Y5qUssYuyeR3/wCJtw8o0ZToyfgb0d9ujLBK8u4xTlrGnVd0/wCWRa0c0FVTtynFciVVGalSqNXWtr3bXkaaFR0JqMm3CWjf4MqNv+pa91J7P0/P8TZCcpxyN5akdYtdf0fM5FJ0pyg25JPrsb6ks01Z2qNZov8Am/uVCLjiVNxjlqL/AFaS69V+9fx5pRamk7Zou8JbGyV6slVp+HEQ3X8yM89PFpOTUKj2lbcI4sRKXe3taW+mhvpXjBVLZqb95L7vmvIyxFO/hqxtJbNc/MU/Da702dufoUbVTvTeRKdJ8rXNSllXdzvlW0ucTJOWHmnHWnJ/D+xlVyO75PdGkSEpReWVnZ6Si9/0Nrcaq28RzxllqJJpevNHVGcJQtNJrm+a/U1Gayp2atJNS5X/ACZ0Rpykrq0102OedN5cyedfzIypVXHXX1RqMuqnZaJuL/lkZtNvo+VmYKaqJXs/UkZKEssk1fY3Ga33klaSuYXcdtvUsXb+pfUSaeq+pWWM3mV09eh5PEYNxbXyPVkua09DixcU4tTXxQWPjcbfO2nZ9LHHe+56fFqChJu109mjym7eaPNsn29GN+m6LvsbovVNHLGVndG+ErHNp0wlZ26m+lLRx5rY5U9UboSakvNAdVOWtjoi80GjjhLVM6oPwX58yjZF5op81oZw0uuRqpy1fmZpqLUuRUdVCV7xdro2qdnfVNfvU5oytJNNJ/ibm/vxe26NRK7qNdSWu3M3QcoLPSeZc4nnweneU2l+HxOiMn/qUrp849DUrFj1MNXU9Yu3kehRxDTzO6fVfvU8OlKFVKpF5J+u52Uq0nz8SO2Nc8o+hwuKas3qvI93h+KUZJxeh8fha73WjW56+DxXiVnZ+R2xcsn6dwTGKaSvufLe1HsyuIYWWNoTr0cRCOk6MrN/DmdXA8dllFM+j47hqvEuCVY0Kip1MuknBSXy5iXxylcc59P4j7W91WrVe+oUsRWUmpVaa7qsn/XDZ+qPi6kYpvLK680fqntM4Jj5Y+tiJUKUcTTlZ1cNNuNRLy3T+fwPy2vOcpvvPe621PD8zHmT6Hxsu4/TUCkPG9KlMSogyBLi4GQMbi4GQMcxbgWxTG5bgUgzEuBQS4uAKY3GYDIjFyN3AAACFREVMCggAoAAAcwABCgAQAUbEAFuBqS4FBCgAAAKQAUXIAKQC4EAAAbABC4BQIAAKACgjIiVjJK5YgkbYxMYo3QjfkdMYzazhA+r7G8AlxbiFOlDDTxU7/6allgvOUuS8lqfO4WlFzWbbpe1z9t9lHYTH9qVDNUWF4XFrNCF4Rqf7nvL8D3acJ7rx78+R+4+ybsxguFYKPcyw0qjtn7iKUU+ml2/+TbP1WCypI8fs3wXC8E4fSwuFgo04JJWVj2Tx/I2eWX06fG1+OPb7Yzdkzycc7vRXPSrysjy8Q73MYuvuvHxVNt+h4+Mp3bPoa8NGePi4b25mutcfOYuitTxMXS021vc+lxVI8bGU9GRY+exMG4yvzW76HmzjaCdtXsj2sXStBpLfc8nEK78lsRXBUdpOTerOOstW3tudVfRo460vqFaKjvqaJPe5sqyS0XI5ak9NyCSlc0yfQSlZM1VKmxVVz1MXNN3NTqWi31NTqWiwN7qmqpVSZzyq/oaZ1W1e/MI6KlbdX2OarU8RqnU0bv0NVSqBslU313NHeWMJVDTKoRW2VSzepzzqW2JOXma5O4ByujC4ZiyIt73MSkabKpfoXbQlrFSuBUjJESsZpAEZJES1M0VBGSehjfmNQjJMqZgZx3AzRltsYb/ABMluUZJ2V2ZxSe70MC3srkGxSv8TK6XkzWnZX5kv957dCjoU0o3tqzOLUI3erfI0x2zPczV5SSXLVsI2xeXxvViCv4pMxbWy2Cu/E9logNrlu+X4myh4IuT956t+Rpiu8krbI3J+CT6uyXVlgrle8ravwpGWdRagtVHV+prjbO3uoL6kjLLeT956l6jcm42lLVyehtoeGMpPdu5zq85ry0RveiaT02KrbB3g3z/ADLGdqklySSMKbahru3cwi7Sm3+7FRuUr1ILllepuhLST6LK/wB/M5HJQyeljbTn4Kjvu7em/wCoHTF2hd7uL/ERl7snsk0zVCpdU7842/M2bKS+IGNP3/hobFLNTi+WxzOeVR6q1zZmtSb+NiDs+5L0/AQmlSTvbxJfoa6c+8oyS3ymL1w14+TCu6s1GCfJNZkuad1+/Q4qbdKvvZbPyb2fzNjrppZtno/I1ySTTey0b8v7Dg3SurJJXf5mLn3sc8feitUYObUoxfvRfzTIpKniLq1pK9vL93Axr1pxVOpduMdL80jZeM1f7ktdPusSgoz7qf8ApVNnyTNWHi6PeUJ6229Co24lOFp6O6svPyLStXpOnd6eKEuj6GFN95CdCXvR5+XU0UK0sPVs+W9yo3xnKWsvDUj0NylCo25K1/eRoxDyy7yHP96k+0Ri037r2f5CDplKUI5X41yTNUXlTcHeL68n5hzSg7vw8v6f7GEnOLzpevmaRsUlBOLe+6exlGSSs/d535Gu8arulvujBpw2d4+fII21KNleDvFlotuSWql+Jqo1+7nllrB6WOipBWzRbaNRGyLlSblBW6rkzPSXjhz3j0NMZtavV20fKXqZqS1lG6a3Rplvpzyp2b13Rui41Y5Nmtv7HOmqiutH1Kr5tNJLWxqJXTCUr5ZaSWzM+8u7SVmaozVZLlP8TOM1NZais1zNxiq0t0/h1NFZZou+3U3OLi7P5mE/x+pR83xahZO6zR6nzdaKjO2q9T7PiNJSi9bM+Vx0HCTjOHo0cNkdcK5Yu5sg7q3Q54y12sb4vU87q6YvZdTctYejOWnK50Rl9SjfBvc6aU73XQ46b3RuhLK7/Ao6YPLI2wkr5XsznjO819Ta3az5r6jqN66P4M30peHXfqc2ZSSktjK9nm5c0aHVGThO6Wj3XU3Qllas7xexz02sqV/9r/Izck43i7NfQsZsb1KUJOUdU91zOulVVSKale211qjgo1s+jVpI2xm4SutuaOkrFerQrNNKUkn1PWwda0lmV/NHz9Ocasbxd/I6sPiJUnlk3br0O2Ncco+64Vicso2l8D9C4NiliKGRu+mx+ScNxmqT1XVH3fZ3HOM4rMrdTeU7HKvzv2u9lsPOpiMRRoOUmvH3TtUj5pfe/FH8y8dwFbD1JVHVhiabbtVjv6Pnf1P7M9qvApcS4Y8Zhak6OJpxupQV8y6Ncz+Re1dZTxtaGNw/d1m9atLTN/uXP1MfJ5lrlrfxbccuPlQWSSk0nddSHyX0wAWAAFsAABALcgsBQABbkAAAAAQWAFIVEAqBFuChYoKRE5FsAFBYABsQFAWJYoCIWyBAqiwAAWAAAFAgKR3AAAIWHIcgFBYjFwhYAALCxQBLApGAsChF4JbUqHmVFSqZxRjFXNkUbkZtZwidNKF2jVTievwjCwnXi6tWhSj1qJy+SW7O+vHtcs8uPpuxnB8LWxFKTwMsbiG/DGpdU4+ttz+tfZ12a+z4GhV4jOE6lk4UKccsIfBfmfjPs17PVq1WjOnCpQoaf+pxkLSl/wD86f56n9M9nOGUcDg4Kmqkm0r1KnvSPVvymGHI+fhLs2fb16cVGKSVkjJ6IqRrqvLE+X7fV9RzYiXU4Z8zoqu7Oeevobv0mMctWOe/Q8zF0tNj15xsefikkmZ62+fxkFFPmzxMTB2bsfQYmGeXkeVjKa1eyWw6nHzeNhrY8TFRtc+kxlJqLk9EeFi6d73Vh1Xg120cNWVmz0MXF6nmVU5SZejnnJs55vW1tjdNs0VNFfqFaakt10OerLVm2fXqc9TXXoBrnKyXkaKk7K1zZN2exzzZRjKbzGuctEVuxonIgTqaM0zne4kzXICObZg2VmLQGLZg3qZSRLEGKXUWuXoLFgiVhuWwsXgiV2WxUi2AhkgVICxXMy3ItDJbBEsVgWCFipEehkkUZLy2MkrfEiRluRVF+pAurCMkne4bvYl9H5i9lm+QG29tXstEurNkHdaPc0Ll6GebTKt3v5FRuTzPyE5XUYx0Rhm0SXPQy2aCtqkoKyM81rRX3fxNUXaOb5GeHV229gN1ssVHm9WYu2l+buxOavfoIptKUt3qVG2lda/ee3kHJOpZclZGObJG70k/oiUbylmfW5YOiL8T8jFPWfktfUxlPKtDGOkJdZOxpGSeacPQzpScqU7dX+Brva8lyRlQeWlfyYG5StUguUf3+R0znecl5WOGbag3zdkbpVLZpX0bAu8n6P8AE2Rebw/zI003fxPq/kZ09JJPdXsBsw03FvotGjdRl/EnS5NOxz0aiVZtbS3M75aikvgSjKElUp63tLwvy/f5CE7xy1N1pL9/vc1QeWdWGtn4kZT1mm9L7+fIDOTz0lJe9TeV+a6kqzuk3vF3NVGo4zlfnuvozOdlSVtXDT1X/QVvp1VU/gyW6uvRmEqyUoxqe9G6zdUc1S9NQnH7mq80zdiGsRT76K5XYRa8Jpd5FtTjqmuhKtSNZZmrTS3XNDB1bxlQm7291mirGUHePJ+H9CjfKco00lyV15mccleh4Ltx1aNNGUatPu72trB9PI105zwtXM76O0olRthUlT21jzTNkJunDMruKezMaqimqkF/DkZQdnb3l+KKjKTvFVKLtzXn5FpzVWOZOz2cWaWnQqON/BLVMy0z3tvv5lGyrFZXmT0+hsws1LwScmrWRhGt3c8lXWL2fkJU/s81KKbg3p5FStzzwlpaUXy6mym1O0ldNc3uvJmptvxRfm11M4y73xQlaquXVGoy3Sp2eaGnWPT0Kqn3Z6rk1ujGnUU/C/DLp0LPw6VVbpI1EdFPXV6/1LmbHJSV1qckJzpPfTyN8Zxqa3UZG4zW5SsrPWJrmmtN1yYjKz6Mrno0a6y4MXDPFo+X4gnCTjPbr0PrMTG6bXxR8/xaiqkb7S5Pqc8/TeFfPTWpYS1MKmaE8rQi9UeSu7qpy1N8J3d+hyxeqN0Xo/MK6YvVWN8dduZzJ9DbGVrFHRF3dtmjbTknLLJ+jOZN5rrc2t5oX6BHTC6bi9mbU7pHPGeeKfNaGylO5qI3Rk4x025o3xlmjmW63XVHNfK8yWjNkPD4k/CzURkn96L2N0K91qrNbnPqnmj8UZpqSvHlujUrNddOeWSlFtdTuhUzK97Hk052WmqOmjXy+a6HTGueUe7gcQ4zSzZX9GfZcDxzjKN3qfn9Kps07r8D6HguMalFN+jO0rjlH6njFUx/B5dzOMaiX3ldP1P5S9rHA4U+ISlVlTwleTejX8Op6Pk/I/qbgOIVfCypN3uj8R9rvDbV686c6NVx0q4TEK2dW0cXyZrx8sbi5YZeOcr+catGdKTjK2nNO5gdPEaKoYqcY05043doSd7fHmcx8fOcvH1pewBEUy0AAALFBBCgAAXUgAFAEBSAAAAAAADmAiXMjAuoGQIAKR3BAqgEuEW4uQAUEAFDACruCAIqBChQEAAfEgCKLkAVWCCwQKQagZAlwAIUgFuVGJVuaFW5kYoyS1LEZRRtgtTCKOinC9klc64xzyrbQj41dX8j7jsZg+KcRxtOhwnAwnVvbNTw6lJf8nt8z5/g3BY4irH7TjMLhYN/+SblJ+kYpv6H9J+x7s/TxNOFHA0sfRoRtnrQo933n/OTzW9FE92nDxnlXg+Rt/7Y++9mPYmtwvDU63FpzrY1pNqTvlP1CMFGKSWhzcPwNPBUI04RtZc3dnWeDftuzLr0/G0/p4/ftG7I5a89zdVmkjiqTV7tmMZ+Xa3ta5b3bNU2ZSlbXma3qrsWttNR2T11ODEeO65dTsqSzt8kcld6O2hhXmYpJxdt39DyMXByeVa82evXVt1d7JHDiFki1u3uydV8/jaV09F0+B4GNjZNtXvoj6vGUvDr0PCxNB1JNqKstIoo+WxdBq99ZdDya1Fwi+p9PicO4yaS9WeZXwl7tJ2Kj5+dJ63OSrFtntVsM72t6nHXw6eysijyZxvr0OepGyPSqUHfY5atB7/IK86UW7nPJaHfUptK6RzVKeVbFHDUlY0STbudTpu7utTF0wOVxZi4s6nSMJU2ByuPkYuK6HU6ZhKnqBzOJi43Oh0yOFuQHPlGU3ZCOIGrKLGxx0DjZBGuwsZuItYqsbF5FsVICWKLFUbBDyLYthzAxtrYzWhUrahIIyRX0RiVAUN3aQehje12Blu+gb115EjpqzK1t/iAXid2Zw1eZks34fmXeOhRnB3bl02LbPJIxeiUV8TKD0aA2t5morZaIzzZY5Y7I1KWSy5ssU5NRRBmnmcY/E6M1mr/ACNVNKLcnstEupndt2+9LUoNd5PyWhsjJRptr0Rg5KEbX+Ji7yUF8SxGxK9o+VzJySbttH8SZsqckzVB/wAO3Ns0Nsl/AvzZlTfiyLovxJUsu7p9Gv1JF5akpPrFFRnNOStzbsZ1m5U1brf6GK8U4+tjJ60ovUCqSUl0MnJ2i+cTTrdddTalmqShsEWXhkpLZmxTzp9d16mqMr0pJ7pmSeVKa23FVJSvKMnpZ5WZ95eEZPrr+Zrmr5uklmRIvNTqQ6rN8V/Yg21v4c3O101d+vP6E7zLO3XYneKrTitLuP1RqzZaSfOLsUb5r+GuaTt8CYasqTyz1i3bUUpKpCcb6NXNUIupGUH7yIrZXg8NVTWy5+RsnNSWdrT766eZqVRV6GWTWeCs79CUm1Bxb1WivzXmVCrmw9VTWsZfV/8ARvqLvIxlHVtW15rp6mm0ZwVOV9Pd62/VfqKTcG6UnfmmvoyxGVKqqN6U9YS1i2b4JZXDNo9maKizvLLS7+TFObpeF8gNznmTpz1a1t19CQ00vePJ9DGtHNFTg3pqn0JSqW3Vr7posZbJybjZ28JupzvSyvWL2NL8L6xfussJd03F6wf0KM41e6dm9HszdJK2aN/O26NDjGaak99GxTnOjLJO9uTNI7FLvLKbWblJG/M5wyyevJnFbL4ls+R0U6uZaWcvPmalZKc5RdtGbk489GamoVXdPK1umYuU6T1eaPXoalZdektB5GqMk9nZmSlfRmkSotDyOJUFOEraPoevJq1n9Tz8bC8XZXXQlI+NxScJtS2NMWdvEoZZtNPXmjgSys8mXt6cfToi7m6L0RzQlqjen4UZV0wNietjRB6Gy+oHRe1jdCVvQ54u6ibYvS3QqN8JZZeTNjvCSmjnjK69PwN6kmrdSjoi73XJotKSi8v3Ht5Gmk3ZJ8nY2LnrqvoaRshPLKz2b36Gc04yzptdTTu2uf5GynO1ot7rT9DUZrJTyvNH4o3Rkpe7o+aObZtIRnbS/ozcrFj08LiMryy2Pa4dXcKiXU+dptVI3+8t0enw+trlb/sdsa5ZP1TstjWpRjJ2ufM+2zC4f/L3XxGB7+DVnKm7TXp+h09ncZacU36HvdvMFR4v2ckpzUVONm9tT0Ye3ky+q/izjVGhTrN4TESrUW9FNWlHyaPMPou2PCcTwniVSFbJWpyb7uvFWzeT815nzp8fdOZ2Pr673GAAOTooAAAWDAFIAKCAgoIPiBQT4gCggAXFwALcEBRCoAlSrzAAE5BAAWxAACKAAIAA5AACgAAAABAACLyAAnMcgACDAAFAAgAAAABcoBqCrYziAajLZDY6YcgDvrcsn6/7GOD4DGVpYjEYWnVqQay59V8tn8j+v+yNKnDhdJwpU4aJWhFRXyQB3+V/RHh1f9avfQewB82Ppxy1t7HJU5gHb8OeLSzXUAOddI55bHLV2AI04Kq8b8tjjrpZorlqwCDzMfzXkebiEo03ZWvp9ACxHjYqKu9F7x52ISSemwBR5teK105HBWim7NAFHHWS6HFXSu9AAOWolY4q29gCjnklfYxcUuQAVrma2tQAMGYSACMWjG1wCKxZhuwCoxY3AAxe45gFDmAArIsQCRBiIBUWRY7oAAVAAHzMfvpcgCjOGstehLvL6gBGa934Gb0ivQAKfdRnyAIL96RtpaRk10AAyv8AxGuidjZHRVGt00vhYADXWfgfobY6JeiALEKreT4Eo6zprlYA3Bsm71fgYNtZv9z/AAAKjfT9+H++JsjrRXq/zAEGPOHo/wAjK/8A6n4AFQ5y9WZQ1w1RPowCUSnrRo35rUwpvxL/AJAEVhB6rynobKiSc0trMAC4Ju8V1zIJuOLhbS6VwAMpxSxVSKVlZ6fAxk/4cZ/ecL38wCiT0u1ulCXxbNk9JPykrfEAqNk0rW6q5qlqk3uwAhQnLMlfSS1RnLZsAoyottST2WpsesLgGkWjs48tUZrxYdN6tSsgCozpe7NfyvQOThNOLtsAWI3Ylfws/wB5O1zKi26V3rZ2ANxkkrSaWljdF3im9wCxKymk1scFd6NAGkfP8YjHotUzw2AeTZ7d8PTKD1OiOyAOcbbYbI2rl6AFG2L8K9Tan4vgABnD3kb4gGkZxbyv0N8X/Ej56P5AFiEvcg+d7Eu9QDUZVvVGS1g/IA3Ga3UJNWs+Z6dDw1brQA7YOWT6rgMmq8VfRpM+9xNGnieB16daCqQcWnGW2wB6cHh3P5F7ZzlHH1aGZun31SGWTvott/xPiHuAfL+V/W+t8f8AoCgHkrsFYAAAAAAAAAAAAA1YAATmABQABGACxY//2Q==",
   "categories": [
    {
     "id": "c_mxshi86gvfok",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": [
      {
       "sp": "大平原火鸡",
       "ammo": "1级弹药",
       "hunt": "全天",
       "fur": "白化\n黑化\n白色亚种",
       "grade": "2级 - 小菜一碟\n3级 - 非常简单",
       "score": "4.62",
       "weight": "9kg - 11kg"
      },
      {
       "sp": "欧洲野兔",
       "ammo": "1级弹药",
       "hunt": "全天",
       "fur": "白化\n黑化\n浅灰色\n白色亚种",
       "grade": "2级 - 小菜一碟\n3级 - 非常简单",
       "score": "2.42",
       "weight": "2kg - 3kg"
      },
      {
       "sp": "绿头鸭",
       "ammo": "1级弹药",
       "hunt": "全天",
       "fur": "黑化\n亚麻色\n白色亚种",
       "grade": "2级 - 小菜一碟\n3级 - 非常简单",
       "score": "19.61",
       "weight": "1kg - 2.1kg"
      },
      {
       "sp": "野山羊",
       "ammo": "3级弹药",
       "hunt": "15:00 - 18:00",
       "fur": "白化\n黑色\n混合色A\n混合色B",
       "grade": "4级 - 简单\n5级 - 中等",
       "score": "208.71",
       "weight": "43kg - 50kg"
      },
      {
       "sp": "臆羚（独有）",
       "ammo": "3级弹药",
       "hunt": "全天",
       "fur": "白化\n黑化\n白色亚种",
       "grade": "4级 - 简单\n5级 - 中等",
       "score": "58",
       "weight": "57kg - 65kg"
      },
      {
       "sp": "黄鹿",
       "ammo": "4级弹药",
       "hunt": "10:00 - 13:00",
       "fur": "白化\n黑化\n红化\n带花斑\n黑足狼\n珍稀异兽 - 珍稀摩卡\n珍稀异兽 - 珍稀花斑\n珍稀异兽 - 珍稀金斑\n珍稀异兽 - 珍稀银斑",
       "grade": "4级 - 简单\n5级 - 中等\n10级 - 珍稀",
       "score": "249.99",
       "weight": "82kg - 100kg"
      },
      {
       "sp": "梅花鹿",
       "ammo": "4级弹药",
       "hunt": "10:00 - 13:00",
       "fur": "白化\n赤色斑点",
       "grade": "4级 - 简单\n5级 - 中等",
       "score": "198.74",
       "weight": "62kg - 75kg"
      },
      {
       "sp": "喜马拉雅塔尔羊",
       "ammo": "4级弹药",
       "hunt": "全天",
       "fur": "白化\n白色\n黑色\n深红\n红色\n深褐色\n珍稀异兽 - 珍稀头骨纹\n珍稀异兽 - 珍稀对半纹\n珍稀异兽 - 珍稀掌铁纹\n珍稀异兽 - 珍稀灰斑\n珍稀异兽 - 珍稀疤纹\n珍稀异兽 - 珍稀金斑\n珍稀异兽 - 珍稀雪纹",
       "grade": "4级 - 简单\n5级 - 中等\n10级 - 珍稀",
       "score": "101.87",
       "weight": "117kg - 140kg"
      },
      {
       "sp": "野猪",
       "ammo": "5级弹药",
       "hunt": "03:00 - 06:00",
       "fur": "粉色\n白化",
       "grade": "5级 - 中等",
       "score": "144.25",
       "weight": "161kg - 205kg"
      },
      {
       "sp": "赤鹿",
       "ammo": "6级弹药",
       "hunt": "06:00 - 10:00",
       "fur": "白化\n黑化\n红化\n带花斑A\n带花斑B\n白色亚种\n珍稀异兽 - 传说中的斑点",
       "grade": "9级 - 传奇\n10级 - 珍稀",
       "score": "251.07",
       "weight": "210kg - 240kg"
      }
     ]
    },
    {
     "id": "c_mxshi86g9xea",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g17tf",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gcusa",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gnv2k",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gox56",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "rancho",
   "name": "阿罗约牧场",
   "en": "Rancho del Arroyo",
   "region": "墨西哥",
   "desc": "干旱峡谷、灌木与牧场地带，视线破碎、遇敌距离近，适合练近距离快速反应。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86g0n6r",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g23rh",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gp5nt",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gb1fk",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gnppi",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gmmkk",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "mississippi",
   "name": "密西西比庄园",
   "en": "Mississippi Acres Preserve",
   "region": "美国 · 密西西比",
   "desc": "美国南部沼泽、湿地与农田，点位分散、水路多，水禽与鹿类资源都很丰富。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gsp0q",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gxnmf",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gqyw3",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gch96",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gs8rp",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gf1cl",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "revontuli",
   "name": "雷文图里海岸",
   "en": "Revontuli Coast",
   "region": "芬兰",
   "desc": "芬兰群岛、湖岸与针叶林，小体型猎物密集，采集与露营系统的使用频率最高。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86g4ft4",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gnxkx",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gvab5",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gtyhg",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gy5mo",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gxc7v",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "newengland",
   "name": "新英格兰山脉",
   "en": "New England Mountains",
   "region": "美国 · 新英格兰",
   "desc": "秋色山林、石墙与老农田，地形起伏适中，中远距离混合作战，节奏比较舒服。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86g4nvd",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g5yiv",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gzm88",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86ggmq4",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g0q46",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gamw5",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "emerald",
   "name": "翡翠海岸",
   "en": "Emerald Coast Australia",
   "region": "澳大利亚",
   "desc": "澳洲海岸、雨林与内陆旱地，物种跨度大，包含具备攻击性的危险动物。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86gxdkn",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gktxp",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gxr07",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86g2v03",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gz544",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86gn9dh",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "sundarpatan",
   "name": "孙达帕坦",
   "en": "Sundarpatan Nepal Hunting Reserve",
   "region": "尼泊尔",
   "desc": "从热带低地到雪线山地的高差地图，含孟加拉虎等会主动伏击的危险物种，生存压力大。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86huqtm",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hkgmh",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hifkc",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hlgaj",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hpo1j",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h9foo",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "salzwiesen",
   "name": "盐沼公园",
   "en": "Salzwiesen Park",
   "region": "德国 · 丹麦边境",
   "desc": "德丹边境的海岸湿地、芦苇荡与滩涂，以霰弹枪狩猎水禽为主，视野低平、掩体依赖强。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86hjdig",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86ho4i7",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hka3p",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h5c1y",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hc0b8",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h1vdv",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "alberta",
   "name": "艾伯塔保护区",
   "en": "Alberta Hunting Preserve",
   "region": "加拿大 · 艾伯塔",
   "desc": "落基山麓、草原与林地过渡带，大型有蹄类与掠食者并存（新图，百科内容待补充）。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86henr9",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hc9uh",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h9waa",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hab0n",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hwxf8",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hfbpm",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "scotland",
   "name": "苏格兰保护区",
   "en": "Scotland Hunting Reserve",
   "region": "英国 · 苏格兰",
   "desc": "高地荒原、湖泊与石南坡地，红鹿与高地鸟类为主（新图，百科内容待补充）。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86hui1s",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h0oq9",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hnyr1",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h635n",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h9wgw",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hp1az",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "peru",
   "name": "秘鲁保护区",
   "en": "Peru Hunting Reserve",
   "region": "秘鲁",
   "desc": "安第斯山地与云雾林，垂直地形复杂、物种独特（新图，百科内容待补充）。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86hu7bt",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86he792",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h6vt6",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h2jnw",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hd7lj",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hxtqb",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  },
  {
   "id": "texas",
   "name": "德州古德奈特牧场",
   "en": "Goodnight Ranch Texas Hunting Reserve",
   "region": "美国 · 德克萨斯",
   "desc": "德州灌木、牧场与干河谷，物种密度高，适合快速积累评分（新图，百科内容待补充）。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86hu6zw",
     "icon": "猎",
     "name": "狩猎百科",
     "note": "物种、适配子弹、狩猎时间、稀有毛色、出钻等级与分数、体重范围",
     "columns": [
      {
       "k": "sp",
       "label": "物种",
       "type": "text",
       "w": "12%"
      },
      {
       "k": "ammo",
       "label": "适配子弹",
       "type": "text",
       "w": "9%"
      },
      {
       "k": "hunt",
       "label": "狩猎时间",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "fur",
       "label": "稀有毛色",
       "type": "long",
       "rows": 9,
       "w": "26%"
      },
      {
       "k": "grade",
       "label": "出钻等级",
       "type": "long",
       "rows": 4,
       "w": "18%"
      },
      {
       "k": "score",
       "label": "出钻分数",
       "type": "text",
       "w": "11%"
      },
      {
       "k": "weight",
       "label": "最大体重范围",
       "type": "text",
       "w": "13%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hzkze",
     "icon": "图",
     "name": "分布图",
     "note": "物资、动物、水源等分布示意图，点缩略图可放大查看",
     "columns": [
      {
       "k": "name",
       "label": "图名",
       "type": "text",
       "w": "18%"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long",
       "w": "34%"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image",
       "big": true,
       "w": "48%"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h82ar",
     "icon": "械",
     "name": "推荐武器与装备",
     "note": "本图好用的枪械、弹药、瞄具与配件",
     "columns": [
      {
       "k": "name",
       "label": "名称",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "target",
       "label": "适用目标",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hqsm9",
     "icon": "位",
     "name": "关键点位",
     "note": "前哨站、观景台、帐篷与动物聚集点",
     "columns": [
      {
       "k": "name",
       "label": "点位名称",
       "type": "text"
      },
      {
       "k": "pos",
       "label": "坐标",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "截图",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h6lg1",
     "icon": "色",
     "name": "稀有毛色图鉴",
     "note": "各稀有毛色的外观对照图（文字名单见「狩猎百科」）",
     "columns": [
      {
       "k": "animal",
       "label": "动物",
       "type": "text"
      },
      {
       "k": "fur",
       "label": "毛色",
       "type": "text"
      },
      {
       "k": "rare",
       "label": "稀有度",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      },
      {
       "k": "img",
       "label": "图片",
       "type": "image"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h0ef2",
     "icon": "务",
     "name": "任务与成就",
     "note": "主线任务、支线与成就的达成条件",
     "columns": [
      {
       "k": "name",
       "label": "任务 / 成就",
       "type": "text"
      },
      {
       "k": "type",
       "label": "类型",
       "type": "text"
      },
      {
       "k": "req",
       "label": "要求",
       "type": "text"
      },
      {
       "k": "reward",
       "label": "奖励",
       "type": "text"
      },
      {
       "k": "note",
       "label": "提示",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  }
 ],
 "guides": [
  {
   "id": "guides",
   "name": "通用攻略",
   "en": "General Guide",
   "region": "基础",
   "desc": "不论在哪张地图都用得上的基础内容：操作、武器口径、技能加点、追踪呼唤与动物机制。",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxshi86hnb9h",
     "icon": "通",
     "name": "新手入门",
     "note": "开局该做什么、钱怎么花、先练什么",
     "columns": [
      {
       "k": "stage",
       "label": "阶段",
       "type": "text"
      },
      {
       "k": "point",
       "label": "要点",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86h7824",
     "icon": "械",
     "name": "武器与弹药",
     "note": "口径、穿透与适用动物等级",
     "columns": [
      {
       "k": "type",
       "label": "武器类型",
       "type": "text"
      },
      {
       "k": "lvl",
       "label": "适用动物等级",
       "type": "text"
      },
      {
       "k": "gun",
       "label": "代表枪械",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hrh6h",
     "icon": "技",
     "name": "技能与天赋",
     "note": "技能树优先级与推荐加点",
     "columns": [
      {
       "k": "tree",
       "label": "技能树",
       "type": "text"
      },
      {
       "k": "skill",
       "label": "推荐技能",
       "type": "text"
      },
      {
       "k": "note",
       "label": "作用说明",
       "type": "long"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hezov",
     "icon": "踪",
     "name": "追踪与呼唤",
     "note": "脚印、叫声、引诱与风向判断",
     "columns": [
      {
       "k": "skill",
       "label": "技巧",
       "type": "text"
      },
      {
       "k": "how",
       "label": "操作 / 道具",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hft27",
     "icon": "兽",
     "name": "动物机制",
     "note": "等级、评分、群体、警觉与稀有度",
     "columns": [
      {
       "k": "rule",
       "label": "机制",
       "type": "text"
      },
      {
       "k": "note",
       "label": "说明",
       "type": "long"
      }
     ],
     "rows": []
    },
    {
     "id": "c_mxshi86hyt4r",
     "icon": "问",
     "name": "常见问题",
     "note": "新手最常问的一批问题",
     "columns": [
      {
       "k": "q",
       "label": "问题",
       "type": "text"
      },
      {
       "k": "note",
       "label": "解答",
       "type": "long"
      }
     ],
     "rows": []
    }
   ]
  }
 ],
 "removedCats": []
};
