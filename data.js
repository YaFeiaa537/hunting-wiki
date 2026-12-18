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
   "name": "梅德韦泰嘉",
   "en": "Medved-Taiga National Park",
   "region": "俄罗斯 · 西伯利亚",
   "desc": "冻原与泰加林交界的极寒荒野，地形开阔、天气严酷，驯鹿与驼鹿常成群迁徙。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_145236_vxjy.jpg",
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
   "name": "乌尔霍加",
   "en": "Vurhonga Savanna Reserve",
   "region": "非洲 · 稀树草原",
   "desc": "能见度极佳的稀树草原，水塘与灌木带是核心猎场，长距离狙击与水塘伏击的经典地图。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_145916_jrh4.jpg",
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
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_145557_rdnm.jpg",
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
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_144558_s6qz.jpg",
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
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_145725_36q6.jpg",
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
   "name": "银岭峰-美国",
   "en": "Silver Ridge Peaks",
   "region": "美国 · 科罗拉多",
   "desc": "高海拔山脉与山谷，垂直落差大，需要长距离弹道与高倍镜支撑，适合练远程狙。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_150119_9jmm.jpg",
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
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_143218_xtg0.jpg",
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
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_150828_opus.jpg",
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
   "name": "密西西比",
   "en": "Mississippi Acres Preserve",
   "region": "美国 · 密西西比",
   "desc": "美国南部沼泽、湿地与农田，点位分散、水路多，水禽与鹿类资源都很丰富。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_150937_q91p.jpg",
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
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_151222_vejc.jpg",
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
   "cover": "data:image/jpeg;base64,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",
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
   "name": "桑达帕坦",
   "en": "Sundarpatan Nepal Hunting Reserve",
   "region": "尼泊尔",
   "desc": "从热带低地到雪线山地的高差地图，含孟加拉虎等会主动伏击的危险物种，生存压力大。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_142633_pfrx.jpg",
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
