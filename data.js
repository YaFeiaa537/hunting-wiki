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
   "name": "赫希费尔登",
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
   ],
   "pending": true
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
   ],
   "pending": true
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
   ],
   "pending": true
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
   ],
   "pending": true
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
   ],
   "pending": true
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
   ],
   "pending": true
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
   ],
   "pending": true
  },
  {
   "id": "silverridge",
   "name": "银岭峰",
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
   ],
   "pending": true,
   "descAlign": ""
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
       "weight": "9kg - 11kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "欧洲野兔",
       "ammo": "1级弹药",
       "hunt": "全天",
       "fur": "白化\n黑化\n浅灰色\n白色亚种",
       "grade": "2级 - 小菜一碟\n3级 - 非常简单",
       "score": "2.42",
       "weight": "2kg - 3kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "绿头鸭",
       "ammo": "1级弹药",
       "hunt": "全天",
       "fur": "黑化\n亚麻色\n白色亚种",
       "grade": "2级 - 小菜一碟\n3级 - 非常简单",
       "score": "19.61",
       "weight": "1kg - 2.1kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "野山羊",
       "ammo": "3级弹药",
       "hunt": "15:00 - 18:00",
       "fur": "白化\n黑色\n混合色A\n混合色B",
       "grade": "4级 - 简单\n5级 - 中等",
       "score": "208.71",
       "weight": "43kg - 50kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "臆羚",
       "ammo": "3级弹药",
       "hunt": "全天",
       "fur": "白化\n黑化\n白色亚种",
       "grade": "4级 - 简单\n5级 - 中等",
       "score": "58",
       "weight": "57kg - 65kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle",
       "exclusive": true
      },
      {
       "sp": "黄鹿",
       "ammo": "4级弹药",
       "hunt": "10:00 - 13:00",
       "fur": "白化\n黑化\n红化\n带花斑\n黑足狼\n珍稀异兽 - 珍稀摩卡\n珍稀异兽 - 珍稀花斑\n珍稀异兽 - 珍稀金斑\n珍稀异兽 - 珍稀银斑",
       "grade": "4级 - 简单\n5级 - 中等\n10级 - 珍稀",
       "score": "249.99",
       "weight": "82kg - 100kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "梅花鹿",
       "ammo": "4级弹药",
       "hunt": "10:00 - 13:00",
       "fur": "白化\n赤色斑点",
       "grade": "4级 - 简单\n5级 - 中等",
       "score": "198.74",
       "weight": "62kg - 75kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "喜马拉雅塔尔羊",
       "ammo": "4级弹药",
       "hunt": "全天",
       "fur": "白化\n白色\n黑色\n深红\n红色\n深褐色\n珍稀异兽 - 珍稀头骨纹\n珍稀异兽 - 珍稀对半纹\n珍稀异兽 - 珍稀掌铁纹\n珍稀异兽 - 珍稀灰斑\n珍稀异兽 - 珍稀疤纹\n珍稀异兽 - 珍稀金斑\n珍稀异兽 - 珍稀雪纹",
       "grade": "4级 - 简单\n5级 - 中等\n10级 - 珍稀",
       "score": "101.87",
       "weight": "117kg - 140kg",
       "sp_align": "center",
       "hunt_align": "center",
       "ammo_align": "center",
       "fur_align": "center",
       "grade_align": "center",
       "score_align": "center",
       "weight_align": "center",
       "sp_valign": "middle",
       "ammo_valign": "middle",
       "hunt_valign": "middle",
       "fur_valign": "middle",
       "grade_valign": "middle",
       "score_valign": "middle",
       "weight_valign": "middle"
      },
      {
       "sp": "野猪",
       "ammo": "5级弹药",
       "hunt": "03:00 - 06:00",
       "fur": "粉色\n白化",
       "grade": "5级 - 中等",
       "score": "144.25",
       "weight": "161kg - 205kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
      },
      {
       "sp": "赤鹿",
       "ammo": "6级弹药",
       "hunt": "06:00 - 10:00",
       "fur": "白化\n黑化\n红化\n带花斑A\n带花斑B\n白色亚种\n珍稀异兽 - 传说中的斑点",
       "grade": "9级 - 传奇\n10级 - 珍稀",
       "score": "251.07",
       "weight": "210kg - 240kg",
       "sp_align": "center",
       "sp_valign": "middle",
       "ammo_align": "center",
       "ammo_valign": "middle",
       "hunt_align": "center",
       "hunt_valign": "middle",
       "fur_align": "center",
       "fur_valign": "middle",
       "grade_align": "center",
       "grade_valign": "middle",
       "score_align": "center",
       "score_valign": "middle",
       "weight_align": "center",
       "weight_valign": "middle"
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
   ],
   "pending": true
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
   ],
   "pending": true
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
   ],
   "pending": true
  },
  {
   "id": "newengland",
   "name": "新英格兰山脉",
   "en": "New England Mountains",
   "region": "美国 · 新英格兰",
   "desc": "秋色山林、石墙与老农田，地形起伏适中，中远距离混合作战，节奏比较舒服。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_151922_gfd2.jpg",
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
   ],
   "pending": true
  },
  {
   "id": "emerald",
   "name": "翡翠海岸",
   "en": "Emerald Coast Australia",
   "region": "澳大利亚",
   "desc": "澳洲海岸、雨林与内陆旱地，物种跨度大，包含具备攻击性的危险动物。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_152505_hc0c.jpg",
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
   ],
   "pending": true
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
   ],
   "pending": true
  },
  {
   "id": "salzwiesen",
   "name": "萨尔茨维森公园",
   "en": "Salzwiesen Park",
   "region": "德国 · 丹麦边境",
   "desc": "德丹边境的海岸湿地、芦苇荡与滩涂，以霰弹枪狩猎水禽为主，视野低平、掩体依赖强。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_155100_ag4k.jpg",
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
   ],
   "pending": true
  },
  {
   "id": "alberta",
   "name": "阿尔伯塔狩猎保护区",
   "en": "Alberta Hunting Preserve",
   "region": "加拿大 · 艾伯塔",
   "desc": "落基山麓、草原与林地过渡带，大型有蹄类与掠食者并存（新图，百科内容待补充）。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_155021_z6rp.jpg",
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
   ],
   "pending": true
  },
  {
   "id": "scotland",
   "name": "苏格兰狩猎保护区",
   "en": "Scotland Hunting Reserve",
   "region": "英国 · 苏格兰",
   "desc": "高地荒原、湖泊与石南坡地，红鹿与高地鸟类为主（新图，百科内容待补充）。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_154831_7fan.jpg",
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
   ],
   "pending": true
  },
  {
   "id": "peru",
   "name": "秘鲁狩猎保护区",
   "en": "Peru Hunting Reserve",
   "region": "秘鲁",
   "desc": "安第斯山地与云雾林，垂直地形复杂、物种独特（新图，百科内容待补充）。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_154743_w4ec.jpg",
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
   ],
   "descAlign": "",
   "pending": true
  },
  {
   "id": "texas",
   "name": "德克萨斯狩猎保护区",
   "en": "Goodnight Ranch Texas Hunting Reserve",
   "region": "美国 · 德克萨斯",
   "desc": "德州灌木、牧场与干河谷，物种密度高，适合快速积累评分（新图，百科内容待补充）。",
   "tips": "",
   "cover": "https://raw.githubusercontent.com/YaFeiaa537/hunting-wiki/main/assets/img_20261218_154428_klrk.jpg",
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
   ],
   "pending": true
  },
  {
   "id": "m_mxswrmda8a15",
   "name": "东北",
   "en": "dongbei",
   "region": "东北-辽宁",
   "desc": "东北牛逼",
   "tips": "",
   "cover": "",
   "categories": [
    {
     "id": "c_mxswrmdabjfa",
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
     "id": "c_mxswrmdael7g",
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
     "id": "c_mxswrmdacxd2",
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
     "id": "c_mxswrmdaa2eh",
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
     "id": "c_mxswrmdap7c1",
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
     "id": "c_mxswrmda8zaf",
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
   ],
   "pending": true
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
 "removedCats": [
  "狩猎百科",
  "分布图",
  "推荐武器与装备",
  "关键点位",
  "稀有毛色图鉴",
  "任务与成就"
 ]
};
