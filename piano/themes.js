import {STANDALONE_IMAGE_URLS} from './assets.js?v=20261227.1';
import {clamp,own} from './score.js';
/** Twenty independently mixable production materials. No clocks, DOM or audio. */
const ART20_STYLES=Object.freeze([
  {
    "id": "art31-01",
    "number": "01",
    "name": "玄武雨庭",
    "medium": "电影感湿石巨构",
    "description": "黑色玄武质与粗面混凝土大体块围合在侧缘，雨后湿面局部反射，中央是深灰静空与远处微光。",
    "noteDescription": "单体磨砂黑石短片，青色湿亮脊和琥珀内缘，宽短时仍有一条明确亮芯。",
    "impactDescription": "贴键的碎雨折光、偏侧水痕与不闭合短回流，冷暖局部高光。",
    "motionDescription": "起音短脊→持键缓慢侧流→离键雨痕断续消退；每次水脊偏向不同。",
    "material": "basalt",
    "recipe": {
      "palette": "art31-01-keys",
      "background": "art31-01",
      "noteSkin": "art31-01-notes",
      "flash": "art31-01-fx",
      "motion": "art31-01-press"
    },
    "background": STANDALONE_IMAGE_URLS[122],
    "preview": STANDALONE_IMAGE_URLS[1],
    "effectName": "碎雨洄光",
    "colors": {
      "left": "#4e9eaa",
      "right": "#ca955c",
      "unknown": "#a99aba",
      "white": "#718486",
      "black": "#151e23",
      "ground": "#262c32",
      "edge": "#dde9e5"
    },
    "dark": true,
    "references": [
      {
        "title": "Ancient Civilizations: Environment Design Winners Interview",
        "url": "https://magazine.artstation.com/2017/06/ancient-civilizations-environment-design-winners-interview/",
        "takeaway": "借鉴巨构尺度、焦点主次、反弹光及避免过度细化的方法；本案的材质与布局为原创转译。"
      },
      {
        "title": "Kinetic Rush — 3D Community Challenge",
        "url": "https://kineticrush.createwithclint.com/",
        "takeaway": "借用统一模板比较不同世界的控制思路；20案统一滚谱机位与短音为主的结构，不复制其动作。"
      }
    ]
  },
  {
    "id": "art31-02",
    "number": "02",
    "name": "赤陶日晷",
    "medium": "哑光建筑雕塑",
    "description": "少量赤陶墙体、圆柱与低矮台地形成日晷式长阴影，中央保留平静暖白地面与空气。",
    "noteDescription": "赤陶釉色短匣，浅色斜切边和一段深绿嵌芯，单一近矩形。",
    "impactDescription": "低位的暖冷折射薄面和沿接触面滑过的斜影，不喷砂粒。",
    "motionDescription": "每次斜影角度与薄面弯度变化；长按缓移，收尾失去实边。",
    "material": "terracotta",
    "recipe": {
      "palette": "art31-02-keys",
      "background": "art31-02",
      "noteSkin": "art31-02-notes",
      "flash": "art31-02-fx",
      "motion": "art31-02-press"
    },
    "background": STANDALONE_IMAGE_URLS[123],
    "preview": STANDALONE_IMAGE_URLS[2],
    "effectName": "斜照薄面",
    "colors": {
      "left": "#386b69",
      "right": "#a94c36",
      "unknown": "#6e668a",
      "white": "#edd4b5",
      "black": "#583c36",
      "ground": "#cf8b67",
      "edge": "#f6dca8"
    },
    "dark": false,
    "references": [
      {
        "title": "Irfan Hadiaturrahman — 2026 CGconnect 3D Awards gallery entry",
        "url": "https://3dawards.chaos.com/contests/16-2026-cgconnect-3d-awards/gallery/36988/info",
        "takeaway": "参考建筑秩序与日常生活的空间关系；本案改成无人物的简洁舞台与微缩景观。"
      },
      {
        "title": "Ancient Civilizations: Environment Design Winners Interview",
        "url": "https://magazine.artstation.com/2017/06/ancient-civilizations-environment-design-winners-interview/",
        "takeaway": "借鉴巨构尺度、焦点主次、反弹光及避免过度细化的方法；本案的材质与布局为原创转译。"
      }
    ]
  },
  {
    "id": "art31-03",
    "number": "03",
    "name": "无界色室",
    "medium": "沉浸式色光空间",
    "description": "没有明显角线的柔曲室内，远处光口与大面积渐变色光形成深度，中央保留无纹理色域。",
    "noteDescription": "深紫与暖珊瑚的透光短片，极薄乳白端面，短条内部有清楚深浅层。",
    "impactDescription": "几片非常薄的色光弯面，局部边缘有冷暖色变，周围大面积透明。",
    "motionDescription": "光面缓慢相位偏移，不循环爆开；起音偏心位置与折边不同。",
    "material": "ganzfeld",
    "recipe": {
      "palette": "art31-03-keys",
      "background": "art31-03",
      "noteSkin": "art31-03-notes",
      "flash": "art31-03-fx",
      "motion": "art31-03-press"
    },
    "background": STANDALONE_IMAGE_URLS[124],
    "preview": STANDALONE_IMAGE_URLS[3],
    "effectName": "色光游弧",
    "colors": {
      "left": "#5c3a9d",
      "right": "#d06458",
      "unknown": "#618575",
      "white": "#eee5ed",
      "black": "#51486e",
      "ground": "#e5d3d2",
      "edge": "#c8e89b"
    },
    "dark": false,
    "references": [
      {
        "title": "Skyspace – The Color Beneath & Ganzfeld – Double Vision",
        "url": "https://ekebergparken.com/en/artworks/skyspace-the-color-beneath-ganzfeld-double-vision",
        "takeaway": "参考无角白色曲面、色光与大尺度留白；本案光场、音条和琴键为原创组合。"
      }
    ]
  },
  {
    "id": "art31-04",
    "number": "04",
    "name": "重彩影厅",
    "medium": "彩光遮挡与错影",
    "description": "极简奶白空间，少量几何构件只在边侧留下互相错开的彩影，中央净白。",
    "noteDescription": "墨蓝与深洋红短片，色影紧贴本体且不形成第二块音符。",
    "impactDescription": "贴键的半透明彩影薄层，青黄洋红在少数相交处叠色。",
    "motionDescription": "同音起音改变彩影间距与角度，持键柔移，离键各层先后淡去。",
    "material": "chromatic",
    "recipe": {
      "palette": "art31-04-keys",
      "background": "art31-04",
      "noteSkin": "art31-04-notes",
      "flash": "art31-04-fx",
      "motion": "art31-04-press"
    },
    "background": STANDALONE_IMAGE_URLS[125],
    "preview": STANDALONE_IMAGE_URLS[4],
    "effectName": "三色错影",
    "colors": {
      "left": "#25475c",
      "right": "#ab366b",
      "unknown": "#6f5b87",
      "white": "#f1eadd",
      "black": "#233340",
      "ground": "#f5ece5",
      "edge": "#e7ca62"
    },
    "dark": false,
    "references": [
      {
        "title": "Your uncertain shadow (colour), 2010",
        "url": "https://olafureliasson.net/artwork/your-uncertain-shadow-colour-2010/",
        "takeaway": "参考不同方向彩光造成错影和局部叠色的关系；转译为贴键彩影，不复刻装置。"
      }
    ]
  },
  {
    "id": "art31-05",
    "number": "05",
    "name": "机核晨线",
    "medium": "工业产品PBR空间",
    "description": "巨型工业设备的少量切面、轨道与机舱壳体框在外围，中央是一条低反差的深灰检修通道。",
    "noteDescription": "单体深灰微倒角封装，橙与冷蓝的窄内芯，金属拉丝只在面内。",
    "impactDescription": "细小电离弧、接触滑光和半透明热扰动薄面，非火花烟花。",
    "motionDescription": "每次电弧路径和短折线段不同，持键局部辉度呼吸，收尾快速干净。",
    "material": "titanium",
    "recipe": {
      "palette": "art31-05-keys",
      "background": "art31-05",
      "noteSkin": "art31-05-notes",
      "flash": "art31-05-fx",
      "motion": "art31-05-press"
    },
    "background": STANDALONE_IMAGE_URLS[126],
    "preview": STANDALONE_IMAGE_URLS[5],
    "effectName": "电离滑光",
    "colors": {
      "left": "#327d9c",
      "right": "#bd7142",
      "unknown": "#796b92",
      "white": "#aab7bb",
      "black": "#303a42",
      "ground": "#1a1e22",
      "edge": "#dfe6df"
    },
    "dark": true,
    "references": [
      {
        "title": "Charge — Blender Studio",
        "url": "https://studio.blender.org/films/charge/",
        "takeaway": "官方页面说明其写实PBR工作流与工厂环境；本案借鉴工业大结构和材料分层。"
      },
      {
        "title": "Synthetic Reality — Suzanne Awards 2024 entry",
        "url": "https://conference.blender.org/2024/festival/entries/626/",
        "takeaway": "参考其城市、动态海报、概念产品的跨媒介表达；本案自行设计材料与演奏布局。"
      }
    ]
  },
  {
    "id": "art31-06",
    "number": "06",
    "name": "群色寓形",
    "medium": "平面生物几何构成",
    "description": "少量大圆、柔曲几何与线形符号在侧缘组合，中央为低纹理哑光色纸般的平面留白。",
    "noteDescription": "单体扁短的印色圆角匣，双色内面与一条非常细的对色边。",
    "impactDescription": "开放的抽象色弧与薄色面相遇，避免花朵或实体符号从键上长出。",
    "motionDescription": "弧段比例、扭转和相遇位置每次变化，颜色局部叠合后散开。",
    "material": "biomorph",
    "recipe": {
      "palette": "art31-06-keys",
      "background": "art31-06",
      "noteSkin": "art31-06-notes",
      "flash": "art31-06-fx",
      "motion": "art31-06-press"
    },
    "background": STANDALONE_IMAGE_URLS[127],
    "preview": STANDALONE_IMAGE_URLS[6],
    "effectName": "群色弧面",
    "colors": {
      "left": "#325b7a",
      "right": "#ad4147",
      "unknown": "#8b733e",
      "white": "#eee1c5",
      "black": "#2b3e54",
      "ground": "#bc948d",
      "edge": "#e8c855"
    },
    "dark": false,
    "references": [
      {
        "title": "Hilma af Klint: Paintings for the Future",
        "url": "https://www.guggenheim.org/exhibition/hilma-af-klint",
        "takeaway": "参考生物形态与几何、大与小、繁与简的并置；具体符形和色块布局另行设计。"
      }
    ]
  },
  {
    "id": "art31-07",
    "number": "07",
    "name": "纸白悖廊",
    "medium": "黑白石版画错视",
    "description": "侧缘少量不同朝向的楼梯和拱门，以石版细线和大块纸白建立悖论空间，中央不放复杂楼梯。",
    "noteDescription": "石墨灰与朱红的短音芯，纸白切边，近矩形单体，细线仅限表面。",
    "impactDescription": "小段错视折边与轻薄灰蓝影带，不制造第二个音条。",
    "motionDescription": "折边开口、回转和长短每次变化，长按轻移，离键化为短淡影。",
    "material": "lithograph",
    "recipe": {
      "palette": "art31-07-keys",
      "background": "art31-07",
      "noteSkin": "art31-07-notes",
      "flash": "art31-07-fx",
      "motion": "art31-07-press"
    },
    "background": STANDALONE_IMAGE_URLS[128],
    "preview": STANDALONE_IMAGE_URLS[7],
    "effectName": "悖折浅影",
    "colors": {
      "left": "#3c4249",
      "right": "#a84e43",
      "unknown": "#6f6680",
      "white": "#e5dfce",
      "black": "#37393c",
      "ground": "#f1e6d6",
      "edge": "#a1adbb"
    },
    "dark": false,
    "references": [
      {
        "title": "Relativity",
        "url": "https://www.nga.gov/artworks/54256-relativity",
        "takeaway": "馆方明确其媒材为石版画；提取黑灰线、纸白与多向透视，不复制原画阶梯或人物。"
      }
    ]
  },
  {
    "id": "art31-08",
    "number": "08",
    "name": "硅壳微境",
    "medium": "微观多孔骨架",
    "description": "宏观呈现微生物薄壁孔隙结构，少量骨瓷般多孔壳体在周边，中心深蓝柔空。",
    "noteDescription": "骨白与珊瑚色的单体短壳，面内微孔、实心亮芯，外轮廓连续。",
    "impactDescription": "通透的微孔折光与稀疏细脊，像光穿过薄壁，不喷出实体骨架。",
    "motionDescription": "透空位置、偏向与局部焦散随起音改变，离键由边缘渐散。",
    "material": "silica",
    "recipe": {
      "palette": "art31-08-keys",
      "background": "art31-08",
      "noteSkin": "art31-08-notes",
      "flash": "art31-08-fx",
      "motion": "art31-08-press"
    },
    "background": STANDALONE_IMAGE_URLS[129],
    "preview": STANDALONE_IMAGE_URLS[8],
    "effectName": "薄壁焦散",
    "colors": {
      "left": "#326b78",
      "right": "#bd6551",
      "unknown": "#8c7498",
      "white": "#ede7d7",
      "black": "#576971",
      "ground": "#0f2837",
      "edge": "#efe5cf"
    },
    "dark": true,
    "references": [
      {
        "title": "Art Forms in Nature: Marine Species From Ernst Haeckel",
        "url": "https://ocean.si.edu/ocean-life/invertebrates/art-forms-nature-marine-species-ernst-haeckel",
        "takeaway": "借鉴微观薄壁、孔隙与放射结构的图版观察，转译为干燥哑光骨瓷般世界。"
      }
    ]
  },
  {
    "id": "art31-09",
    "number": "09",
    "name": "经纬柔构",
    "medium": "现代哑光织物",
    "description": "外围的大块编织织面与少量不规则经纬交错，中央保留平整棉麻大色块。",
    "noteDescription": "紧织带状短匣，布面色块与很细的缝边，横向短比例先成立。",
    "impactDescription": "少量染色纤维光痕和透气的线束交错，不形成等距竖格。",
    "motionDescription": "每次线束曲率、结点与偏向变化，持键缓移，尾部细丝先后散去。",
    "material": "woven",
    "recipe": {
      "palette": "art31-09-keys",
      "background": "art31-09",
      "noteSkin": "art31-09-notes",
      "flash": "art31-09-fx",
      "motion": "art31-09-press"
    },
    "background": STANDALONE_IMAGE_URLS[130],
    "preview": STANDALONE_IMAGE_URLS[9],
    "effectName": "经纬游丝",
    "colors": {
      "left": "#345872",
      "right": "#a15d4b",
      "unknown": "#7d7651",
      "white": "#ddcfb5",
      "black": "#384653",
      "ground": "#1e2935",
      "edge": "#e6c78c"
    },
    "dark": true,
    "references": [
      {
        "title": "On Weaving",
        "url": "https://www.albersfoundation.org/alberses/teaching/anni-albers/on-weaving",
        "takeaway": "参考经纬、材料表面和比例，转译成明亮哑光织物；区别于已有红金刺绣。"
      }
    ]
  },
  {
    "id": "art31-10",
    "number": "10",
    "name": "针毡微境",
    "medium": "针毡定格微缩",
    "description": "外围用细软针毡形成少量起伏坡面与柔软拱丘，中央是平整的织物舞台，细纤维只在近处。",
    "noteDescription": "压实羊毛毡短垫，干净单体边缘与较深色芯，不画松散毛团遮住轮廓。",
    "impactDescription": "极少量彩色绒光与柔软压缩回波，半透明、低位。",
    "motionDescription": "接触压痕先清楚后回弹，纤维光痕每次偏转不同，离键轻盈消散。",
    "material": "felt",
    "recipe": {
      "palette": "art31-10-keys",
      "background": "art31-10",
      "noteSkin": "art31-10-notes",
      "flash": "art31-10-fx",
      "motion": "art31-10-press"
    },
    "background": STANDALONE_IMAGE_URLS[131],
    "preview": STANDALONE_IMAGE_URLS[10],
    "effectName": "绒光回弹",
    "colors": {
      "left": "#726487",
      "right": "#a27530",
      "unknown": "#626e55",
      "white": "#e3d8be",
      "black": "#57485b",
      "ground": "#85707a",
      "edge": "#dfbc61"
    },
    "dark": true,
    "references": [
      {
        "title": "Stop Motion Clay",
        "url": "https://academy.aardman.com/stop-motion-clay",
        "takeaway": "参考手塑材料与定格空间的制作方法；陶土和针毡场景为原创媒介转译，不用原作角色。"
      },
      {
        "title": "On Weaving",
        "url": "https://www.albersfoundation.org/alberses/teaching/anni-albers/on-weaving",
        "takeaway": "参考经纬、材料表面和比例，转译成明亮哑光织物；区别于已有红金刺绣。"
      }
    ]
  },
  {
    "id": "art31-11",
    "number": "11",
    "name": "陶土晴场",
    "medium": "手塑软陶定格",
    "description": "手作桌面微型坡城，少量不规则圆角屋体在边缘，中央保留柔暖天空与平整陶土面。",
    "noteDescription": "轻压出的软陶短片，单一连续形状，边缘有微小手工起伏，深浅釉色读得清楚。",
    "impactDescription": "透明柔色压缩波与少量粉质色痕，不向上喷房子或陶块。",
    "motionDescription": "起音轻压、持键小幅呼吸、离键回弹后淡出，每次波形不一样。",
    "material": "clay",
    "recipe": {
      "palette": "art31-11-keys",
      "background": "art31-11",
      "noteSkin": "art31-11-notes",
      "flash": "art31-11-fx",
      "motion": "art31-11-press"
    },
    "background": STANDALONE_IMAGE_URLS[132],
    "preview": STANDALONE_IMAGE_URLS[11],
    "effectName": "柔陶压波",
    "colors": {
      "left": "#416d80",
      "right": "#ad624d",
      "unknown": "#8c783a",
      "white": "#e4d8ae",
      "black": "#49565c",
      "ground": "#c77360",
      "edge": "#d9b465"
    },
    "dark": true,
    "references": [
      {
        "title": "Stop Motion Clay",
        "url": "https://academy.aardman.com/stop-motion-clay",
        "takeaway": "参考手塑材料与定格空间的制作方法；陶土和针毡场景为原创媒介转译，不用原作角色。"
      },
      {
        "title": "Irfan Hadiaturrahman — 2026 CGconnect 3D Awards gallery entry",
        "url": "https://3dawards.chaos.com/contests/16-2026-cgconnect-3d-awards/gallery/36988/info",
        "takeaway": "参考建筑秩序与日常生活的空间关系；本案改成无人物的简洁舞台与微缩景观。"
      }
    ]
  },
  {
    "id": "art31-12",
    "number": "12",
    "name": "钛白盲浮雕",
    "medium": "哑光石膏浅浮雕",
    "description": "画面像一整块浅浮雕石膏板，外围少量建筑压纹与弧形浅槽，中央大块平滑平面，侧光显出毫米级深度。",
    "noteDescription": "浅浮雕短匣，灰蓝或铜红填芯，纸白倒角不形成后排叠片。",
    "impactDescription": "极薄的浮雕光脊与低位软影缓移，局部有微量冷暖反光。",
    "motionDescription": "每次浅槽光脊开口与倾角改变，离键柔影迅速回平。",
    "material": "plaster",
    "recipe": {
      "palette": "art31-12-keys",
      "background": "art31-12",
      "noteSkin": "art31-12-notes",
      "flash": "art31-12-fx",
      "motion": "art31-12-press"
    },
    "background": STANDALONE_IMAGE_URLS[133],
    "preview": STANDALONE_IMAGE_URLS[12],
    "effectName": "浮雕光脊",
    "colors": {
      "left": "#4c6b7c",
      "right": "#ae6656",
      "unknown": "#8c7c91",
      "white": "#e8e4d9",
      "black": "#777a7c",
      "ground": "#b4b3b3",
      "edge": "#ded0b5"
    },
    "dark": false,
    "references": [
      {
        "title": "Ancient Civilizations: Environment Design Winners Interview",
        "url": "https://magazine.artstation.com/2017/06/ancient-civilizations-environment-design-winners-interview/",
        "takeaway": "借鉴巨构尺度、焦点主次、反弹光及避免过度细化的方法；本案的材质与布局为原创转译。"
      },
      {
        "title": "Kinetic Rush — 3D Community Challenge",
        "url": "https://kineticrush.createwithclint.com/",
        "takeaway": "借用统一模板比较不同世界的控制思路；20案统一滚谱机位与短音为主的结构，不复制其动作。"
      }
    ]
  },
  {
    "id": "art31-13",
    "number": "13",
    "name": "影纸层台",
    "medium": "平面剪影与纸层",
    "description": "几层黑纸剪影只在边缘切出抽象舞台空间，中央留暖白或雾蓝空场，纸层阴影有深度。",
    "noteDescription": "色纸夹层般的单体短匣，外轮廓清楚、层纹限制在侧边，不做分离错层。",
    "impactDescription": "开放的彩影笔势和薄纸影带，透明软边，不出现实体纸翼。",
    "motionDescription": "每次影带的转向、开口和长度不同，离键由边缘消退。",
    "material": "paper",
    "recipe": {
      "palette": "art31-13-keys",
      "background": "art31-13",
      "noteSkin": "art31-13-notes",
      "flash": "art31-13-fx",
      "motion": "art31-13-press"
    },
    "background": STANDALONE_IMAGE_URLS[134],
    "preview": STANDALONE_IMAGE_URLS[13],
    "effectName": "剪影游带",
    "colors": {
      "left": "#597d91",
      "right": "#bc795e",
      "unknown": "#8e809f",
      "white": "#bfc4c1",
      "black": "#1d232a",
      "ground": "#b2b8bc",
      "edge": "#ced5cc"
    },
    "dark": false,
    "references": [
      {
        "title": "Relativity",
        "url": "https://www.nga.gov/artworks/54256-relativity",
        "takeaway": "馆方明确其媒材为石版画；提取黑灰线、纸白与多向透视，不复制原画阶梯或人物。"
      },
      {
        "title": "Ancient Civilizations: Environment Design Winners Interview",
        "url": "https://magazine.artstation.com/2017/06/ancient-civilizations-environment-design-winners-interview/",
        "takeaway": "借鉴巨构尺度、焦点主次、反弹光及避免过度细化的方法；本案的材质与布局为原创转译。"
      }
    ]
  },
  {
    "id": "art31-14",
    "number": "14",
    "name": "赛璐流昼",
    "medium": "动画赛璐璐环境",
    "description": "日间高架与简洁远城只在侧缘，以两到三阶硬阴影组织空间，中间保留宽阔晴空色域。",
    "noteDescription": "赛璐璐式单体短匣，一段深色芯与清楚高光面，轮廓利落。",
    "impactDescription": "开放的动画速度笔势、短反光片和低位颜色尾迹，不是金属能量环。",
    "motionDescription": "同音起音改变笔势方向、分叉和长短；长按保持连续，收尾快速。",
    "material": "cel",
    "recipe": {
      "palette": "art31-14-keys",
      "background": "art31-14",
      "noteSkin": "art31-14-notes",
      "flash": "art31-14-fx",
      "motion": "art31-14-press"
    },
    "background": STANDALONE_IMAGE_URLS[135],
    "preview": STANDALONE_IMAGE_URLS[14],
    "effectName": "赛璐速度笔",
    "colors": {
      "left": "#346c93",
      "right": "#c47633",
      "unknown": "#7c7094",
      "white": "#f1dfb1",
      "black": "#314653",
      "ground": "#82afd6",
      "edge": "#f8e8c7"
    },
    "dark": false,
    "references": [
      {
        "title": "Samurai Blue: Afterimage — Suzanne Awards 2024 entry",
        "url": "https://conference.blender.org/2024/festival/entries/577/",
        "takeaway": "官方确认其anime与Gooengine制作方向；本案转译为日间平涂环境与有限阴影级数。"
      },
      {
        "title": "Kinetic Rush — 3D Community Challenge",
        "url": "https://kineticrush.createwithclint.com/",
        "takeaway": "借用统一模板比较不同世界的控制思路；20案统一滚谱机位与短音为主的结构，不复制其动作。"
      }
    ]
  },
  {
    "id": "art31-15",
    "number": "15",
    "name": "体积涂绘",
    "medium": "三维笔触空间",
    "description": "少量有体积的粗细笔触在外围搭成漂浮空间，中央是低反差柔色空场，笔触有真实厚薄与转折。",
    "noteDescription": "单体厚笔触短芯，边缘略有颜料起伏但一眼可读，冷暖面内分层。",
    "impactDescription": "透明的彩色笔势轻卷，与不规则细划交织，形状各异而非同轨丝线。",
    "motionDescription": "起音短笔势，持键连贯游移，离键笔势分层稀薄；种子改变粗细和转折。",
    "material": "brush",
    "recipe": {
      "palette": "art31-15-keys",
      "background": "art31-15",
      "noteSkin": "art31-15-notes",
      "flash": "art31-15-fx",
      "motion": "art31-15-press"
    },
    "background": STANDALONE_IMAGE_URLS[136],
    "preview": STANDALONE_IMAGE_URLS[15],
    "effectName": "体积彩笔",
    "colors": {
      "left": "#396b83",
      "right": "#be6851",
      "unknown": "#8c7298",
      "white": "#e2d7be",
      "black": "#3e4651",
      "ground": "#61555f",
      "edge": "#e1b957"
    },
    "dark": true,
    "references": [
      {
        "title": "CATWALK — Suzanne Awards 2024 entry",
        "url": "https://conference.blender.org/2024/festival/entries/595/",
        "takeaway": "官方说明作品用Quill进行建模、动画和VFX，再用Blender着色合成；本案提取立体笔触的空间组织。"
      },
      {
        "title": "Synthetic Reality — Suzanne Awards 2024 entry",
        "url": "https://conference.blender.org/2024/festival/entries/626/",
        "takeaway": "参考其城市、动态海报、概念产品的跨媒介表达；本案自行设计材料与演奏布局。"
      }
    ]
  },
  {
    "id": "art31-16",
    "number": "16",
    "name": "偏振彩隙",
    "medium": "偏光显微材质",
    "description": "大面积近黑留白，外围只有少量透光材料截面及不规则偏振色带，色带宽缓而非等距线网。",
    "noteDescription": "透明深色短片，内部有局部彩色分区与清楚暗芯，短条也呈现厚薄。",
    "impactDescription": "低位不规则色散焦散和很薄的透光折面，亮部面积小且有多色层次。",
    "motionDescription": "每次色带开口、拐折和亮脊位置改变，持键缓慢偏移，离键淡去。",
    "material": "polarized",
    "recipe": {
      "palette": "art31-16-keys",
      "background": "art31-16",
      "noteSkin": "art31-16-notes",
      "flash": "art31-16-fx",
      "motion": "art31-16-press"
    },
    "background": STANDALONE_IMAGE_URLS[137],
    "preview": STANDALONE_IMAGE_URLS[16],
    "effectName": "偏振焦散",
    "colors": {
      "left": "#365c8a",
      "right": "#ab5971",
      "unknown": "#8b8057",
      "white": "#dfd7d1",
      "black": "#3e394f",
      "ground": "#000104",
      "edge": "#89c3b7"
    },
    "dark": true,
    "references": [
      {
        "title": "Polarized Light — Nikon Small World",
        "url": "https://www.nikonsmallworld.com/techniques/polarized-light",
        "takeaway": "官方作品目录含偏振光下的纤维、晶体与微观材料；本案探索分色透光面，不声称是其获奖作品复刻。"
      },
      {
        "title": "Abandoned Greenhouse | Hesa Yaseen, Environment Generalist",
        "url": "https://www.therookies.co/entries/36760",
        "takeaway": "借鉴透明度、粗糙度与合成层次的制作思路，不重复玻璃温室或绿雾森林。"
      }
    ]
  },
  {
    "id": "art31-17",
    "number": "17",
    "name": "柔胶微舱",
    "medium": "半透聚合物产品CG",
    "description": "微距产品摄影般的柔软聚合物壳体与内嵌结构只在侧缘，中央是干净的暖灰摄影台。",
    "noteDescription": "单体半透聚合物短匣，内嵌深色芯与细小面内色散，非两块叠片。",
    "impactDescription": "局部折射薄影、柔软压缩波与细小色散滑痕，保持通透。",
    "motionDescription": "每次压缩波和折射脊不同，持键缓变，离键轻回弹。",
    "material": "polymer",
    "recipe": {
      "palette": "art31-17-keys",
      "background": "art31-17",
      "noteSkin": "art31-17-notes",
      "flash": "art31-17-fx",
      "motion": "art31-17-press"
    },
    "background": STANDALONE_IMAGE_URLS[138],
    "preview": STANDALONE_IMAGE_URLS[17],
    "effectName": "柔胶折波",
    "colors": {
      "left": "#597a8c",
      "right": "#bd727b",
      "unknown": "#8a7f9b",
      "white": "#e9ddd9",
      "black": "#6c667b",
      "ground": "#a08e85",
      "edge": "#e9ba92"
    },
    "dark": false,
    "references": [
      {
        "title": "Synthetic Reality — Suzanne Awards 2024 entry",
        "url": "https://conference.blender.org/2024/festival/entries/626/",
        "takeaway": "参考其城市、动态海报、概念产品的跨媒介表达；本案自行设计材料与演奏布局。"
      },
      {
        "title": "Abandoned Greenhouse | Hesa Yaseen, Environment Generalist",
        "url": "https://www.therookies.co/entries/36760",
        "takeaway": "借鉴透明度、粗糙度与合成层次的制作思路，不重复玻璃温室或绿雾森林。"
      }
    ]
  },
  {
    "id": "art31-18",
    "number": "18",
    "name": "体素微光",
    "medium": "体素与微缩路径追踪",
    "description": "侧缘是精心控制块数的体素小型地形与低矮建筑，中央大块天空和静面保留读谱区。",
    "noteDescription": "细腻体素倒角短匣，外轮廓是一整块近矩形，少量像素侧纹留在内部。",
    "impactDescription": "少量低位像素光痕与透明阶梯折光，不喷出大方块。",
    "motionDescription": "像素尾迹的数量、错位和方向每次变化，持键微移，离键清楚收尾。",
    "material": "voxel",
    "recipe": {
      "palette": "art31-18-keys",
      "background": "art31-18",
      "noteSkin": "art31-18-notes",
      "flash": "art31-18-fx",
      "motion": "art31-18-press"
    },
    "background": STANDALONE_IMAGE_URLS[139],
    "preview": STANDALONE_IMAGE_URLS[18],
    "effectName": "阶梯光痕",
    "colors": {
      "left": "#477666",
      "right": "#ad6654",
      "unknown": "#7f7397",
      "white": "#e4d9b6",
      "black": "#4a565c",
      "ground": "#5b6981",
      "edge": "#e5c77a"
    },
    "dark": true,
    "references": [
      {
        "title": "MagicaVoxel — ephtracy",
        "url": "https://ephtracy.github.io/",
        "takeaway": "作者官方工具展示体素与路径追踪渲染；本案将离散块面转译为简洁微型世界。"
      },
      {
        "title": "Kinetic Rush — 3D Community Challenge",
        "url": "https://kineticrush.createwithclint.com/",
        "takeaway": "借用统一模板比较不同世界的控制思路；20案统一滚谱机位与短音为主的结构，不复制其动作。"
      }
    ]
  },
  {
    "id": "art31-19",
    "number": "19",
    "name": "蓝晒静物",
    "medium": "蓝晒摄影负形",
    "description": "深蓝感光纸般的平面空间，外围少量蕨形或抽象透明物的白色负影，中间蓝色留白，曝光边缘细腻。",
    "noteDescription": "白蓝曝光式单体短匣，深浅蓝芯和一小段铜色反光，边界清楚。",
    "impactDescription": "浅蓝化学扩散状光痕、银盐般细点与透明曝光边，不从键上长出植物。",
    "motionDescription": "每次扩散边缘与小光点位置不同，持键缓慢晕开，离键向外稀释。",
    "material": "cyanotype",
    "recipe": {
      "palette": "art31-19-keys",
      "background": "art31-19",
      "noteSkin": "art31-19-notes",
      "flash": "art31-19-fx",
      "motion": "art31-19-press"
    },
    "background": STANDALONE_IMAGE_URLS[140],
    "preview": STANDALONE_IMAGE_URLS[19],
    "effectName": "蓝晒晕边",
    "colors": {
      "left": "#234e78",
      "right": "#9d6943",
      "unknown": "#68778b",
      "white": "#e5e6db",
      "black": "#153955",
      "ground": "#01234b",
      "edge": "#afcbdc"
    },
    "dark": true,
    "references": [
      {
        "title": "Photographs of British Algae: Cyanotype Impressions — The Met",
        "url": "https://www.metmuseum.org/art/collection/search/286656",
        "takeaway": "馆方说明蓝晒摄影以实物置于感光纸上曝光；本案借鉴蓝白负形与曝光边缘。"
      },
      {
        "title": "Kinetic Rush — 3D Community Challenge",
        "url": "https://kineticrush.createwithclint.com/",
        "takeaway": "借用统一模板比较不同世界的控制思路；20案统一滚谱机位与短音为主的结构，不复制其动作。"
      }
    ]
  },
  {
    "id": "art31-20",
    "number": "20",
    "name": "点彩午梦",
    "medium": "互补色点彩绘画",
    "description": "外围用互补色点和短划建立明亮的抽象园景与光影，中央色点更疏、更柔，保持大色域。",
    "noteDescription": "单体釉彩短片，色点仅在面内，短条靠深色芯与薄亮边保持清楚。",
    "impactDescription": "稀疏彩色微点沿不重复的低弧扩散，局部透光薄痕连接，非单色发白粒子。",
    "motionDescription": "每次点群方向与密度有差异，长按轻续流，离键逐点淡去。",
    "material": "pointillist",
    "recipe": {
      "palette": "art31-20-keys",
      "background": "art31-20",
      "noteSkin": "art31-20-notes",
      "flash": "art31-20-fx",
      "motion": "art31-20-press"
    },
    "background": STANDALONE_IMAGE_URLS[141],
    "preview": STANDALONE_IMAGE_URLS[20],
    "effectName": "互补点流",
    "colors": {
      "left": "#3c717b",
      "right": "#b75c43",
      "unknown": "#8b718c",
      "white": "#e7ddb8",
      "black": "#3d5358",
      "ground": "#bfded3",
      "edge": "#e2b954"
    },
    "dark": false,
    "references": [
      {
        "title": "A Sunday on La Grande Jatte — Art Institute of Chicago",
        "url": "https://www.artic.edu/artworks/27992/a-sunday-on-la-grande-jatte-1884",
        "takeaway": "馆方说明互补色的点和短划并置；本案借鉴点彩色层，不复制原作人物或构图。"
      },
      {
        "title": "Kinetic Rush — 3D Community Challenge",
        "url": "https://kineticrush.createwithclint.com/",
        "takeaway": "借用统一模板比较不同世界的控制思路；20案统一滚谱机位与短音为主的结构，不复制其动作。"
      }
    ]
  }
].map(style=>Object.freeze({...style,recipe:Object.freeze(style.recipe),colors:Object.freeze(style.colors)})));

/** Local visual preferences. Static image decoding only; no audio or render loop. */
const THEME_PRESETS = Object.freeze({
  nocturne:{name:'松月听澜',palette:'nocturne-keys',background:'nocturne',noteSkin:'nocturne-notes',flash:'moontide-flow',motion:'weighted-press'},
  auroral:{name:'云汀晓色',palette:'auroral-keys',background:'auroral',noteSkin:'auroral-notes',flash:'ink-breath',motion:'gentle-press'},
  sidereal:{name:'星河回声',palette:'sidereal-keys',background:'sidereal',noteSkin:'sidereal-notes',flash:'stellar-vortex',motion:'porcelain-lift'},
  gilt:{name:'黑金音乐厅',palette:'gilt-keys',background:'gilt',noteSkin:'gilt-notes',flash:'sand-drift',motion:'weighted-press'},
  ricepaper:{name:'素纸墨琴',palette:'ricepaper-keys',background:'ricepaper',noteSkin:'ricepaper-notes',flash:'ink-breath',motion:'gentle-press'},
  ...Object.fromEntries(ART20_STYLES.map(style=>[style.id,{name:style.name,...style.recipe}])),
  'moontide-suite': {name:'月潮流光',palette:'moon-ivory',background:'stage-noir',noteSkin:'lunar-caustic',flash:'moontide-flow',motion:'weighted-press'},
  "ink-resonance": {name:"墨韵留声",palette:"ink-porcelain",background:"ink-paper",noteSkin:"ink-stud",flash:"ink-breath",motion:"gentle-press"},
  "sandgold-erosion": {name:"沙金风蚀",palette:"sandstone-bronze",background:"sandgold",noteSkin:"sand-amber",flash:"sand-drift",motion:"weighted-press"},
  "spectral-topology": {name:"光谱拓扑",palette:"spectral-glass",background:"spectral-field",noteSkin:"spectral-core",flash:"topology-wave",motion:"gentle-press"},
  "gravity-mercury": {name:"引力水银",palette:"mercury-chrome",background:"mercury-void",noteSkin:"mercury-mirror",flash:"gravity-lens",motion:"weighted-press"},
  "analog-afterimage": {name:"磁带余像",palette:"analog-ivory",background:"analog-grain",noteSkin:"analog-foil",flash:"scan-afterimage",motion:"gentle-press"},
  lake: {name:'烟湖琴案',palette:'ivory-satin',background:'lake',noteSkin:'classic',flash:'lake-refraction',motion:'gentle-press'},
  stellar: {name:'午夜薄纱',palette:'midnight-glass',background:'stellar',noteSkin:'classic',flash:'stellar-veil',motion:'porcelain-lift'},
  forest: {name:'静苔雾林',palette:'jade-porcelain',background:'forest',noteSkin:'classic',flash:'forest-breath',motion:'gentle-press'},
  court: {name:'借景斜廊',palette:'walnut-brass',background:'court',noteSkin:'classic',flash:'court-gleam',motion:'gentle-press'},
  crystal: {name:'折光琉庭',palette:'crystal-glass',background:'crystal',noteSkin:'crystal-ribbon',flash:'prism-bloom',motion:'spring-return'},
  orrery: {name:'曜金天仪',palette:'obsidian-gold',background:'orrery',noteSkin:'gilt-inlay',flash:'orrery-gold',motion:'hinge-press'},
  aurora: {name:'绢光云汐',palette:'aurora-enamel',background:'aurora',noteSkin:'aurora-silk',flash:'aurora-plume',motion:'velvet-pulse'},
  pearl: {name:'珠母潮庭',palette:'pearl-nacre',background:'pearl',noteSkin:'pearl-column',flash:'pearl-wake',motion:'hinge-press'},
  vitrail: {name:'万花琉窗',palette:'leaded-jewel',background:'vitrail',noteSkin:'vitrail-mosaic',flash:'vitrail-wings',motion:'spring-return'},
  lacquer: {name:'赤金羽宴',palette:'vermilion-lacquer',background:'lacquer',noteSkin:'lacquer-feather',flash:'golden-feathers',motion:'hinge-press'},
  copper: {name:'青铜星阙',palette:'oxidized-bronze',background:'copper',noteSkin:'copper-ridge',flash:'verdigris-shards',motion:'velvet-pulse'},
  origami: {name:'虹纸光庭',palette:'folded-paper',background:'origami',noteSkin:'origami-fold',flash:'paper-wings',motion:'spring-return'},
  cloisonne: {name:'珐华游园',palette:'peacock-enamel',background:'cloisonne',noteSkin:'enamel-cell',flash:'enamel-butterfly',motion:'weighted-press'},
  abyssal: {name:'渊光织海',palette:'abyssal-glaze',background:'abyssal',noteSkin:'abyss-glass',flash:'abyss-medusa',motion:'tidal-return'},
  inkstone: {name:'砚海流云',palette:'inkstone-silver',background:'inkstone',noteSkin:'ink-scroll',flash:'ink-fan',motion:'gentle-press'},
  velour: {name:'绛幕金霭',palette:'velour-gilt',background:'velour',noteSkin:'velvet-gilt',flash:'silk-resonance',motion:'weighted-press'},
  // Whole combinations reuse components; personal intensity and access preferences stay unchanged.
  'spark-crown-night': {name:'星冠夜奏',palette:'concert-ivory',background:'stage-noir',noteSkin:'luminous-core',flash:'spark-crown',motion:'weighted-press'},
  'stardust-nocturne': {name:'星尘夜奏',palette:'smokeoak-crescent',background:'stage-noir',noteSkin:'oak-moon-inlay',flash:'stellar-vortex',motion:'weighted-press'},
  'moonwhite-mist': {name:'月白雾河',palette:'moonwhite-inlay',background:'stage-noir',noteSkin:'moonwire-inlay',flash:'aurora-mist',motion:'weighted-press'},
  'flowing-nocturne': {name:'焰光流夜',palette:'crystal-glass',background:'stage-noir',noteSkin:'crystal-ribbon',flash:'breathing-plume',motion:'weighted-press'},
  'optic-nocturne': {name:'流光琴夜',palette:'concert-ivory',background:'stage-noir',noteSkin:'luminous-core',flash:'breathing-plume',motion:'weighted-press'},
  // Saved v1 preferences retain their original component IDs and appearance.
  bamboo: {name:'竹影纸笺',palette:'bamboo',background:'bamboo',noteSkin:'classic',flash:'halo',motion:'lift'},
  neon: {name:'霓虹夜航',palette:'neon',background:'neon',noteSkin:'classic',flash:'prism',motion:'bounce'},
  stars: {name:'星海回声',palette:'stars',background:'stars',noteSkin:'classic',flash:'starlight',motion:'swell'},
  landscape: {name:'山水长卷',palette:'landscape',background:'landscape',noteSkin:'classic',flash:'ripple',motion:'lift'},
});
// Approved five theme families share their original components and three note designs.
const FIVE_THEME_PACKS=Object.freeze([
  {
    "id": "ink-resonance",
    "name": "墨韵留声",
    "noteSkins": [
      {
        "id": "ink-stud",
        "name": "锋口墨钉",
        "designId": "03-A"
      },
      {
        "id": "ink-seal",
        "name": "朱砂印匣",
        "designId": "03-B"
      },
      {
        "id": "ink-layers",
        "name": "绢纸错层",
        "designId": "03-C"
      }
    ],
    "legacyNoteSkin": {
      "id": "ink-wash",
      "name": "纤纸墨痕"
    }
  },
  {
    "id": "sandgold-erosion",
    "name": "沙金风蚀",
    "noteSkins": [
      {
        "id": "sand-amber",
        "name": "蜜珀切片",
        "designId": "06-A"
      },
      {
        "id": "sand-inlay",
        "name": "蚀金镶槽",
        "designId": "06-B"
      },
      {
        "id": "sand-blades",
        "name": "风刃叠晶",
        "designId": "06-C"
      }
    ],
    "legacyNoteSkin": {
      "id": "mineral-strata",
      "name": "矿砂层理"
    }
  },
  {
    "id": "spectral-topology",
    "name": "光谱拓扑",
    "noteSkins": [
      {
        "id": "spectral-core",
        "name": "光核倒角",
        "designId": "07-A"
      },
      {
        "id": "spectral-latch",
        "name": "全息卡榫",
        "designId": "07-B"
      },
      {
        "id": "spectral-rails",
        "name": "折维双轨",
        "designId": "07-C"
      }
    ],
    "legacyNoteSkin": {
      "id": "holo-channel",
      "name": "光谱通道"
    }
  },
  {
    "id": "gravity-mercury",
    "name": "引力水银",
    "noteSkins": [
      {
        "id": "mercury-mirror",
        "name": "月汞镜粒",
        "designId": "09-A"
      },
      {
        "id": "mercury-frame",
        "name": "负像悬框",
        "designId": "09-B"
      },
      {
        "id": "mercury-facet",
        "name": "液铬错面",
        "designId": "09-C"
      }
    ],
    "legacyNoteSkin": {
      "id": "negative-chrome",
      "name": "负像镜铬"
    }
  },
  {
    "id": "analog-afterimage",
    "name": "磁带余像",
    "noteSkins": [
      {
        "id": "analog-foil",
        "name": "箔印短票",
        "designId": "10-A"
      },
      {
        "id": "analog-core",
        "name": "磁芯双色",
        "designId": "10-B"
      },
      {
        "id": "analog-sleeve",
        "name": "叠帧封套",
        "designId": "10-C"
      }
    ],
    "legacyNoteSkin": {
      "id": "printed-signal",
      "name": "印刷信号"
    }
  }
].map(pack=>Object.freeze({...pack,noteSkins:Object.freeze(pack.noteSkins.map(Object.freeze)),legacyNoteSkin:Object.freeze(pack.legacyNoteSkin)})));
const findThemeRecipe=value=>{
  for(const [id,preset]of Object.entries(THEME_PRESETS)){
    if(!['palette','background','flash','motion'].every(key=>preset[key]===value[key]))continue;
    if(preset.noteSkin===value.noteSkin)return {id,preset,label:preset.name};
    const pack=FIVE_THEME_PACKS.find(pack=>pack.id===id);
    const note=pack?.noteSkins.find(note=>note.id===value.noteSkin)??(pack?.legacyNoteSkin.id===value.noteSkin?pack.legacyNoteSkin:undefined);
    if(note)return {id,preset,label:preset.name+' · '+note.name};
  }
};
const THEME_BASELINE=Object.freeze({palette:'bamboo',background:'bamboo',noteSkin:'classic',flash:'none',motion:'none'});
// Each vertical painting has its own composition. Keep one image request on first open.
const artUrl = (i,offset=3) => STANDALONE_IMAGE_URLS[i+(globalThis.matchMedia?.('(max-aspect-ratio: 1/1)')?.matches?offset:0)];
const THEME_BACKGROUND_ASSETS=Object.freeze({
  get nocturne(){return artUrl(142)},get auroral(){return artUrl(143)},get sidereal(){return artUrl(144)},
  get gilt(){return artUrl(151,2)},get ricepaper(){return artUrl(152,2)},
  ...Object.fromEntries(ART20_STYLES.map(style=>[style.recipe.background,style.background])),
  "ink-paper":STANDALONE_IMAGE_URLS[37],
  "sandgold":STANDALONE_IMAGE_URLS[38],
  "spectral-field":STANDALONE_IMAGE_URLS[39],
  "mercury-void":STANDALONE_IMAGE_URLS[40],
  "analog-grain":STANDALONE_IMAGE_URLS[41],
  lake:STANDALONE_IMAGE_URLS[57],
  stellar:STANDALONE_IMAGE_URLS[58],
  forest:STANDALONE_IMAGE_URLS[59],
  court:STANDALONE_IMAGE_URLS[60],
  crystal:STANDALONE_IMAGE_URLS[61],
  orrery:STANDALONE_IMAGE_URLS[62],
  aurora:STANDALONE_IMAGE_URLS[63],
  pearl:STANDALONE_IMAGE_URLS[64],
  vitrail:STANDALONE_IMAGE_URLS[72],
  lacquer:STANDALONE_IMAGE_URLS[73],
  copper:STANDALONE_IMAGE_URLS[74],
  origami:STANDALONE_IMAGE_URLS[75],
  moonsea:STANDALONE_IMAGE_URLS[76],
  sakura:STANDALONE_IMAGE_URLS[77],
  skyborne:STANDALONE_IMAGE_URLS[78],
  rainport:STANDALONE_IMAGE_URLS[79],
  cloisonne:STANDALONE_IMAGE_URLS[90],
  abyssal:STANDALONE_IMAGE_URLS[91],
  inkstone:STANDALONE_IMAGE_URLS[92],
  velour:STANDALONE_IMAGE_URLS[93],
  eclipse:STANDALONE_IMAGE_URLS[94],
  frosthall:STANDALONE_IMAGE_URLS[95],
  ukiyo:STANDALONE_IMAGE_URLS[96],
  skyatlas:STANDALONE_IMAGE_URLS[97],
  'nacre-tide':STANDALONE_IMAGE_URLS[98],
});
const THEME_STORAGE_KEY='pianoroll:appearance:v1';
const THEME_FAVORITES_KEY='pianoroll:appearance-favorites:v1';
const THEME_CHOICES={palette:['nocturne-keys','auroral-keys','sidereal-keys','gilt-keys','ricepaper-keys',...ART20_STYLES.map(s=>s.recipe.palette),'moon-ivory',"ink-porcelain","sandstone-bronze","spectral-glass","mercury-chrome","analog-ivory",'concert-ivory','ivory-satin','midnight-glass','jade-porcelain','walnut-brass','crystal-glass','obsidian-gold','aurora-enamel','pearl-nacre','leaded-jewel','vermilion-lacquer','oxidized-bronze','folded-paper','peacock-enamel','abyssal-glaze','inkstone-silver','velour-gilt','moonwhite-inlay','smokeoak-crescent','celadon-relief','bamboo','neon','stars','landscape'],background:[...new Set([...Object.values(THEME_PRESETS).map(preset=>preset.background),'moonsea','sakura','skyborne','rainport','eclipse','frosthall','ukiyo','skyatlas','nacre-tide','stage-noir'])],noteSkin:['nocturne-notes','auroral-notes','sidereal-notes','gilt-notes','ricepaper-notes',...ART20_STYLES.map(s=>s.recipe.noteSkin),...FIVE_THEME_PACKS.flatMap(pack=>pack.noteSkins.map(note=>note.id)),'lunar-caustic','moonwire-flow','tidal-facet',"ink-wash","mineral-strata","holo-channel","negative-chrome","printed-signal",'luminous-core','classic','crystal-ribbon','gilt-inlay','aurora-silk','pearl-column','vitrail-mosaic','lacquer-feather','copper-ridge','origami-fold','enamel-cell','abyss-glass','ink-scroll','velvet-gilt','moonwire-inlay','oak-moon-inlay','celadon-ridge'],flash:[...ART20_STYLES.map(s=>s.recipe.flash),"lake-refraction","stellar-veil","forest-breath","court-gleam",'moontide-flow',"ink-breath","sand-drift","topology-wave","gravity-lens","scan-afterimage",'none','soft-halo','polar-star','clear-ring','gold-rays','prism-bloom','orrery-gold','aurora-plume','pearl-wake','vitrail-wings','golden-feathers','verdigris-shards','paper-wings','meteor-burst','petal-nebula','enamel-butterfly','abyss-medusa','ink-fan','silk-resonance','stellar-vortex','aurora-mist','breathing-plume','silk-stream','spark-crown','halo','prism','starlight','ripple'],motion:[...ART20_STYLES.map(s=>s.recipe.motion),'none','gentle-press','porcelain-lift','soft-pop','hinge-press','spring-return','velvet-pulse','weighted-press','tidal-return','lift','swell','bounce']};
const FX_INTENSITIES=['soft','radiant','bloom'];
const INTENSITY_FLASHES=new Set([...ART20_STYLES.map(s=>s.recipe.flash),"lake-refraction","stellar-veil","forest-breath","court-gleam",'moontide-flow',"ink-breath","sand-drift","topology-wave","gravity-lens","scan-afterimage",'prism-bloom','orrery-gold','aurora-plume','pearl-wake','vitrail-wings','golden-feathers','verdigris-shards','paper-wings','meteor-burst','petal-nebula','enamel-butterfly','abyss-medusa','ink-fan','silk-resonance','stellar-vortex','aurora-mist','breathing-plume','silk-stream','spark-crown']);
const APPROVED_EFFECTS=Object.freeze({...Object.fromEntries(ART20_STYLES.map(s=>[s.recipe.flash,{releaseMs:700,cleanupMs:2200,hints:{soft:"轻盈 · "+s.impactDescription,radiant:s.impactDescription,bloom:"盛放 · "+s.motionDescription}}])),"lake-refraction":{"releaseMs":850,"cleanupMs":2900,"hints":{"soft":"低伏的薄水面与局部洄纹，青瓷和淡铜映出水脊。","radiant":"每次起音生成不同水面弯折，冷暖折光随持键缓流。","bloom":"多层水脊与开放洄纹，密集乐句自动收敛旧尾迹。"}},"stellar-veil":{"releaseMs":850,"cleanupMs":2900,"hints":{"soft":"偏轴星幕轻轻扭转，细小银蓝星迹掠过暗处。","radiant":"星光薄幕内的折光缓慢游走，每次起音的弧度各异。","bloom":"局部色散与短星迹更丰富，保留弧面之间的暗隙。"}},"forest-breath":{"releaseMs":850,"cleanupMs":2900,"hints":{"soft":"一片轻透湿雾缓缓游移，透空处保留林间留白。","radiant":"灰绿、冷青和温金在连片湿雾中交融，每次形态各异。","bloom":"雾脊与内部微光更丰富，密集和弦仍保持透空。"}},"court-gleam":{"releaseMs":850,"cleanupMs":2900,"hints":{"soft":"一缕柔软斜照与少量浮尘，从键沿轻轻掠过。","radiant":"冷暖光面错动，微尘沿不同流线缓移，每次起音各异。","bloom":"断续折光与浮尘更精细，光面保持轻透与窄幅。"}},"moontide-flow":{"releaseMs":1650,"cleanupMs":4600,"hints":{"soft":"轻薄蓝金细流随持键回卷，离键渐散。","radiant":"主流与分叉细丝相互交织，细环落在暗隙。","bloom":"折边与流光更丰盈，保留副流之间的留白。"}},"ink-breath":{"releaseMs":850,"cleanupMs":3050,"hints":{"soft":"轻透墨面从落点铺开，飞白与细尾保留纸面。","radiant":"连片墨面随持键舒展，每次起音的偏向与弯曲各有变化。","bloom":"浓淡折脊与透空更丰富，泼墨铺展后轻盈散去。"}},"sand-drift":{"releaseMs":850,"cleanupMs":3050,"hints":{"soft":"少量矿尘贴近键沿横漂。","radiant":"暖金矿尘低位流动，亮点沿键沿轻散。","bloom":"细粒更丰盈，保持低矮风蚀层次。"}},"topology-wave":{"releaseMs":1150,"cleanupMs":3700,"hints":{"soft":"轻薄水膜低伏回流，局部折边透出青紫光。","radiant":"透明流面随持键卷曲，水脊交替映出青蓝与紫金。","bloom":"水膜厚薄与折光更丰富，保留水带间的透空。"}},"gravity-lens":{"releaseMs":1150,"cleanupMs":3700,"hints":{"soft":"少量银丝沿不同弧度回卷，离键轻盈收束。","radiant":"每次落键生成不同的银丝弧线，偏向与交错随之变化。","bloom":"银丝束数与舒展形态各有变化，保留暗心和开放的空隙。"}},"scan-afterimage":{"releaseMs":420,"cleanupMs":1470,"hints":{"soft":"短线触点与微弱扫描余像。","radiant":"清楚的彩色触线，短距扫描后留下余像。","bloom":"触线与局部余像更鲜明，保持纸面颗粒。"}}});
const THEME_CONTROLLERS=new WeakMap();
function normalizeThemeSettings(value){
  const source=value&&typeof value==='object'?value:{};
  // Prefer the concert set on a clean installation. Keep the legacy fallback for
  // a partially specified older recipe so that its other components stay intact.
  const fallback=value==null?THEME_PRESETS.nocturne:THEME_PRESETS.lake;
  const result={};
  for(const [key,choices]of Object.entries(THEME_CHOICES))result[key]=choices.includes(source[key])?source[key]:fallback[key];
  // Rejected unpublished studies close safely without changing the save format.
  if(source.flash==='gold-wire-revolve'||source.flash==='celadon-leaf-relief')result.flash='none';
  result.fxIntensity=FX_INTENSITIES.includes(source.fxIntensity)?source.fxIntensity:'radiant';
  result.guides=typeof source.guides==='boolean'?source.guides:true;
  result.reducedMotion=source.reducedMotion===true;
  return result;
}
const favoriteName=(value,index)=>typeof value==='string'?(Array.from(value.slice(0,80).replace(/[\u0000-\u001f\u007f]/g,'').trim()).slice(0,20).join('')||['搭配一','搭配二','搭配三'][index]):['搭配一','搭配二','搭配三'][index];
function readFavoriteSlots(raw){
  const empty=()=>[null,null,null];
  if(raw==null)return {slots:empty(),ignored:false};
  if(typeof raw!=='string'||raw.length>16384)return {slots:empty(),ignored:true};
  let value;try{value=JSON.parse(raw);}catch{return {slots:empty(),ignored:true};}
  if(value?.version!==1||!Array.isArray(value.slots))return {slots:empty(),ignored:true};
  let ignored=value.slots.length>3;
  const slots=Array.from({length:3},(_,index)=>{
    const row=value.slots[index];if(row==null)return null;
    const source=row.settings;
    if(!source||typeof source!=='object'||Array.isArray(source)){ignored=true;return null;}
    const settings=normalizeThemeSettings(source);
    if(Object.keys(settings).some(key=>!Object.hasOwn(source,key)||settings[key]!==source[key])){ignored=true;return null;}
    return {name:favoriteName(row.name,index),settings};
  });
  return {slots,ignored};
}
function decodeBackground(src,{signal}={}){
  return new Promise((resolve,reject)=>{
    const image=new Image();let finished=false;
    const cleanup=()=>{image.onload=null;image.onerror=null;signal?.removeEventListener('abort',abort);};
    const finish=error=>{if(finished)return;finished=true;cleanup();if(error)reject(error);else resolve();};
    const abort=()=>{image.removeAttribute('src');finish(Error('Background cancelled'));};
    image.decoding='async';
    image.onload=()=>{Promise.resolve().then(()=>typeof image.decode==='function'?image.decode():undefined).then(()=>{
      if(!image.naturalWidth||!image.naturalHeight)throw Error('Empty background');finish();
    }).catch(finish);};
    image.onerror=()=>finish(Error('Background unavailable'));
    if(signal?.aborted){abort();return;}
    signal?.addEventListener('abort',abort,{once:true});image.src=src;
  });
}
/** One live owner per document. Repeated creation reuses its original storage
 * and timers; dispose releases ownership before a later initialization.
 */
function createThemeController({document:doc,storage,timers=globalThis,imageLoader=decodeBackground,backgroundTimeoutMs=12000}={}){
  const existing=THEME_CONTROLLERS.get(doc);if(existing)return existing;
  const byId=id=>doc.getElementById(id),dialog=byId('themeDialog');
  let settings=normalizeThemeSettings(null),previewTimer,previewReleaseTimer,pendingBackground,disposed=false,previewActive=false,previewGeneration=0;
  let favorites=[null,null,null],favoritesReadFailed=false,favoritesVolatile=false,favoriteAction=0,favoriteMessage='只在此浏览器保存，不上传。';
  const decodedBackgrounds=new Set();
  const removeListeners=[];
  const listen=(target,type,callback)=>{
    const listener=event=>{if(!disposed)callback(event);};
    target.addEventListener(type,listener);
    removeListeners.push(()=>target.removeEventListener(type,listener));
  };
  try{settings=normalizeThemeSettings(JSON.parse(storage?.getItem(THEME_STORAGE_KEY)||'null'));}catch{}
  try{
    if(typeof storage?.getItem!=='function')throw Error('Storage unavailable');
    const loaded=readFavoriteSlots(storage.getItem(THEME_FAVORITES_KEY));favorites=loaded.slots;
    if(loaded.ignored)favoriteMessage='部分收藏数据无效，已忽略；当前搭配不受影响。';
  }catch{favoritesReadFailed=true;favoritesVolatile=true;favoriteMessage='此浏览器暂时无法读取收藏，新收藏仅本次有效。';}
  const initialSettings=settings;
  // A modern scene is visible only after its image has decoded successfully.
  if(THEME_BACKGROUND_ASSETS[settings.background])settings=normalizeThemeSettings({...THEME_BASELINE,fxIntensity:settings.fxIntensity,guides:settings.guides,reducedMotion:settings.reducedMotion});
  const presetButtons=[...dialog.querySelectorAll('[data-theme-preset]')];
  const backgroundButtons=[...dialog.querySelectorAll('[data-theme-background]')];
  const paletteButtons=[...dialog.querySelectorAll('[data-theme-palette]')];
  const flashButtons=[...dialog.querySelectorAll('[data-theme-flash]')];
  const noteSkinButtons=[...dialog.querySelectorAll('[data-theme-note-skin]')];
  const previewKeys=[...byId('themePreview').querySelectorAll('.key:not([data-preview-static])')];
  const favoriteControls=Array.from({length:3},(_,index)=>({name:byId('themeFavoriteName'+(index+1)),save:byId('themeFavoriteSave'+(index+1)),apply:byId('themeFavoriteApply'+(index+1)),clear:byId('themeFavoriteClear'+(index+1)),summary:byId('themeFavoriteSummary'+(index+1))}));
  const renderFavorites=()=>{
    for(const [index,controls]of favoriteControls.entries()){
      const row=favorites[index],name=row?.name||favoriteName(controls.name.value,index);
      controls.save.disabled=Boolean(pendingBackground);controls.apply.disabled=!row;controls.clear.disabled=!row;
      controls.save.setAttribute('aria-label','存当前搭配到'+favoriteName(controls.name.value,index));
      controls.apply.setAttribute('aria-label','应用'+name);controls.clear.setAttribute('aria-label','清除'+name);
      const match=row&&findThemeRecipe(row.settings);
      // The gallery renders a two-part miniature of custom choices, including
      // session-only favorites. No thumbnail or new field goes into storage.
      if(controls.summary.dataset){
        const choice=row?.settings;
        const instrument=choice&&Object.keys(THEME_PRESETS).find(k=>THEME_PRESETS[k].palette===choice.palette);
        controls.summary.dataset.parts=choice?[match?.id,choice.background,choice.palette,instrument].join('|'):'';
      }
      controls.summary.textContent=row?(match?.label||'自由搭配')+' · '+({soft:'轻盈',radiant:'华彩',bloom:'盛放'})[row.settings.fxIntensity]+(favoritesVolatile?' · 仅本次':''):'还未保存';
    }
    byId('themeFavoritesStatus').textContent=pendingBackground?'背景正在展开，完成后再存当前搭配。':favoriteMessage;
  };
  for(const [index,controls]of favoriteControls.entries())controls.name.value=favorites[index]?.name||favoriteName(null,index);
  const themeEvent=type=>doc.dispatchEvent?.(new CustomEvent(type,{detail:{...settings}}));
  const releasePreviewKeys=()=>{if(disposed)return;if(previewReleaseTimer!==undefined)timers.clearTimeout(previewReleaseTimer);previewReleaseTimer=undefined;for(const key of previewKeys)key.classList.remove('active');};
  const stopPreview=()=>{if(disposed)return;previewGeneration++;if(previewTimer!==undefined)timers.clearTimeout(previewTimer);previewTimer=undefined;releasePreviewKeys();if(previewActive){previewActive=false;themeEvent('pianoroll-theme-preview-stop');}};
  const apply=({notify=true}={})=>{
    for(const key of Object.keys(THEME_CHOICES)){doc.body.dataset[key]=settings[key];byId('theme'+key[0].toUpperCase()+key.slice(1)).value=settings[key];}
    doc.body.dataset.fxIntensity=settings.fxIntensity;byId('themeFxIntensity').value=settings.fxIntensity;
    const supportsIntensity=INTENSITY_FLASHES.has(settings.flash);
    byId('themeFxIntensity').disabled=!supportsIntensity||settings.reducedMotion;
    const intensityHint=APPROVED_EFFECTS[settings.flash]?.hints[settings.fxIntensity]??(settings.flash==='spark-crown'?({soft:'轻盈 · 近白亮根与轻盈星沫，给密集乐句留白。',radiant:'华彩 · 明亮触芯、蓝金星冠与分层细尘，离键渐散。',bloom:'盛放 · 星冠更丰盈，近光更鲜明，保留相邻音的暗隙。'})[settings.fxIntensity]:settings.flash==='silk-stream'?({soft:'轻盈 · 短束起音，流丝轻升，离键余光更克制。',radiant:'华彩 · 短束起音、流丝上升与离键余光，层次清晰。',bloom:'盛放 · 短束起音更鲜明，流丝上升，离键余光更丰盈。'})[settings.fxIntensity]:settings.flash==='breathing-plume'?({soft:'轻盈 · 近白触点与轻薄光焰，给密集乐句留白。',radiant:'华彩 · 近白触点、层叠光焰与持键流动，离键渐散。',bloom:'盛放 · 光焰更明亮，保留触点与上方留白。'})[settings.fxIntensity]:settings.flash==='aurora-mist'?({soft:'轻盈 · 触点微亮，薄雾轻卷，给快速乐句留白。',radiant:'华彩 · 紫蓝光雾随持键渐起，离键分层散开。',bloom:'盛放 · 近光与远雾更丰盈，仍保留每个落键的位置。'})[settings.fxIntensity]:settings.flash==='stellar-vortex'?({soft:'轻盈 · 柔和触芯与轻薄细尘，给密集乐句留白。',radiant:'华彩 · 明亮触芯、手色辉光与上行细尘，离键渐散。',bloom:'盛放 · 触芯更鲜明，辉光更丰盈，保持键位分明。'})[settings.fxIntensity]:({soft:'轻盈 · 收拢光效，给密集乐句更多留白。',radiant:'华彩 · 保留完整花冠与清晰层次。',bloom:'盛放 · 更宽阔的光效，欣赏完整绽放。'})[settings.fxIntensity]);
    byId('themeFxIntensityHint').textContent=settings.flash==='none'?'触击光效已关闭，强度偏好已保留。':settings.reducedMotion?'减少动态已开启，强度偏好已保留。':!supportsIntensity?'当前为轻光特效，保持原有强度。':intensityHint;
    doc.body.dataset.guides=String(settings.guides);doc.body.dataset.reducedMotion=String(settings.reducedMotion);
    byId('themeGuides').checked=settings.guides;byId('themeReducedMotion').checked=settings.reducedMotion;
    const match=findThemeRecipe(settings);
    const baseline=Object.keys(THEME_BASELINE).every(key=>settings[key]===THEME_BASELINE[key]);
    byId('themeCurrent').textContent=baseline?'基准竹影':match?match.label:'自由搭配';
    if(byId('themeCalmCurrent'))byId('themeCalmCurrent').textContent=['lake','stellar','forest','court'].includes(match?.id)?'当前 · '+match.preset.name:'展开查看四套静谧氛围';
    for(const button of presetButtons)button.setAttribute('aria-pressed',String(button.dataset.themePreset===match?.id));
    for(const button of backgroundButtons)button.setAttribute('aria-pressed',String(button.dataset.themeBackground===settings.background));
    for(const button of paletteButtons)button.setAttribute('aria-pressed',String(button.dataset.themePalette===settings.palette));
    for(const button of flashButtons)button.setAttribute('aria-pressed',String(button.dataset.themeFlash===settings.flash));
    for(const button of noteSkinButtons)button.setAttribute('aria-pressed',String(button.dataset.themeNoteSkin===settings.noteSkin));
    // Read the names from the existing selects: the visual cabinet and native
    // controls share one accepted recipe, including during background decoding.
    for(const key of Object.keys(THEME_CHOICES)){
      const suffix=key[0].toUpperCase()+key.slice(1),control=byId('theme'+suffix);
      const label=[...(control.options??[])].find(option=>option.value===settings[key])?.textContent?.split(' · ')[0]||settings[key];
      if(byId('themeRecipe'+suffix))byId('themeRecipe'+suffix).textContent=label;
      if(key==='palette'&&byId('themeMaterialCurrent'))byId('themeMaterialCurrent').textContent='当前 · '+label;
    }
    if(byId('themeRecipeIntensity'))byId('themeRecipeIntensity').textContent=({soft:'轻盈',radiant:'华彩',bloom:'盛放'})[settings.fxIntensity];
    byId('themeBaseline')?.setAttribute('aria-pressed',String(baseline));
    renderFavorites();
    const meta=doc.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content',ART20_STYLES.find(s=>s.recipe.palette===settings.palette)?.colors.ground??({'nocturne-keys':'#0b1925','auroral-keys':'#e9dfc9','sidereal-keys':'#07121f','gilt-keys':'#191512','ricepaper-keys':'#f5efdf','moon-ivory':'#eee7d8','ink-porcelain':'#e9e1d2','sandstone-bronze':'#bb9560','spectral-glass':'#061321','mercury-chrome':'#040506','analog-ivory':'#ecd6ac','ivory-satin':'#e9e6de','midnight-glass':'#111821','jade-porcelain':'#dbe2d8','walnut-brass':'#e8e1d5','crystal-glass':'#172c44','obsidian-gold':'#12191b','aurora-enamel':'#172a35','pearl-nacre':'#233c48','leaded-jewel':'#191c37','vermilion-lacquer':'#2b1218','oxidized-bronze':'#152a2a','folded-paper':'#eee9dc','peacock-enamel':'#102b32','abyssal-glaze':'#041426','inkstone-silver':'#15212a','velour-gilt':'#241922','moonwhite-inlay':'#edf0e7','smokeoak-crescent':'#211e1a','celadon-relief':'#e7eee7',bamboo:'#f5f2e9',neon:'#100c27',stars:'#09172d',landscape:'#efe7d5'})[settings.palette]);
    if(notify)themeEvent('pianoroll-theme-change');
  };
  const save=()=>{try{if(typeof storage?.setItem!=='function')throw Error('Storage unavailable');storage.setItem(THEME_STORAGE_KEY,JSON.stringify(settings));byId('themeSaveStatus').textContent='搭配已记在此浏览器';}catch{byId('themeSaveStatus').textContent='此浏览器无法保存，当前搭配仅本次有效';}};
  const preview=()=>{
    if(disposed)return;
    stopPreview();
    for(const key of previewKeys){key.dataset.strike=key.dataset.strike==='a'?'b':'a';key.classList.add('active');}
    previewActive=true;
    const effectTiming=APPROVED_EFFECTS[settings.flash];
    if(effectTiming){
      const generation=previewGeneration;
      previewReleaseTimer=timers.setTimeout(()=>{if(!disposed&&generation===previewGeneration)releasePreviewKeys();},effectTiming.releaseMs);
      previewTimer=timers.setTimeout(()=>{if(!disposed&&generation===previewGeneration)stopPreview();},effectTiming.cleanupMs);
    }else if(settings.flash==='spark-crown'){
      const generation=previewGeneration;
      previewReleaseTimer=timers.setTimeout(()=>{if(!disposed&&generation===previewGeneration)releasePreviewKeys();},1450);
      previewTimer=timers.setTimeout(()=>{if(!disposed&&generation===previewGeneration)stopPreview();},4400);
    }else if(settings.flash==='aurora-mist'||settings.flash==='breathing-plume'||settings.flash==='silk-stream'){
      const generation=previewGeneration;
      previewReleaseTimer=timers.setTimeout(()=>{if(!disposed&&generation===previewGeneration)releasePreviewKeys();},900);
      previewTimer=timers.setTimeout(()=>{if(!disposed&&generation===previewGeneration)stopPreview();},3300);
    }else previewTimer=timers.setTimeout(stopPreview,1400);
    themeEvent('pianoroll-theme-preview');
  };
  const cancelBackground=()=>{
    if(!pendingBackground)return;
    const request=pendingBackground;pendingBackground=undefined;request.settled=true;
    timers.clearTimeout(request.timer);request.abort.abort();request.resolve(false);
    renderFavorites();
  };
  // Legacy/component changes stay synchronous. A new undecoded scene returns
  // Promise<boolean>; only the latest accepted transaction can write storage.
  const change=(patch,{persist=true}={})=>{
    if(disposed)return false;
    favoriteAction++;
    stopPreview();cancelBackground();
    const next=normalizeThemeSettings({...settings,...patch}),src=THEME_BACKGROUND_ASSETS[next.background];
    const commit=()=>{
      if(disposed)return false;
      // Historical strikes must not replay when a different flash is selected.
      // Keep onset ownership and the preview's alternating phase intact.
      if(next.flash!==settings.flash)for(const key of byId('keyboard')?.children??[])delete key.dataset.strike;
      settings=next;apply();if(persist)save();return true;
    };
    if(!src||decodedBackgrounds.has(next.background))return commit();
    const abort=new AbortController();let loading;
    try{loading=imageLoader(src,{signal:abort.signal});}
    catch{byId('themeSaveStatus').textContent='背景未能加载，保留当前搭配';return false;}
    if(!loading||typeof loading.then!=='function'){decodedBackgrounds.add(next.background);return commit();}
    apply({notify:false});byId('themeSaveStatus').textContent='正在展开背景画卷…';
    return new Promise(resolve=>{
      const request={abort,resolve,settled:false,timer:undefined};pendingBackground=request;renderFavorites();
      const finish=accepted=>{
        if(request.settled)return;
        request.settled=true;timers.clearTimeout(request.timer);
        if(disposed||pendingBackground!==request){resolve(false);return;}
        pendingBackground=undefined;
        if(accepted){decodedBackgrounds.add(next.background);commit();if(!persist)byId('themeSaveStatus').textContent='搭配仅保存在此浏览器，可随时更换。';}
        else{abort.abort();byId('themeSaveStatus').textContent='背景未能加载，保留当前搭配';renderFavorites();}
        resolve(accepted);
      };
      request.timer=timers.setTimeout(()=>finish(false),backgroundTimeoutMs);
      Promise.resolve(loading).then(()=>finish(true),()=>finish(false));
    });
  };
  const changeAndPreview=patch=>{
    const accepted=change(patch);
    if(accepted&&typeof accepted.then==='function')accepted.then(ok=>{if(ok&&!disposed&&dialog.open)preview();});
    else if(accepted)preview();
  };
  const persistFavorites=()=>{
    try{if(favoritesReadFailed||typeof storage?.setItem!=='function')throw Error('Storage unavailable');storage.setItem(THEME_FAVORITES_KEY,JSON.stringify({version:1,slots:favorites}));favoritesVolatile=false;return true;}
    catch{favoritesVolatile=true;return false;}
  };
  const saveFavorite=index=>{
    if(disposed||pendingBackground)return;
    favoriteAction++;const name=favoriteName(favoriteControls[index].name.value,index);
    favorites[index]={name,settings:{...settings}};favoriteControls[index].name.value=name;
    favoriteMessage=persistFavorites()?'「'+name+'」已保存在此浏览器。':'「'+name+'」已暂存，仅本次有效。';renderFavorites();
  };
  const applyFavorite=index=>{
    if(disposed||!favorites[index])return;
    const row=favorites[index],accepted=change(row.settings),action=++favoriteAction;
    const finish=ok=>{if(disposed||action!==favoriteAction)return;favoriteMessage=ok?'已应用「'+row.name+'」'+(favoritesVolatile?'（收藏仅本次有效）。':'。'):'未能应用「'+row.name+'」，保留当前搭配。';renderFavorites();if(ok&&dialog.open)preview();};
    if(accepted&&typeof accepted.then==='function')accepted.then(finish);else finish(accepted);
  };
  const clearFavorite=index=>{
    if(disposed||!favorites[index])return;
    favoriteAction++;const name=favorites[index].name;favorites[index]=null;favoriteControls[index].name.value=favoriteName(null,index);
    favoriteMessage=persistFavorites()?'已清除「'+name+'」。':'本次已清除「'+name+'」，浏览器未能保存，刷新后可能恢复原收藏。';renderFavorites();
  };
  const dispose=()=>{
    if(disposed)return;
    stopPreview();cancelBackground();disposed=true;
    for(const remove of removeListeners)remove();
    removeListeners.length=0;
    if(THEME_CONTROLLERS.get(doc)===controller)THEME_CONTROLLERS.delete(doc);
    if(dialog.open){dialog.close();byId('themeButton').focus?.();}
  };
  const controller={getSettings:()=>({...settings}),change,preview,stopPreview,dispose,ready:undefined};
  try{
    for(const [button,target]of [['art20JumpScenes','art20Title'],['art20JumpMix','themeMixControls'],['art20JumpPreview','themePreview'],['art20JumpFavorites','themeFavorites']])if(byId(button))listen(byId(button),'click',()=>{const node=byId(target);if(!node)return;if(node.tagName==='DETAILS')node.open=true;node.scrollIntoView?.({block:'start',behavior:'auto'});});
    for(const [index,controls]of favoriteControls.entries()){
      listen(controls.name,'change',()=>{controls.name.value=favoriteName(controls.name.value,index);renderFavorites();});
      listen(controls.save,'click',()=>saveFavorite(index));listen(controls.apply,'click',()=>applyFavorite(index));listen(controls.clear,'click',()=>clearFavorite(index));
    }
    for(const button of presetButtons)listen(button,'click',()=>changeAndPreview(THEME_PRESETS[button.dataset.themePreset]));
    for(const button of backgroundButtons)listen(button,'click',()=>changeAndPreview({background:button.dataset.themeBackground}));
    for(const button of paletteButtons)listen(button,'click',()=>changeAndPreview({palette:button.dataset.themePalette}));
    for(const button of flashButtons)listen(button,'click',()=>changeAndPreview({flash:button.dataset.themeFlash}));
    for(const button of noteSkinButtons)listen(button,'click',()=>changeAndPreview({noteSkin:button.dataset.themeNoteSkin}));
    for(const key of Object.keys(THEME_CHOICES))listen(byId('theme'+key[0].toUpperCase()+key.slice(1)),'change',e=>changeAndPreview({[key]:e.target.value}));
    listen(byId('themeFxIntensity'),'change',e=>changeAndPreview({fxIntensity:e.target.value}));
    listen(byId('themeGuides'),'change',e=>change({guides:e.target.checked}));
    listen(byId('themeReducedMotion'),'change',e=>change({reducedMotion:e.target.checked}));
    listen(byId('themePreviewButton'),'click',()=>{
      // Bring the complete testbed into the panel's padded viewing space once.
      // Component selection still previews in place without moving the user.
      byId('themePreview').scrollIntoView?.({block:'center',inline:'nearest',behavior:'instant'});
      preview();
    });
    listen(byId('themeReset'),'click',()=>change({...THEME_BASELINE,fxIntensity:'radiant',guides:true,reducedMotion:false}));
    if(byId('themeBaseline'))listen(byId('themeBaseline'),'click',()=>change(THEME_BASELINE));
    listen(byId('themeButton'),'click',()=>dialog.showModal());
    listen(byId('themeClose'),'click',()=>dialog.close());
    listen(dialog,'close',()=>{
      // close is queued: a replacement owner may already have reopened it.
      if(dialog.open)return;
      stopPreview();byId('themeButton').focus?.();
    });
    apply();
    controller.ready=Promise.resolve(change(initialSettings,{persist:false}));
  }catch(error){dispose();throw error;}
  THEME_CONTROLLERS.set(doc,controller);
  return controller;
}
if(globalThis.document?.documentElement&&document.getElementById('themeDialog')){
  let themeStorage;try{themeStorage=globalThis.localStorage;}catch{}
  createThemeController({document,storage:themeStorage});
}

const {ART20_PROFILES}=(()=>{/* Twenty visual materials. The host supplies time and owns Canvas/DPR/RAF.
 * No audio, DOM, images, timers or per-frame Canvas allocation is used here.
 * Source coordinates and release times are seconds in the energy host contract.
 */
const A20_KEYS=8,A20_RECORDS=128,A20_SOURCES=2,A20_TAIL=1.35,A20_TAU=Math.PI*2;
const A20_HANDS=Object.freeze(['left','right','unknown']);
const A20_QUALITIES=Object.freeze({soft:{gain:.72,detail:2},radiant:{gain:.94,detail:3},bloom:{gain:1.08,detail:4}});
const A20_MATERIALS=Object.freeze([
  ['wet-basalt','#62bcc4','#e5af72'],['terracotta-shadow','#d88758','#739fb0'],
  ['chromatic-room','#ef8b9c','#a8ca7b'],['cast-colour','#4baeb7','#e387ad'],
  ['ion-contact','#67c3cc','#dfb578'],['biomorphic-arcs','#e69159','#758ac8'],
  ['lithographic-edge','#526a7c','#b96950'],['porous-caustic','#89c8c3','#d9b58a'],
  ['woven-weft','#4f7295','#c78463'],['felt-compression','#a18ec5','#cbaa51'],
  ['clay-return','#ce855e','#74aaa5'],['plaster-rake','#b6afa0','#7e9ca6'],
  ['paper-shadow','#bc7899','#719dbb'],['cel-speed','#4ea5b9','#e8a75c'],
  ['volume-brush','#aa88bc','#e3ac71'],['polarized-film','#68bfc2','#d889aa'],
  ['polymer-return','#85b7ba','#dc9eaa'],['voxel-trace','#8fa6cf','#c5b176'],
  ['cyanotype-exposure','#75b7d1','#c8d9bd'],['pointillist-flow','#79aa91','#e39a6a'],
].map(Object.freeze));
function a20Hash(v){v=Math.imul(v^(v>>>16),0x45d9f3b);v=Math.imul(v^(v>>>16),0x45d9f3b);return((v^(v>>>16))>>>0)/4294967296;}
function a20Clamp(x){return Math.max(0,Math.min(1,x));}
function a20Smooth(x){x=a20Clamp(x);return x*x*(3-2*x);}
function a20Colour(value){if(typeof value!=='string'||!/^#[\da-f]{6}$/i.test(value))throw TypeError('Art colours must be #rrggbb');return value.toLowerCase();}
function a20Mix(a,b,t){const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);let out=0;for(let s=0;s<24;s+=8)out|=Math.round(((x>>>s)&255)*(1-t)+((y>>>s)&255)*t)<<s;return'#'+out.toString(16).padStart(6,'0');}
function a20Rgba(c,a){const n=parseInt(c.slice(1),16);return`rgba(${n>>>16},${n>>>8&255},${n&255},${a20Clamp(a)})`;}
function a20Valid(r,t){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(r.paintEnd===Infinity||Number.isFinite(r.paintEnd))&&r.paintEnd>=r.paintStart&&t>=r.paintStart&&t-r.paintEnd<A20_TAIL;}
function a20Better(a,b,t){return(t<a.paintEnd)!==(t<b.paintEnd)?t<a.paintEnd:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}

function createArt20Painter({kind}){
  if(!Number.isInteger(kind)||kind<0||kind>=20)throw TypeError('Unknown art material');
  const material=A20_MATERIALS[kind];
  let disposed=false,ready=false,intensity='radiant',tone='dark',paintCalls=0,keys=0,selectedCount=0,omitted=0;
  let colours={left:material[1],right:material[2],unknown:'#9f99b4'};
  const body=new Array(3),edge=new Array(3),cool=new Array(3),warm=new Array(3),shadow=new Array(3);
  const order=new Uint16Array(A20_RECORDS),selected=new Uint16Array(A20_KEYS*A20_SOURCES),pitches=new Int16Array(A20_KEYS),counts=new Uint8Array(A20_KEYS),serials=new Float64Array(A20_RECORDS),bounds=new Float64Array(4);
  const result={available:true,active:0,contacts:0,plumes:0,sourceWindows:0,omittedRecords:0,drawCalls:0,mist:0,newEmissions:0,omittedBirths:0,bounds};
  function wipe(){result.available=!disposed;for(const key of ['active','contacts','plumes','sourceWindows','omittedRecords','drawCalls','mist','newEmissions','omittedBirths'])result[key]=0;bounds.fill(0);}
  function reset(){wipe();serials.fill(0);}
  function configure(patch={}){
    if(disposed)throw Error('Art painter disposed');
    const quality=patch.intensity??intensity,ground=patch.tone??tone,next={...colours};
    if(!Object.hasOwn(A20_QUALITIES,quality))throw TypeError('Unknown art quality');
    if(ground!=='dark'&&ground!=='light')throw TypeError('Unknown art tone');
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Art colours must be an object');for(const h of A20_HANDS)if(Object.hasOwn(patch.colors,h))next[h]=a20Colour(patch.colors[h]);}
    const changed=!ready||quality!==intensity||ground!==tone||A20_HANDS.some(h=>next[h]!==colours[h]);
    for(let h=0;h<3;h++){
      const c=next[A20_HANDS[h]];
      body[h]=a20Mix(c,ground==='light'?'#39474d':'#bccfd1',.16);
      edge[h]=a20Mix(c,ground==='light'?'#203b49':'#e5e9da',.50);
      cool[h]=a20Mix(c,material[1],.57);
      warm[h]=a20Mix(c,material[2],.65);
      shadow[h]=a20Mix(c,'#172e3d',ground==='light'?.65:.31);
    }
    colours=next;intensity=quality;tone=ground;ready=true;if(changed)reset();return changed;
  }
  function collect(records,indices,count,time){
    let n=0;keys=selectedCount=omitted=0;counts.fill(0);pitches.fill(-1);
    for(let i=0;i<Math.min(A20_RECORDS,count);i++){
      const slot=indices[i];if(!Number.isInteger(slot)||slot<0||slot>=A20_RECORDS||!a20Valid(records[slot],time))continue;
      let at=n;while(at&&a20Better(records[slot],records[order[at-1]],time)){order[at]=order[at-1];at--;}
      order[at]=slot;n++;
    }
    for(let i=0;i<n;i++){
      const slot=order[i],pitch=records[slot].pitch;let k=0;while(k<keys&&pitches[k]!==pitch)k++;
      if(k===keys){if(keys===A20_KEYS){omitted++;continue;}pitches[keys++]=pitch;}
      if(counts[k]===A20_SOURCES){omitted++;continue;}selected[k*A20_SOURCES+counts[k]++]=slot;selectedCount++;
    }
  }
  function fill(ctx,alpha,style,rule){if(alpha<.001)return;ctx.globalAlpha=a20Clamp(alpha);ctx.fillStyle=style;ctx.fill(rule);result.drawCalls++;}
  function stroke(ctx,alpha,style,width=1){if(alpha<.001)return;ctx.globalAlpha=a20Clamp(alpha);ctx.strokeStyle=style;ctx.lineWidth=width;ctx.stroke();result.drawCalls++;}
  function dot(ctx,x,y,rx,ry,a,c){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,A20_TAU);fill(ctx,a,c);}
  function bandGradient(ctx,w,h,c1,c2){const g=ctx.createLinearGradient(-w,0,w,-h);g.addColorStop(0,a20Rgba(c1,0));g.addColorStop(.24,a20Rgba(c1,.76));g.addColorStop(.54,a20Rgba(c2,.48));g.addColorStop(.76,a20Rgba(c1,.67));g.addColorStop(1,a20Rgba(c2,0));return g;}
  function crest(ctx,w,h,bend,phase){
    ctx.beginPath();ctx.moveTo(-w,-2);
    ctx.bezierCurveTo(-w*.6+bend,-h*.48,-w*.28,-h*(.63+phase*.09),w*.08,-h*.52);
    ctx.bezierCurveTo(w*.43,-h*.36,w*.71+bend,-h*.96,w,-h*.54);
    ctx.bezierCurveTo(w*.73,-h*.58,w*.58,-h*.32,w*.18,-h*.26);
    ctx.bezierCurveTo(-w*.23,-h*.12,-w*.59,-h*.18,-w,-2);ctx.closePath();
  }
  function wetBasalt(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.14+a20Hash(seed+7)*.51),rise=(25+a20Hash(seed+19)*15)*grow,bend=Math.sin(age*.8+seed%17)*span*.13;
    const film=bandGradient(ctx,span,rise,cool[h],warm[h]);
    crest(ctx,span,rise,bend,Math.sin(age*.7));fill(ctx,a*.21,film);
    // A narrow folded meniscus gives the wet material depth against the
    // background's rain. The broad water stays transparent; only its fold
    // receives a cool-to-warm highlight and a soft refracted underside.
    ctx.beginPath();ctx.moveTo(-span*.68,-rise*.17);ctx.bezierCurveTo(-span*.27+bend,-rise*.73,span*.08,-rise*.24,span*.56,-rise*.57);
    stroke(ctx,a*.33,film,3.1);stroke(ctx,a*.63,film,1.0);
    for(let j=0;j<3;j++){
      const f=.36+j*.19,shift=(a20Hash(seed+73*j)-.5)*span*.25;
      ctx.beginPath();ctx.moveTo(-span*f+shift,-2-j*2);ctx.bezierCurveTo(-span*.29+shift,-rise*(.4+j*.13),span*.18+bend,-rise*(.2+j*.15),span*f,-rise*.38);
      stroke(ctx,a*(.46-j*.10),j&1?warm[h]:edge[h],j===0?1.2:.65);
    }
    for(let j=0;j<detail+1;j++){
      const r=a20Hash(seed+137*j+47),u=(age*.31+r)%1,x=(r-.5)*span*1.65,y=-(5+u*rise*.70);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+1.3,y+3+r*3);stroke(ctx,a*Math.sin(u*Math.PI)*.52,j&1?cool[h]:warm[h],.65);
    }
  }
  function terraShadow(ctx,w,h,seed,age,a,grow){
    const span=w*(1.3+a20Hash(seed+23)*.4),rise=(20+a20Hash(seed+31)*17)*grow,slant=(a20Hash(seed+29)-.5)*.7,sway=Math.sin(age*.4+seed%9)*5;
    ctx.save();ctx.transform(1,slant*.14,slant*.5,1,0,0);
    for(let j=0;j<3;j++){
      const x=(-.55+j*.35)*span+sway*(j+1)*.4,r=rise*(1-j*.20);
      ctx.beginPath();ctx.moveTo(x-span*.27,-1);ctx.lineTo(x-span*.03,-r);ctx.quadraticCurveTo(x+span*.22,-r*1.05,x+span*.37,-r*.82);ctx.lineTo(x+span*.12,-2);ctx.closePath();
      fill(ctx,a*(j===0?.13:.07),j===1?cool[h]:shadow[h]);
      ctx.beginPath();ctx.moveTo(x-span*.05,-r*.87);ctx.quadraticCurveTo(x+span*.12,-r*.99,x+span*.28,-r*.84);stroke(ctx,a*.42,j===1?warm[h]:edge[h],.9);
    }
    ctx.restore();
  }
  function colourRoom(ctx,w,h,seed,age,a,grow){
    const span=w*(1+a20Hash(seed+7)*.55),rise=(29+a20Hash(seed+41)*20)*grow;
    for(let j=0;j<3;j++){
      const shift=Math.sin(age*.48+seed%11+j*1.7)*span*.13,top=rise*(.65+j*.13),g=bandGradient(ctx,span,top,j===1?warm[h]:cool[h],j===2?body[h]:warm[h]);
      ctx.beginPath();ctx.moveTo(-span*.84,-2);ctx.bezierCurveTo(-span*.60,-top*.48,-span*.32+shift,-top*.96,span*.14+shift,-top*.84);ctx.bezierCurveTo(span*.55+shift,-top*.68,span*.82,-top*.31,span*.91,-top*.13);ctx.bezierCurveTo(span*.35,-top*.42,-span*.19,-top*.36,-span*.84,-2);ctx.closePath();
      fill(ctx,a*(j===1?.13:.08),g);
      ctx.beginPath();ctx.moveTo(-span*.4+shift,-top*.57);ctx.quadraticCurveTo(span*.09+shift,-top*.95,span*.49,-top*.49);stroke(ctx,a*.30,g,.9);
    }
  }
  function castColours(ctx,w,h,seed,age,a,grow){
    const rise=(19+a20Hash(seed+31)*14)*grow,span=w*(.9+a20Hash(seed+61)*.6),move=Math.sin(age*.54+seed%7)*span*.09;
    // Offset soft cast shadows, not emitted geometry. Overlaps mix transparently.
    for(let j=0;j<3;j++){
      const dx=(j-1)*span*.25+move*(j-1),dy=-rise*(.25+j*.15),c=j===0?cool[h]:j===1?warm[h]:body[h];
      ctx.beginPath();ctx.moveTo(dx-span*.64,-2);ctx.quadraticCurveTo(dx-span*.35,dy-rise*.65,dx+span*.04,dy-rise*.55);ctx.quadraticCurveTo(dx+span*.7,dy-rise*.29,dx+span*.65,-3);ctx.quadraticCurveTo(dx+span*.15,-rise*.11,dx-span*.64,-2);ctx.closePath();fill(ctx,a*.105,c);
      ctx.beginPath();ctx.moveTo(dx-span*.32,dy-rise*.35);ctx.quadraticCurveTo(dx+span*.04,dy-rise*.54,dx+span*.34,dy-rise*.28);stroke(ctx,a*.23,c,.8);
    }
  }
  function ionContact(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(.78+a20Hash(seed+19)*.55),rise=(26+a20Hash(seed+17)*23)*grow,phase=Math.sin(age*2+seed%29);
    for(let j=0;j<2;j++){
      const sign=j?1:-1;ctx.beginPath();ctx.moveTo(sign*w*.05,-2);
      for(let k=1;k<6;k++){const u=k/5,x=sign*span*u+(a20Hash(seed+j*311+k*113)-.5)*span*.17,y=-rise*Math.sin(u*Math.PI*.83)*(.55+j*.21)+Math.sin(age*1.3+k)*1.4;ctx.lineTo(x,y);}
      stroke(ctx,a*(j?.47:.60),j?warm[h]:cool[h],.8);
    }
    ctx.beginPath();ctx.moveTo(-w*.62,-5);ctx.bezierCurveTo(-w*.11,-rise*.68,w*.24+phase*3,-rise*.49,w*.73,-6);stroke(ctx,a*.12,body[h],4);
    for(let j=0;j<detail;j++){const x=(a20Hash(seed+j*107)-.5)*span*1.5,y=-3-a20Hash(seed+j*71)*rise*.55;ctx.beginPath();ctx.moveTo(x-3,y);ctx.lineTo(x+3,y-.7);stroke(ctx,a*.43,j&1?warm[h]:edge[h],.7);}
  }
  function biomorphic(ctx,w,h,seed,age,a,grow){
    const rx=w*(.72+a20Hash(seed+13)*.5),ry=(21+a20Hash(seed+7)*18)*grow,offset=(a20Hash(seed+43)-.5)*w*.7,turn=Math.sin(age*.6+seed%31)*.2;
    ctx.save();ctx.translate(offset,-ry*.65);ctx.rotate(turn);
    for(let j=0;j<3;j++){
      const start=.2+a20Hash(seed+j*71)*.7,end=start+1.4+a20Hash(seed+j*137)*1.4;
      ctx.beginPath();ctx.ellipse((j-1)*rx*.22,0,rx*(.7+j*.13),ry*(.65+j*.12),j*.6,start,end);stroke(ctx,a*(.35-j*.055),j===1?warm[h]:cool[h],j===0?2.1:1.0);
    }
    ctx.beginPath();ctx.moveTo(-rx*.22,ry*.22);ctx.bezierCurveTo(-rx*.65,-ry*.28,-rx*.07,-ry*.9,rx*.37,-ry*.42);ctx.bezierCurveTo(rx*.59,-ry*.12,rx*.19,ry*.31,-rx*.22,ry*.22);ctx.closePath();fill(ctx,a*.12,body[h]);ctx.restore();
  }
  function lithoEdge(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(.93+a20Hash(seed+17)*.55),rise=(23+a20Hash(seed+51)*12)*grow,shift=Math.sin(age*.41+seed%23)*4;
    // Discontinuous open perspective corners, with a shaded underside.
    for(let j=0;j<3;j++){
      const x=(j-1)*span*.47+shift,y=-rise*(.28+j*.16),dx=span*(.36+a20Hash(seed+j*31)*.17),dy=rise*(.21+j*.04);
      ctx.beginPath();ctx.moveTo(x-dx,y);ctx.lineTo(x,y-dy);ctx.lineTo(x+dx*.8,y-dy*.6);stroke(ctx,a*(.49-j*.07),j===2?warm[h]:edge[h],.76);
      ctx.beginPath();ctx.moveTo(x,y-dy);ctx.lineTo(x+1.3,y-dy*.22);ctx.lineTo(x+dx*.8,y-dy*.6+1.7);stroke(ctx,a*.15,shadow[h],1.4);
    }
    for(let j=0;j<detail;j++){const x=(a20Hash(seed+j*53)-.5)*span,y=-3-a20Hash(seed+j*61)*rise*.55;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+span*.09,y-1.3);stroke(ctx,a*.23,cool[h],.5);}
  }
  function porousLight(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(.94+a20Hash(seed+17)*.4),rise=(33+a20Hash(seed+37)*14)*grow,bend=Math.sin(age*.5+seed%13)*span*.12;
    crest(ctx,span,rise,bend,Math.sin(age*.4));ctx.save();ctx.clip();
    for(let j=0;j<detail+2;j++){
      const x=(a20Hash(seed+j*137)-.5)*span*1.08+bend*.2,y=-rise*(.25+a20Hash(seed+j*59)*.34),rx=3+a20Hash(seed+j*83)*5;
      ctx.moveTo(x+rx,y);ctx.ellipse(x,y,rx,rx*.43,(a20Hash(seed+j*31)-.5)*1.1,0,A20_TAU);
    }
    fill(ctx,a*.16,bandGradient(ctx,span,rise,cool[h],warm[h]),'evenodd');ctx.restore();
    for(let j=0;j<detail+1;j++){
      const x=(a20Hash(seed+j*71)-.5)*span*1.1,y=-rise*(.28+a20Hash(seed+j*59)*.34),rx=4+a20Hash(seed+j*83)*5;
      ctx.beginPath();ctx.ellipse(x,y,rx,rx*.39,(a20Hash(seed+j*31)-.5)*.8,.15,2.5+a20Hash(seed+j*19));stroke(ctx,a*.36,j&1?warm[h]:edge[h],.7);
    }
  }
  function wovenWeft(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.04+a20Hash(seed+19)*.43),rise=(37+a20Hash(seed+13)*18)*grow;
    // Separate warp/weft trajectories, rather than copies of a fixed four-wire path.
    for(let j=0;j<detail+2;j++){
      const side=a20Hash(seed+j*29)<.5?-1:1,from=(a20Hash(seed+j*83)-.5)*span*.44,to=side*span*(.45+a20Hash(seed+j*107)*.55),wave=Math.sin(age*.53+j+seed%11)*span*.08;
      ctx.beginPath();ctx.moveTo(from,-2-j*.5);ctx.bezierCurveTo(from-side*span*.21,-rise*.2,to+wave,-rise*(.4+a20Hash(seed+j*61)*.45),to,-rise*(.25+a20Hash(seed+j*59)*.6));stroke(ctx,a*(.43-j*.035),j%3===1?warm[h]:cool[h],j&1?.7:1.05);
    }
    ctx.beginPath();ctx.moveTo(-span*.77,-rise*.16);ctx.bezierCurveTo(-span*.21,-rise*.37,span*.17,-rise*.1,span*.74,-rise*.35);stroke(ctx,a*.32,edge[h],.6);
  }
  function feltReturn(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(.96+a20Hash(seed+29)*.37),rise=(17+a20Hash(seed+31)*12)*grow,breath=.87+.13*Math.sin(age*2+seed%17);
    for(let j=0;j<3;j++){
      ctx.beginPath();ctx.ellipse((a20Hash(seed+j*113)-.5)*span*.2,-rise*.22,span*(.38+j*.17),rise*(.27+j*.14)*breath,(a20Hash(seed+j*79)-.5)*.22,.18,Math.PI*1.73);stroke(ctx,a*(.25-j*.055),j===1?warm[h]:body[h],j===0?3.1:1.7);
    }
    for(let j=0;j<detail+3;j++){
      const r=a20Hash(seed+j*131),x=(r-.5)*span*1.48,y=-rise*(.15+a20Hash(seed+j*59)*.65),sway=Math.sin(age*.7+r*9)*2;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+1+sway,y-3,x+3+sway,y-3.7);stroke(ctx,a*.32,j&1?cool[h]:warm[h],.62);
    }
  }
  function clayReturn(ctx,w,h,seed,age,a,grow){
    const span=w*(1.12+a20Hash(seed+17)*.35),rise=(18+a20Hash(seed+53)*11)*grow,stretch=.87+.10*Math.sin(age*1.5+seed%19);
    ctx.save();ctx.scale(stretch,1/stretch);
    for(let j=0;j<3;j++){
      const offset=(a20Hash(seed+j*113)-.5)*span*.17,ry=rise*(.29+j*.15),rx=span*(.37+j*.2);
      ctx.beginPath();ctx.ellipse(offset,-2-ry*.2,rx,ry,(a20Hash(seed+j*71)-.5)*.14,.12,Math.PI*1.79);stroke(ctx,a*(.26-j*.055),j===1?warm[h]:cool[h],j===0?2.8:1.2);
    }
    ctx.beginPath();ctx.moveTo(-span*.55,-3);ctx.quadraticCurveTo(0,-rise*.66,span*.64,-3);ctx.quadraticCurveTo(0,-rise*.13,-span*.55,-3);ctx.closePath();fill(ctx,a*.10,body[h]);ctx.restore();
  }
  function plasterRake(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.17+a20Hash(seed+19)*.4),rise=(23+a20Hash(seed+23)*11)*grow,move=Math.sin(age*.37+seed%23)*4;
    for(let j=0;j<detail+1;j++){
      const from=-span*(.35+a20Hash(seed+j*137)*.55),to=span*(.3+a20Hash(seed+j*61)*.6),y=-rise*(.2+j*.13),bias=move+j*1.7;
      ctx.beginPath();ctx.moveTo(from,y);ctx.quadraticCurveTo(bias,y-rise*.27,to,y+rise*.12);stroke(ctx,a*.19,shadow[h],2.1);
      ctx.beginPath();ctx.moveTo(from+1,y-1.7);ctx.quadraticCurveTo(bias,y-rise*.27-1.7,to-1,y+rise*.12-1.1);stroke(ctx,a*.42,j&1?warm[h]:edge[h],.72);
    }
  }
  function paperShadow(ctx,w,h,seed,age,a,grow){
    const span=w*(1.09+a20Hash(seed+23)*.51),rise=(29+a20Hash(seed+17)*15)*grow,shift=Math.sin(age*.43+seed%13)*span*.10;
    for(let j=0;j<2;j++){
      const sign=j?1:-1,dy=j*rise*.20;
      ctx.beginPath();ctx.moveTo(-span*.83,-3-dy);ctx.bezierCurveTo(-span*.41+shift,-rise*.86-dy,span*.17,-rise*.18-dy,span*.84,-rise*.63-dy);ctx.bezierCurveTo(span*.19,-rise*.33-dy,-span*.31,-rise*.50-dy,-span*.83,-3-dy);ctx.closePath();fill(ctx,a*(j?.12:.18),j?warm[h]:cool[h]);
      ctx.beginPath();ctx.moveTo(sign*span*.12,-rise*.27-dy);ctx.bezierCurveTo(sign*span*.23,-rise*.53-dy,sign*span*.49,-rise*.51-dy,sign*span*.67,-rise*.64-dy);stroke(ctx,a*.42,j?body[h]:edge[h],.8);
    }
  }
  function celSpeed(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.32+a20Hash(seed+11)*.62),rise=(22+a20Hash(seed+37)*18)*grow,drift=Math.sin(age*.85+seed%17)*3;
    for(let j=0;j<detail;j++){
      const x=(a20Hash(seed+j*113)-.5)*span*.3,y=-rise*(.18+j*.15),length=span*(.55+a20Hash(seed+j*137)*.37),tilt=rise*(.16+a20Hash(seed+j*59)*.25);
      ctx.beginPath();ctx.moveTo(x-length,y);ctx.quadraticCurveTo(x+drift,y-tilt,x+length*.75,y-tilt*.61);ctx.quadraticCurveTo(x+length*.1,y-tilt*.49,x-length,y);ctx.closePath();fill(ctx,a*(.26-j*.045),j&1?warm[h]:cool[h]);
    }
    ctx.beginPath();ctx.moveTo(-span*.19,-2);ctx.quadraticCurveTo(span*.16,-rise*.82,span*.62,-rise*.65);stroke(ctx,a*.45,edge[h],.85);
  }
  function volumeBrush(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(.91+a20Hash(seed+23)*.49),rise=(40+a20Hash(seed+17)*20)*grow;
    for(let j=0;j<3;j++){
      const from=(a20Hash(seed+j*113)-.5)*span*.4,mid=(a20Hash(seed+j*79)-.5)*span*1.7,to=(a20Hash(seed+j*137)-.5)*span*1.7,sway=Math.sin(age*.58+j+seed%17)*span*.09;
      const g=bandGradient(ctx,span,rise,j===1?warm[h]:cool[h],j===2?edge[h]:warm[h]);
      ctx.beginPath();ctx.moveTo(from,-2);ctx.bezierCurveTo(mid+sway,-rise*.25,mid-sway,-rise*.67,to,-rise*(.65+j*.12));stroke(ctx,a*(.19-j*.035),g,6-j*1.5);
      ctx.beginPath();ctx.moveTo(from+1.5,-3);ctx.bezierCurveTo(mid+sway+2,-rise*.27,mid-sway+2,-rise*.66,to+1,-rise*(.65+j*.12));stroke(ctx,a*.40,g,.72);
    }
    for(let j=0;j<detail;j++){const x=(a20Hash(seed+j*173)-.5)*span*1.3,y=-rise*(.2+a20Hash(seed+j*31)*.6);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+3,y-2.5);stroke(ctx,a*.31,j&1?warm[h]:body[h],.65);}
  }
  function polarized(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.2+a20Hash(seed+23)*.38),rise=(21+a20Hash(seed+17)*15)*grow,bend=Math.sin(age*.38+seed%23)*span*.13;
    const film=bandGradient(ctx,span,rise,cool[h],warm[h]);
    crest(ctx,span,rise,bend,Math.sin(age*.4));fill(ctx,a*.20,film);
    // A broken coloured focus band crosses the interior, with a translucent
    // trough beneath it. This reads as optical depth even at a single key.
    ctx.beginPath();ctx.moveTo(-span*.62,-rise*.20);ctx.bezierCurveTo(-span*.19+bend,-rise*.69,span*.06,-rise*.18,span*.57,-rise*.51);
    stroke(ctx,a*.24,film,3.4);stroke(ctx,a*.61,film,1.15);
    // Unequal caustic bands stay near the contact plane, with spectral overlap.
    for(let j=0;j<detail+1;j++){
      const from=-span*(.28+a20Hash(seed+j*83)*.6),to=span*(.3+a20Hash(seed+j*31)*.55),y=-rise*(.21+j*.10),wave=Math.sin(age*.71+j)*rise*.1;
      const g=bandGradient(ctx,span,rise,j%3===0?warm[h]:cool[h],j&1?edge[h]:body[h]);
      ctx.beginPath();ctx.moveTo(from,y);ctx.bezierCurveTo(-span*.11,y-wave-rise*.24,span*.23+bend,y+wave-rise*.13,to,y-rise*.18);stroke(ctx,a*(.39-j*.045),g,j===0?2:.8);
    }
  }
  function polymer(ctx,w,h,seed,age,a,grow){
    const span=w*(.96+a20Hash(seed+7)*.47),rise=(24+a20Hash(seed+19)*18)*grow,squeeze=.91+.09*Math.sin(age*1.6+seed%19),shift=(a20Hash(seed+31)-.5)*w*.4;
    ctx.save();ctx.translate(shift,-2);ctx.scale(squeeze,1/squeeze);
    ctx.beginPath();ctx.moveTo(-span*.88,-2);ctx.bezierCurveTo(-span*.60,-rise*.83,-span*.04,-rise*.87,span*.24,-rise*.59);ctx.bezierCurveTo(span*.72,-rise*.37,span*.94,-rise*.12,span*.91,-2);ctx.quadraticCurveTo(0,-rise*.22,-span*.88,-2);ctx.closePath();fill(ctx,a*.13,bandGradient(ctx,span,rise,cool[h],warm[h]));
    for(let j=0;j<3;j++){
      const from=-span*(.62-j*.12),to=span*(.64-j*.08),top=rise*(.69-j*.17);
      ctx.beginPath();ctx.moveTo(from,-3);ctx.bezierCurveTo(-span*.4,-top,span*.20,-top*1.16,to,-top*.29);stroke(ctx,a*(.39-j*.075),j===1?warm[h]:edge[h],j===0?1.15:.7);
    }
    ctx.restore();
  }
  function voxelTrace(ctx,w,h,seed,age,a,grow,detail){
    const unit=2.5+a20Hash(seed+13)*1.4,rise=(22+a20Hash(seed+19)*14)*grow,span=w*(.9+a20Hash(seed+17)*.39),slide=Math.floor(Math.sin(age*.7+seed%19)*1.5)*unit;
    for(let j=0;j<2;j++){
      const sign=j?1:-1,x0=sign*w*.1;let x=x0,y=-3-j*unit;
      ctx.beginPath();ctx.moveTo(x,y);
      for(let k=0;k<5;k++){x=sign*(k+1)*span/5+slide;y=-unit*Math.round((rise*(.2+k*.14)+a20Hash(seed+j*73+k*113)*unit*2)/unit);ctx.lineTo(x,y+unit);ctx.lineTo(x,y);}
      stroke(ctx,a*.44,j?warm[h]:cool[h],.9);
    }
    for(let j=0;j<detail+2;j++){
      const x=unit*Math.round((a20Hash(seed+j*131)-.5)*span*1.6/unit),y=-unit*Math.round((5+a20Hash(seed+j*59)*rise*.8)/unit),r=unit*(j%3===0?1:.55);
      ctx.beginPath();ctx.rect(x,y,r,r);fill(ctx,a*(.21+a20Hash(seed+j*43)*.21),j&1?warm[h]:edge[h]);
    }
  }
  function cyanotype(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.0+a20Hash(seed+17)*.43),rise=(27+a20Hash(seed+31)*16)*grow,spread=.81+Math.sin(age*.39+seed%29)*.08;
    ctx.save();ctx.scale(span*spread,rise);ctx.translate((a20Hash(seed+13)-.5)*.3,-.35);
    const g=ctx.createRadialGradient(0,0,.02,0,0,.75);g.addColorStop(0,a20Rgba(cool[h],0));g.addColorStop(.32,a20Rgba(cool[h],.06));g.addColorStop(.47,a20Rgba(edge[h],.62));g.addColorStop(.54,a20Rgba(warm[h],.20));g.addColorStop(.75,a20Rgba(cool[h],0));
    ctx.beginPath();ctx.ellipse(0,0,.91,.64,(a20Hash(seed+43)-.5)*.3,0,A20_TAU);fill(ctx,a*.31,g);ctx.restore();
    for(let j=0;j<detail+4;j++){
      const angle=a20Hash(seed+j*137)*A20_TAU,dist=.3+a20Hash(seed+j*59)*.49,x=Math.cos(angle)*span*dist,y=-rise*.35+Math.sin(angle)*rise*dist*.43;
      dot(ctx,x,y,.48+a20Hash(seed+j*83)*.48,.52,a*.37,j&1?warm[h]:edge[h]);
    }
  }
  function pointillist(ctx,w,h,seed,age,a,grow,detail){
    const span=w*(1.15+a20Hash(seed+19)*.55),rise=(27+a20Hash(seed+13)*17)*grow;
    ctx.beginPath();ctx.moveTo(-span*.68,-4);ctx.quadraticCurveTo((a20Hash(seed+31)-.5)*span*.45,-rise*.92,span*.73,-rise*.23);
    stroke(ctx,a*.13,shadow[h],4.5);stroke(ctx,a*.24,bandGradient(ctx,span,rise,cool[h],warm[h]),1.1);
    const count=detail*3+5;
    for(let j=0;j<count;j++){
      const s=a20Hash(seed+j*131),u=(s+age*(.09+a20Hash(seed+j*71)*.05))%1,side=a20Hash(seed+j*113)<.5?-1:1,x=side*span*u*(.5+a20Hash(seed+j*53)*.5),y=-rise*Math.sin(u*Math.PI*.86)*(.28+a20Hash(seed+j*37)*.54),alpha=Math.sin(u*Math.PI)*a*(.30+a20Hash(seed+j*97)*.24),r=.76+a20Hash(seed+j*43)*1.12;
      // Sparse pigment undersides separate a few focal dots from a busy
      // pointillist background. Most dots stay coloured and translucent.
      if(j%5===0)dot(ctx,x+.35,y+.5,r*1.22,r*.72,alpha*.58,shadow[h]);
      dot(ctx,x,y,r,r*(.7+a20Hash(seed+j*17)*.5),alpha,j%3===0?warm[h]:j%3===1?cool[h]:edge[h]);
    }
  }
  const algorithms=[wetBasalt,terraShadow,colourRoom,castColours,ionContact,biomorphic,lithoEdge,porousLight,wovenWeft,feltReturn,clayReturn,plasterRake,paperShadow,celSpeed,volumeBrush,polarized,polymer,voxelTrace,cyanotype,pointillist];
  function source(ctx,r,slot,time,view,quality,rank){
    const age=time-r.paintStart,w=Math.max(8,Math.min(80,r.width)),held=time<r.paintEnd,release=held?1:1-a20Smooth((time-r.paintEnd)/A20_TAIL);
    const seed=(Math.imul(Number.isFinite(r.serial)?r.serial:1,73856093)^Math.imul(r.pitch,19349663))>>>0;
    const gain=quality.gain/Math.sqrt(1+(keys-1)*.25)*(rank===0?1:.34),a=release*gain,grow=.46+.54*a20Smooth(age/.24),direction=a20Hash(seed+47)<.5?-1:1;
    if(a<.002)return;
    const spread=w*3.3+8,rise=104;
    ctx.save();ctx.beginPath();ctx.rect(r.x-spread,r.y-rise,spread*2,rise+2);ctx.clip();
    const parts=r.hand===3?2:1;result.contacts++;
    for(let part=0;part<parts;part++){
      const h=parts===2?part:r.hand===0||r.hand===1||r.hand===2?r.hand:2;
      ctx.save();
      if(parts===2){ctx.beginPath();ctx.rect(part===0?r.x-spread:r.x,r.y-rise,spread,rise+2);ctx.clip();}
      ctx.translate(r.x,r.y);ctx.scale(direction,1);
      dot(ctx,0,-1.25,w*.23,1.15,a*(.34+.12*Math.exp(-age*17)),edge[h]);
      dot(ctx,(a20Hash(seed+83)-.5)*w*.19,-1.9,w*.08,.7,a*.37,warm[h]);
      algorithms[kind](ctx,w,h,seed,age,a,grow,quality.detail);
      ctx.restore();
    }
    ctx.restore();
    bounds[0]=Math.min(bounds[0],Math.min(view.width,Math.max(0,r.x-spread)));bounds[1]=Math.min(bounds[1],Math.min(view.height,Math.max(0,r.y-rise)));bounds[2]=Math.max(bounds[2],Math.max(0,Math.min(view.width,r.x+spread)));bounds[3]=Math.max(bounds[3],Math.max(0,Math.min(view.height,r.y+2)));
    if(serials[slot]!==r.serial){serials[slot]=r.serial;result.newEmissions++;}
  }
  function paint(ctx,time,records,indices,count,view){
    wipe();paintCalls++;
    if(disposed||!ready||!ctx||!Number.isFinite(time)||!view||!Number.isFinite(view.width)||!Number.isFinite(view.height)||view.width<0||view.height<0){result.available=false;return result;}
    collect(records,indices,count,time);if(!keys)return result;bounds[0]=view.width;bounds[1]=view.height;
    ctx.save();ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.rect(0,0,view.width,view.height);ctx.clip();
    for(let k=0;k<keys;k++){
      const before=result.drawCalls;
      for(let j=0;j<counts[k];j++){const slot=selected[k*A20_SOURCES+j];source(ctx,records[slot],slot,time,view,A20_QUALITIES[intensity],j);}
      if(result.drawCalls>before)result.active++;
    }
    ctx.restore();if(!result.active)bounds.fill(0);
    result.sourceWindows=selectedCount;result.omittedRecords=omitted;return result;
  }
  function dispose(){if(disposed)return;reset();disposed=true;ready=false;result.available=false;}
  function getDiagnostics(){return{revision:'art20-2',available:!disposed,configured:ready,backend:'canvas2d',effect:'art31-'+String(kind+1).padStart(2,'0')+'-fx',material:material[0],intensity,tone,colors:{...colours,both:'spatial left/right halves'},paintCalls,disposed,spriteCanvases:0,perFrameCanvasCreation:0,limits:{keys:A20_KEYS,records:A20_RECORDS,sourcesPerKey:A20_SOURCES,tailSeconds:A20_TAIL},counts:{fields:result.active,sourceWindows:result.sourceWindows,omittedRecords:result.omittedRecords,drawCalls:result.drawCalls},noAudioOrOwnedRaf:true,futureReleaseInvariant:true};}
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>!disposed,getDiagnostics});
}
const ART20_PROFILES=Object.freeze(Object.fromEntries(A20_MATERIALS.map((material,kind)=>{
  const id=String(kind+1).padStart(2,'0');
  return[id,Object.freeze({createPainter:options=>createArt20Painter({...options,kind}),effect:'art31-'+id+'-fx',capacity:A20_KEYS,budgets:Object.freeze({soft:A20_KEYS,radiant:A20_KEYS,bloom:A20_KEYS}),tailSeconds:A20_TAIL,previewSeconds:.65,directCanvas:false,metricKind:'fields'})];
})));

return {ART20_PROFILES};})();
const {LAKE_REFRACTION_PROFILE,STELLAR_VEIL_PROFILE,FOREST_BREATH_PROFILE,COURT_GLEAM_PROFILE}=(()=>{/* Four quiet scenes, four distinct materials. The energy host owns time, DPR,
 * clearing, RAF and held notes. This module has no audio/DOM/RAF access.
 * paintStart/paintEnd are seconds; a future release never changes a held frame.
 */
const MAX_KEYS=8,MAX_RECORDS=128,SOURCES=2,TAIL=1.65,TAU=Math.PI*2;
const HAND_NAMES=Object.freeze(['left','right','unknown']);
const QUALITIES=Object.freeze({soft:{gain:.74,details:2},radiant:{gain:1,details:3},bloom:{gain:1.16,details:4}});
const KINDS=Object.freeze({lake:'lake-refraction',stellar:'stellar-veil',forest:'forest-breath',court:'court-gleam'});
const DEFAULTS=Object.freeze({lake:['#6e9f99','#bf9d6d','#9a91ac'],stellar:['#88b7d7','#b5a0d6','#a4b6bc'],forest:['#7d9c8a','#b3ac79','#a8a2b5'],court:['#87a69c','#c4a36a','#ad9aaf']});
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
function hash(v){v=Math.imul(v^(v>>>16),0x45d9f3b);v=Math.imul(v^(v>>>16),0x45d9f3b);return ((v^(v>>>16))>>>0)/4294967296;}
function color(v){if(typeof v!=='string'||!/^#[\da-f]{6}$/i.test(v))throw TypeError('Colours must be #rrggbb');return v.toLowerCase();}
function mix(a,b,t){const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);let out=0;for(let s=0;s<24;s+=8)out|=Math.round(((x>>>s)&255)*(1-t)+((y>>>s)&255)*t)<<s;return '#'+out.toString(16).padStart(6,'0');}
function rgba(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>>16},${n>>>8&255},${n&255},${a})`;}
function valid(r,t){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(r.paintEnd===Infinity||Number.isFinite(r.paintEnd))&&r.paintEnd>=r.paintStart&&t>=r.paintStart&&t-r.paintEnd<TAIL;}
function better(a,b,t){return (t<a.paintEnd)!==(t<b.paintEnd)?t<a.paintEnd:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}
function createCalmPainter({createCanvas,kind}){
  if(!Object.hasOwn(KINDS,kind))throw TypeError('Unknown calm material');
  if(kind==='forest'&&typeof createCanvas!=='function')throw TypeError('A private sprite canvas factory is required');
  let disposed=false,ready=false,failed=false,reason='',intensity='radiant',tone='dark',paintCalls=0,builds=0,keys=0,selectedCount=0,omitted=0;
  let colors={left:DEFAULTS[kind][0],right:DEFAULTS[kind][1],unknown:DEFAULTS[kind][2]};
  const body=new Array(3),edge=new Array(3),cool=new Array(3),warm=new Array(3),sprites=new Array(6);
  const order=new Uint16Array(MAX_RECORDS),selected=new Uint16Array(MAX_KEYS*SOURCES),pitches=new Int16Array(MAX_KEYS),counts=new Uint8Array(MAX_KEYS),serials=new Float64Array(MAX_RECORDS),bounds=new Float64Array(4);
  const detail={fields:0,sourceWindows:0,surfaces:0,ridges:0,ripples:0,starTrails:0,mistPatches:0,dustGrains:0,omittedRecords:0,drawCalls:0};
  const detailKeys=Object.freeze(Object.keys(detail));
  const result={available:true,active:0,contacts:0,plumes:0,sourceWindows:0,omittedRecords:0,drawCalls:0,mist:0,newEmissions:0,omittedBirths:0,bounds};
  function wipe(){result.available=!disposed&&!failed;for(const k of ['active','contacts','plumes','sourceWindows','omittedRecords','drawCalls','mist','newEmissions','omittedBirths'])result[k]=0;bounds.fill(0);for(const k of detailKeys)detail[k]=0;}
  function reset(){wipe();serials.fill(0);}
  function releaseSprites(list=sprites){for(let i=0;i<list.length;i++){const c=list[i];list[i]=null;if(c){try{c.width=0;c.height=0;}catch{}}}}
  function bakeMist(c,variant,pending){
    const canvas=createCanvas(96,96);pending.push(canvas);canvas.width=canvas.height=96;
    const ctx=canvas.getContext('2d');if(!ctx)throw Error('Mist sprite context unavailable');
    for(let j=0;j<8;j++){
      const seed=variant*659+j*83,x=48+(hash(seed+13)-.5)*39,y=48+(hash(seed+37)-.5)*37,r=17+hash(seed+29)*19;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(c,.44));g.addColorStop(.45,rgba(c,.18));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    builds++;return canvas;
  }
  function configure(patch={}){
    if(disposed)throw Error('Painter disposed');
    const q=patch.intensity??intensity,light=patch.tone??tone,next={...colors};
    if(!Object.hasOwn(QUALITIES,q))throw TypeError('Unknown intensity');if(!['light','dark'].includes(light))throw TypeError('Unknown tone');
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Colours must be an object');for(const h of HAND_NAMES)if(Object.hasOwn(patch.colors,h))next[h]=color(patch.colors[h]);}
    const changed=!ready||failed||tone!==light||HAND_NAMES.some(h=>next[h]!==colors[h]),qualityChanged=q!==intensity;
    if(changed){
      const pending=[],nb=new Array(3),ne=new Array(3),nc=new Array(3),nw=new Array(3);
      try{
        for(let h=0;h<3;h++){
          const c=next[HAND_NAMES[h]];
          nb[h]=light==='light'?mix(c,'#233d40',.19):mix(c,'#d5e7e7',.20);
          // Only the small folds and caustic ridges receive strong contrast.
          // Their hue changes with the ground; the broad body stays translucent.
          ne[h]=light==='light'?mix(c,'#173b43',.64):mix(c,'#e1eef0',.60);
          nc[h]=light==='light'?mix(c,'#35788b',.56):mix(c,kind==='stellar'?'#84d5e7':'#9bced2',.62);
          nw[h]=light==='light'?mix(c,kind==='forest'?'#87713b':'#9b6937',.51):mix(c,kind==='forest'?'#d9ce91':'#f0c88f',.65);
          if(kind==='forest')for(let v=0;v<2;v++)bakeMist(v?nc[h]:nb[h],v,pending);
        }
      }catch(error){releaseSprites(pending);releaseSprites();ready=false;failed=true;reason='calm-material-unavailable: '+String(error?.message??error);reset();return false;}
      releaseSprites();for(let h=0;h<3;h++){body[h]=nb[h];edge[h]=ne[h];cool[h]=nc[h];warm[h]=nw[h];}if(kind==='forest')for(let i=0;i<6;i++)sprites[i]=pending[i];
    }
    colors=next;intensity=q;tone=light;ready=true;failed=false;reason='';if(changed||qualityChanged)reset();return changed||qualityChanged;
  }
  function collect(records,indices,count,time){
    let n=0;keys=selectedCount=omitted=0;counts.fill(0);pitches.fill(-1);
    for(let i=0;i<Math.min(MAX_RECORDS,count);i++){const slot=indices[i];if(!Number.isInteger(slot)||slot<0||slot>=MAX_RECORDS||!valid(records[slot],time))continue;let at=n;while(at&&better(records[slot],records[order[at-1]],time)){order[at]=order[at-1];at--;}order[at]=slot;n++;}
    for(let i=0;i<n;i++){const slot=order[i],pitch=records[slot].pitch;let k=0;while(k<keys&&pitches[k]!==pitch)k++;if(k===keys){if(keys===MAX_KEYS){omitted++;continue;}pitches[keys++]=pitch;}if(counts[k]===SOURCES){omitted++;continue;}selected[k*SOURCES+counts[k]++]=slot;selectedCount++;}
  }
  function include(r,w,view){const spread=Math.max(220,w*4.8);bounds[0]=Math.min(bounds[0],Math.min(view.width,Math.max(0,r.x-spread)));bounds[1]=Math.min(bounds[1],Math.min(view.height,Math.max(0,r.y-220)));bounds[2]=Math.max(bounds[2],Math.max(0,Math.min(view.width,r.x+spread)));bounds[3]=Math.max(bounds[3],Math.max(0,Math.min(view.height,r.y+3)));}
  function fill(ctx,alpha,style,rule){if(alpha<=.001)return;ctx.globalAlpha=clamp(alpha);ctx.fillStyle=style;ctx.fill(rule);result.drawCalls++;}
  function stroke(ctx,alpha,style,width){if(alpha<=.001)return;ctx.globalAlpha=clamp(alpha);ctx.strokeStyle=style;ctx.lineWidth=width;ctx.stroke();result.drawCalls++;}
  function contact(ctx,w,h,age,release,gain){
    const a=(.34+.19*Math.exp(-age*16))*gain*(release===1?1:release*release);
    ctx.beginPath();ctx.ellipse(0,-1.4,w*.26,1.45,0,0,TAU);fill(ctx,a,edge[h]);
    ctx.beginPath();ctx.ellipse(0,-1.75,1.05,.7,0,0,TAU);fill(ctx,a*.7,warm[h]);
  }
  function lake(ctx,w,h,seed,age,fade,gain,grow){
    const span=w*(1.12+hash(seed+11)*.72),height=(24+hash(seed+29)*16)*grow,shift=(hash(seed+17)-.5)*span*.36,flow=Math.sin(age*.79+hash(seed+23)*TAU),lift=height*(.52+.06*flow);
    // A low, long water skin. A returning edge is offset, never a radial fan.
    ctx.beginPath();ctx.moveTo(-span*.91,-2);
    ctx.bezierCurveTo(-span*.64,-height*.20,-span*.41+shift,-height*.98,-span*.10+shift,-height*.73);
    ctx.bezierCurveTo(span*.17+shift,-height*.49,span*.48+shift,-height*1.16,span*.93,-height*.51);
    ctx.bezierCurveTo(span*.70,-height*.63,span*.45,-height*.32,span*.17,-height*.34);
    ctx.bezierCurveTo(-span*.24,-height*.23,-span*.40,-height*.08,-span*.91,-2);ctx.closePath();
    const g=ctx.createLinearGradient(-span,-height,span,0);g.addColorStop(0,rgba(cool[h],0));g.addColorStop(.24,rgba(body[h],.70));g.addColorStop(.51,rgba(cool[h],.28));g.addColorStop(.72,rgba(warm[h],.78));g.addColorStop(1,rgba(body[h],0));
    fill(ctx,.22*fade*gain,g);detail.surfaces++;
    ctx.beginPath();ctx.moveTo(-span*.72,-height*.22);ctx.bezierCurveTo(-span*.31+shift,-height*.91,span*.03+shift,-height*.25,span*.46,-height*.66);ctx.bezierCurveTo(span*.58,-height*.77,span*.72,-height*.74,span*.84,-height*.58);
    const rim=ctx.createLinearGradient(-span,0,span,-height);rim.addColorStop(0,rgba(edge[h],0));rim.addColorStop(.3,rgba(edge[h],.82));rim.addColorStop(.57,rgba(cool[h],.66));rim.addColorStop(.78,rgba(warm[h],.86));rim.addColorStop(1,rgba(edge[h],0));
    stroke(ctx,.70*fade*gain,rim,1.05);detail.ridges++;
    // A moving fold has a few pixels of depth, rather than a hairline laid
    // on a transparent polygon. Its ends fade into the uncoloured water.
    ctx.beginPath();ctx.moveTo(-span*.68,-height*.27);
    ctx.bezierCurveTo(-span*.34+shift,-height*.81,span*.02+shift,-height*.31,span*.45,-height*.65);
    ctx.bezierCurveTo(span*.55,-height*.74,span*.68,-height*.77,span*.79,-height*.65);
    ctx.bezierCurveTo(span*.64,-height*.68,span*.54,-height*.61,span*.45,-height*.57);
    ctx.bezierCurveTo(span*.11+shift,-height*.22,-span*.28+shift,-height*.67,-span*.68,-height*.27);ctx.closePath();
    fill(ctx,.59*fade*gain,rim);detail.surfaces++;
    ctx.beginPath();ctx.moveTo(-span*.37,-height*.27);ctx.bezierCurveTo(-span*.07+shift,-height*.30,span*.05+shift,-height*.68,span*.29,-height*.63);stroke(ctx,.56*fade*gain,cool[h],.8);detail.ridges++;
    for(let j=0;j<2;j++){
      const drift=.5+.5*Math.sin(age*.34+hash(seed+61+j*47)*TAU),rx=span*(.28+j*.20+drift*.29),ry=2.4+height*(.10+j*.027),cx=shift*.27+flow*2,cy=-2-lift*.075-j*2;
      ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,(hash(seed+41)-.5)*.12,.22+j*.42,Math.PI*(1.65+j*.17));stroke(ctx,(.16-j*.035)*fade*gain, j?warm[h]:edge[h],.52);detail.ripples++;
    }
    // Short, nonparallel reflections slide along the surface rather than emit.
    for(let j=0;j<3;j++){
      const u=hash(seed+91+j*73),x=(u-.5)*span*1.17+Math.sin(age*.6+u*9)*2,y=-height*(.17+hash(seed+j*37+9)*.22);
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+span*.035,y-.9,x+span*(.08+u*.05),y-.25);stroke(ctx,.46*fade*gain,j&1?cool[h]:warm[h],.72);detail.ridges++;
    }
  }
  function stellar(ctx,w,h,seed,age,fade,gain,grow,details){
    const rx=w*(.88+hash(seed+31)*.48),ry=(42+hash(seed+17)*27)*grow,tilt=(hash(seed+39)-.5)*.76,phase=hash(seed+13)*TAU,turn=Math.sin(age*.37+phase)*.11,offset=(hash(seed+71)-.5)*w*.5;
    ctx.save();ctx.translate(offset,-ry*.63);ctx.rotate(tilt+turn);
    // One incomplete lens band; varying band thickness gives a transparent face.
    const a0=.16+hash(seed+29)*.48,a1=Math.PI*(1.52+hash(seed+47)*.17);
    ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,a0,a1);ctx.ellipse(rx*.12,ry*.015,rx*.81,ry*.95,0,a1,a0,true);ctx.closePath();
    const film=ctx.createLinearGradient(-rx,-ry,rx,ry);film.addColorStop(0,rgba(cool[h],0));film.addColorStop(.26,rgba(cool[h],.58));film.addColorStop(.55,rgba(body[h],.15));film.addColorStop(.76,rgba(warm[h],.62));film.addColorStop(1,rgba(body[h],0));fill(ctx,.23*fade*gain,film);detail.surfaces++;
    // Discontinuous moving highlights reveal the soft face without drawing
    // a plastic C-shaped perimeter. Each segment fades at both ends.
    for(let j=0;j<2;j++){
      const from=j===0?a0+.15:a1-1.38,to=j===0?a0+1.23:a1-.17,mid=(from+to)*.5,ax=Math.cos(from)*rx,ay=Math.sin(from)*ry,bx=Math.cos(to)*rx,by=Math.sin(to)*ry;
      const streak=ctx.createLinearGradient(ax,ay,bx,by);streak.addColorStop(0,rgba(cool[h],0));streak.addColorStop(.28,rgba(cool[h],.84));streak.addColorStop(.57,rgba(j?warm[h]:edge[h],.97));streak.addColorStop(1,rgba(body[h],0));
      ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,from,to);stroke(ctx,.76*fade*gain,streak,.92);detail.ridges++;
      ctx.beginPath();ctx.moveTo(Math.cos(mid-.25)*rx*.91,Math.sin(mid-.25)*ry*.93);ctx.quadraticCurveTo(Math.cos(mid)*rx*.73,Math.sin(mid)*ry*.86,Math.cos(mid+.29)*rx*.78,Math.sin(mid+.29)*ry*.79);stroke(ctx,.42*fade*gain,streak,.63);detail.ridges++;
    }
    ctx.beginPath();ctx.moveTo(-rx*.31,ry*.26);ctx.bezierCurveTo(-rx*.66,-ry*.12,-rx*.03,-ry*.27,rx*.17,-ry*.57);ctx.bezierCurveTo(rx*.02,-ry*.13,-rx*.42,-ry*.05,-rx*.31,ry*.26);ctx.closePath();
    const inside=ctx.createLinearGradient(-rx*.4,ry*.3,rx*.2,-ry*.6);inside.addColorStop(0,rgba(cool[h],0));inside.addColorStop(.40,rgba(cool[h],.72));inside.addColorStop(.64,rgba(warm[h],.45));inside.addColorStop(1,rgba(body[h],0));fill(ctx,.28*fade*gain,inside);detail.surfaces++;
    const shine=.5+.5*Math.sin(age*.24+hash(seed+83)*TAU),angle=a0+(a1-a0)*shine,px=Math.cos(angle)*rx,py=Math.sin(angle)*ry;
    ctx.beginPath();ctx.ellipse(px,py,1.1,.7,angle,0,TAU);fill(ctx,.55*fade*gain,warm[h]);
    ctx.restore();
    for(let j=0;j<details;j++){
      const s=hash(seed+113+j*137),phase2=hash(seed+211+j*83)*TAU,u=(age*.17+s)%1,side=hash(seed+151+j*47)<.5?-1:1,x=side*w*(.22+s*1.21)+Math.sin(age*.46+phase2)*3,y=-(14+u*(40+s*31))*grow,alpha=Math.sin(Math.PI*u)*(.37+s*.23)*fade*gain;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-side*3,y+2,x-side*(4+s*4),y+4+s*2);stroke(ctx,alpha,j&1?warm[h]:cool[h],.6);detail.starTrails++;
      ctx.beginPath();ctx.ellipse(x,y,.55+s*.30,.55+s*.30,0,0,TAU);fill(ctx,alpha*1.25,edge[h]);
    }
  }
  function mistPath(ctx,span,rise,bend,seed,age){
    const sway=Math.sin(age*.61+hash(seed+7)*TAU)*span*.065;
    ctx.beginPath();ctx.moveTo(-span*.36,-1);
    ctx.bezierCurveTo(-span*.88,-rise*.17,-span*.72+bend,-rise*.49,-span*.33+bend,-rise*.55);
    ctx.bezierCurveTo(-span*.62+bend,-rise*.81,-span*.01+sway,-rise*1.08,span*.23+sway,-rise*.90);
    ctx.bezierCurveTo(span*.62+sway,-rise*1.01,span*.98+bend,-rise*.72,span*.54+bend,-rise*.57);
    ctx.bezierCurveTo(span*.91+bend,-rise*.39,span*.57,-rise*.18,span*.16,-rise*.11);
    ctx.bezierCurveTo(span*.01,-rise*.03,-span*.15,-rise*.01,-span*.36,-1);ctx.closePath();
    // Transparent apertures move inside the connected wet fog.
    ctx.moveTo(-span*.27+bend*.45,-rise*.49);
    ctx.bezierCurveTo(-span*.42+bend*.45,-rise*.64,-span*.07+sway,-rise*.74,span*.08+sway,-rise*.62);
    ctx.bezierCurveTo(span*.12+sway,-rise*.52,-span*.09+bend*.45,-rise*.45,-span*.27+bend*.45,-rise*.49);ctx.closePath();
    ctx.moveTo(span*.12+bend*.5,-rise*.28);
    ctx.bezierCurveTo(span*.02+bend*.5,-rise*.39,span*.27+bend*.6,-rise*.48,span*.39+bend*.6,-rise*.42);
    ctx.bezierCurveTo(span*.44+bend*.6,-rise*.35,span*.24+bend*.5,-rise*.28,span*.12+bend*.5,-rise*.28);ctx.closePath();
  }
  function forest(ctx,w,h,seed,age,fade,gain,grow,details){
    const span=w*(.92+hash(seed+19)*.60),rise=(61+hash(seed+43)*27)*grow,bend=(hash(seed+29)-.5)*span*.49+Math.sin(age*.47+hash(seed+61)*TAU)*span*.07;
    mistPath(ctx,span,rise,bend,seed,age);
    const g=ctx.createLinearGradient(-span,0,span,-rise);g.addColorStop(0,rgba(body[h],0));g.addColorStop(.24,rgba(body[h],.49));g.addColorStop(.49,rgba(cool[h],.22));g.addColorStop(.74,rgba(warm[h],.41));g.addColorStop(1,rgba(cool[h],0));fill(ctx,.22*fade*gain,g,'evenodd');detail.surfaces++;
    ctx.save();ctx.clip('evenodd');
    ctx.globalAlpha=.43*fade*gain;ctx.drawImage(sprites[h*2+(seed&1)],-span*1.05+bend*.2,-rise*1.12,span*2.13,rise*1.30);result.drawCalls++;detail.mistPatches++;
    ctx.globalAlpha=.26*fade*gain;ctx.drawImage(sprites[h*2+((seed+1)&1)],-span*.34+bend,-rise*.83,span*1.20,rise*.79);result.drawCalls++;detail.mistPatches++;
    // A soft, denser cold fold and a smaller warm reflection sit INSIDE the
    // fog. Radial falloff avoids a hard leaf silhouette around the perimeter.
    for(let j=0;j<2;j++){
      const px=(j?-.24:.28)*span+bend*.62+Math.sin(age*.39+seed%7)*2,py=-rise*(j?.73:.38),sx=span*(j?.47:.52),sy=rise*(j?.22:.20);
      ctx.save();ctx.translate(px,py);ctx.rotate(j?-.31:.38);ctx.scale(sx,sy);
      const fog=ctx.createRadialGradient(0,0,0,0,0,1);fog.addColorStop(0,rgba(j?warm[h]:edge[h],.89));fog.addColorStop(.35,rgba(j?warm[h]:cool[h],.52));fog.addColorStop(1,rgba(body[h],0));ctx.beginPath();ctx.ellipse(0,0,1,1,0,0,TAU);fill(ctx,(j?.27:.37)*fade*gain,fog);ctx.restore();detail.mistPatches++;
    }
    ctx.restore();
    // Interrupted internal cool ridge, not an outlined leaf or a central vein.
    ctx.beginPath();ctx.moveTo(-span*.19,-rise*.14);ctx.bezierCurveTo(span*.09,-rise*.31,span*.37+bend,-rise*.23,span*.44+bend,-rise*.44);stroke(ctx,.36*fade*gain,cool[h],.80);detail.ridges++;
    ctx.beginPath();ctx.moveTo(-span*.37+bend,-rise*.68);ctx.bezierCurveTo(-span*.20+bend,-rise*.80,-span*.05,-rise*.89,span*.10,-rise*.82);stroke(ctx,.25*fade*gain,warm[h],.65);detail.ridges++;
    for(let j=0;j<details;j++){
      const s=hash(seed+107+j*131),u=(age*.11+s)%1,x=(s-.5)*span*.83+bend*u*.5+Math.sin(age*.32+j)*2,y=-rise*(.13+u*.68),alpha=Math.sin(Math.PI*u)*.43*fade*gain;
      ctx.beginPath();ctx.ellipse(x,y,.5+s*.45,.55+s*.35,0,0,TAU);fill(ctx,alpha,j&1?cool[h]:warm[h]);detail.dustGrains++;
    }
    result.mist++;
  }
  function court(ctx,w,h,seed,age,fade,gain,grow,details){
    const reach=(43+hash(seed+23)*23)*grow,angle=(hash(seed+61)-.5)*.22-.43,spread=w*(.28+hash(seed+29)*.24),slide=Math.sin(age*.43+hash(seed+31)*TAU)*3;
    ctx.save();ctx.rotate(angle);
    for(let j=0;j<2;j++){
      const dx=j===0?0:spread*.53,top=-reach*(j===0?1:.80),drift=(j===0?1:-1)*slide,half=spread*(j===0?1:.58);
      ctx.beginPath();ctx.moveTo(dx-half*.36,-1);
      ctx.bezierCurveTo(dx-half*.17,-reach*.29,dx-half*.42+drift,top*.77,dx-half*.12+drift,top);
      ctx.bezierCurveTo(dx+half*.16+drift,top*.91,dx+half*.78+drift,top*.71,dx+half*.54+drift,top*.64);
      ctx.bezierCurveTo(dx+half*.31,-reach*.28,dx+half*.31,-reach*.12,dx+half*.15,-1);ctx.closePath();
      const light=ctx.createLinearGradient(dx,0,dx+drift,top);light.addColorStop(0,rgba(edge[h],.55));light.addColorStop(.19,rgba(warm[h],.58));light.addColorStop(.58,rgba(cool[h],.17));light.addColorStop(.83,rgba(warm[h],.29));light.addColorStop(1,rgba(warm[h],0));fill(ctx,(j===0?.29:.14)*fade*gain,light);detail.surfaces++;
      if(j===0){
        ctx.beginPath();ctx.moveTo(dx-half*.10,-reach*.10);ctx.bezierCurveTo(dx+half*.06,-reach*.33,dx-half*.10+drift,top*.64,dx+half*.12+drift,top*.79);ctx.bezierCurveTo(dx+half*.09+drift,top*.51,dx+half*.23,-reach*.34,dx-half*.10,-reach*.10);ctx.closePath();
        const fold=ctx.createLinearGradient(dx,0,dx+drift,top*.87);fold.addColorStop(0,rgba(warm[h],0));fold.addColorStop(.20,rgba(warm[h],.82));fold.addColorStop(.48,rgba(cool[h],.69));fold.addColorStop(.72,rgba(edge[h],.65));fold.addColorStop(1,rgba(warm[h],0));fill(ctx,.47*fade*gain,fold);detail.surfaces++;
        ctx.beginPath();ctx.moveTo(dx+half*.09,-reach*.22);ctx.bezierCurveTo(dx+half*.24,-reach*.37,dx+drift,top*.51,dx+half*.11+drift,top*.67);stroke(ctx,.65*fade*gain,fold,.76);detail.ridges++;
      }
    }
    // Slanted broken motes inherit the light direction but have varied paths.
    for(let j=0;j<details+2;j++){
      const s=hash(seed+97+j*113),u=(age*(.08+hash(seed+j*37)*.05)+s)%1,x=(hash(seed+j*79+41)-.5)*spread*.89+Math.sin(age*.29+s*TAU)*2+slide*u,y=-reach*(.11+u*.77),a=Math.sin(Math.PI*u)*(.45+hash(seed+j*59)*.20)*fade*gain;
      ctx.beginPath();ctx.ellipse(x,y,.48+s*.38,.58+s*.32,(s-.5)*.7,0,TAU);fill(ctx,a,j%3===0?cool[h]:warm[h]);detail.dustGrains++;
      if(j<2){ctx.beginPath();ctx.moveTo(x-1.1,y+1.1);ctx.quadraticCurveTo(x+.1,y-.8,x+.5,y-2.3);stroke(ctx,a*.46,edge[h],.45);detail.ridges++;}
    }
    ctx.restore();
    ctx.beginPath();ctx.moveTo(-w*.32,-2);ctx.quadraticCurveTo(w*.02,-4.2,w*.38,-3.1);stroke(ctx,.17*fade*gain,cool[h],.6);detail.ridges++;
  }
  function source(ctx,r,slot,t,view,q,rank){
    const w=Math.max(8,Math.min(96,r.width)),age=t-r.paintStart,held=t<r.paintEnd,release=held?1:1-smooth((t-r.paintEnd)/TAIL),seed=(Math.imul(Number.isFinite(r.serial)?r.serial:1,73856093)^Math.imul(r.pitch,19349663))>>>0;
    const grow=.37+.63*smooth(age/.27),density=1/Math.sqrt(1+(keys-1)*.22),tailGain=rank===0?1:.38,gain=q.gain*density*tailGain,fade=release*(.82+.18*Math.exp(-age*3)),dir=hash(seed+13)<.5?-1:1;
    if(fade<=.002)return;
    // Clip in viewport space, before the local reflection/rotation. A tilted
    // lens can cross its contact baseline; it must never paint down the keys.
    // The same finite rectangle is included in the host's dirty-clear bounds.
    const spread=Math.max(220,w*4.8);ctx.save();ctx.beginPath();ctx.rect(r.x-spread,r.y-220,spread*2,223);ctx.clip();
    const parts=r.hand===3?2:1;result.contacts++;
    for(let part=0;part<parts;part++){
      const h=parts===2?part:r.hand===0||r.hand===1||r.hand===2?r.hand:2;
      ctx.save();
      if(parts===2){ctx.beginPath();ctx.rect(part===0?r.x-500:r.x,r.y-200,500,240);ctx.clip();}
      ctx.translate(r.x,r.y);contact(ctx,w,h,age,release,gain);
      ctx.translate(0,-2-(held?0:(t-r.paintEnd)*3));ctx.scale(dir,1);
      if(kind==='lake')lake(ctx,w,h,seed,age,fade,gain,grow);
      else if(kind==='stellar')stellar(ctx,w,h,seed,age,fade,gain,grow,q.details);
      else if(kind==='forest')forest(ctx,w,h,seed,age,fade,gain,grow,q.details);
      else court(ctx,w,h,seed,age,fade,gain,grow,q.details);
      ctx.restore();
    }
    ctx.restore();
    if(serials[slot]!==r.serial){serials[slot]=r.serial;result.newEmissions++;}
    include(r,w,view);
  }
  function paint(ctx,time,records,indices,count,view){
    wipe();paintCalls++;
    if(disposed||failed||!ready||!ctx||!Number.isFinite(time)||!view||!Number.isFinite(view.width)||!Number.isFinite(view.height)||view.width<0||view.height<0){result.available=false;return result;}
    collect(records,indices,count,time);if(!keys)return result;
    bounds[0]=view.width;bounds[1]=view.height;
    ctx.save();ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.rect(0,0,view.width,view.height);ctx.clip();
    for(let k=0;k<keys;k++){
      const before=result.drawCalls;
      for(let j=0;j<counts[k];j++){const slot=selected[k*SOURCES+j];source(ctx,records[slot],slot,time,view,QUALITIES[intensity],j);}
      if(result.drawCalls>before)result.active++;
    }
    ctx.restore();if(!result.active)bounds.fill(0);result.sourceWindows=selectedCount;result.omittedRecords=omitted;detail.fields=result.active;detail.sourceWindows=selectedCount;detail.omittedRecords=omitted;detail.drawCalls=result.drawCalls;return result;
  }
  function dispose(){if(disposed)return;reset();releaseSprites();disposed=true;ready=false;result.available=false;}
  function getDiagnostics(){return {revision:'calm-2',available:!disposed&&!failed,configured:ready,failed,reason:disposed?'disposed':failed?reason:ready?'ready':'not-configured',backend:'canvas2d',effect:KINDS[kind],material:kind,disposed,intensity,tone,colors:{...colors,both:'spatial left/right halves'},paintCalls,resourceBuilds:builds,spriteCanvases:sprites.filter(Boolean).length,limits:{keys:MAX_KEYS,records:MAX_RECORDS,sourcesPerKey:SOURCES,tailSeconds:TAIL},counts:{...detail},resources:{spriteCanvases:sprites.filter(Boolean).length},noAudioOrOwnedRaf:true,futureReleaseInvariant:true,perFrameCanvasCreation:0};}
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>!disposed&&!failed,getDiagnostics});
}
function profile(kind){return Object.freeze({createPainter:options=>createCalmPainter({...options,kind}),effect:KINDS[kind],capacity:MAX_KEYS,budgets:Object.freeze({soft:MAX_KEYS,radiant:MAX_KEYS,bloom:MAX_KEYS}),tailSeconds:TAIL,previewSeconds:.8,directCanvas:false,metricKind:'fields'});}
const LAKE_REFRACTION_PROFILE=profile('lake');
const STELLAR_VEIL_PROFILE=profile('stellar');
const FOREST_BREATH_PROFILE=profile('forest');
const COURT_GLEAM_PROFILE=profile('court');

return {LAKE_REFRACTION_PROFILE,STELLAR_VEIL_PROFILE,FOREST_BREATH_PROFILE,COURT_GLEAM_PROFILE};})();
const {createImpactRenderer}=(()=>{/** Optional, event-driven 2D strikes. No audio dependency or DOM creation.
 * One host-owned canvas, 160 reusable slots, and zero idle animation frames.
 */
const CAPACITY=160,TRAIL=5,TRAIL_STEP_MS=25,TOKENS=64;
const EFFECTS=new Set(['meteor-burst','petal-nebula','abyss-medusa','silk-resonance']);
const INTENSITIES=Object.freeze({soft:{count:8,petals:7,medusa:4,strings:5,size:.82,alpha:.61,travel:.82},radiant:{count:12,petals:11,medusa:6,strings:8,size:1,alpha:.79,travel:1},bloom:{count:16,petals:15,medusa:8,strings:11,size:1.14,alpha:.91,travel:1.14}});
const DEFAULT_COLORS=Object.freeze({left:'#63d6c3',right:'#edb170',unknown:'#bca4de',both:'#adcfc2'});
const HANDS=Object.freeze({left:0,right:1,unknown:2,both:3});
function colorHex(value){
  if(typeof value!=='string'||!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value))throw TypeError('Impact colours must be #rgb or #rrggbb');
  return value.length===4?'#'+value.slice(1).split('').map(x=>x+x).join(''):value.toLowerCase();
}
function mix(a,b,amount){
  const av=parseInt(a.slice(1),16),bv=parseInt(b.slice(1),16);
  let output=0;
  for(let shift=0;shift<=16;shift+=8)output|=Math.round(((av>>shift)&255)*(1-amount)+((bv>>shift)&255)*amount)<<shift;
  return '#'+output.toString(16).padStart(6,'0');
}
function createImpactRenderer({canvas,clock=()=>performance.now(),requestFrame=globalThis.requestAnimationFrame?.bind(globalThis),cancelFrame=globalThis.cancelAnimationFrame?.bind(globalThis),random=Math.random}={}){
  if(!canvas?.getContext)throw TypeError('A host canvas is required');
  if(typeof clock!=='function'||typeof requestFrame!=='function'||typeof cancelFrame!=='function'||typeof random!=='function')throw TypeError('A clock, frame scheduler and random function are required');
  const context=canvas.getContext('2d',{alpha:true});
  if(!context)throw Error('Canvas 2D is unavailable');
  const doc=canvas.ownerDocument;
  const x=new Float32Array(CAPACITY),y=new Float32Array(CAPACITY),vx=new Float32Array(CAPACITY),vy=new Float32Array(CAPACITY);
  const age=new Float32Array(CAPACITY),life=new Float32Array(CAPACITY),size=new Float32Array(CAPACITY),angle=new Float32Array(CAPACITY),spin=new Float32Array(CAPACITY),phase=new Float32Array(CAPACITY),curve=new Float32Array(CAPACITY);
  const kind=new Uint8Array(CAPACITY),colour=new Uint8Array(CAPACITY),trailHead=new Uint8Array(CAPACITY);
  const trailX=new Float32Array(CAPACITY*TRAIL),trailY=new Float32Array(CAPACITY*TRAIL);
  const trailRemainder=new Float32Array(CAPACITY);
  const active=new Uint16Array(CAPACITY),free=new Uint16Array(CAPACITY),tokens=new Array(TOKENS);
  const palette=new Array(12),bounds=new Float64Array(4);
  let activeCount=0,freeCount=CAPACITY,tokenCursor=0,frameId,lastTime,disposed=false,width=0,height=0,dpr=1,hasDirty=false;
  let enabled=false,effect='meteor-burst',intensity='radiant',reducedMotion=false,visible=true,colors={...DEFAULT_COLORS};
  let frames=0,emitted=0,dropped=0,duplicates=0,peak=0,clearCalls=0,lastClearReason='initial',maxDrawMs=0,drawCalls=0,lastFrameDrawCalls=0,maxFrameDrawCalls=0;
  for(let slot=0;slot<CAPACITY;slot++)free[slot]=slot;
  const updatePalette=()=>{for(const [hand,index]of Object.entries(HANDS)){const base=colors[hand];palette[index*3]=base;palette[index*3+1]=mix(base,'#fff0bd',.53);palette[index*3+2]=mix(base,'#b8c5ff',.36);}};
  updatePalette();
  const permitted=()=>!disposed&&enabled&&!reducedMotion&&visible&&!doc?.hidden&&width>0&&height>0;
  const erase=()=>{
    if(!hasDirty)return;
    context.globalAlpha=1;context.globalCompositeOperation='source-over';
    context.clearRect(bounds[0],bounds[1],bounds[2]-bounds[0],bounds[3]-bounds[1]);
    hasDirty=false;drawCalls++;
  };
  const clear=(reason='manual')=>{
    if(disposed)return false;
    if(frameId!==undefined){cancelFrame(frameId);frameId=undefined;}
    erase();activeCount=0;freeCount=CAPACITY;lastTime=undefined;tokenCursor=0;tokens.fill(undefined);
    for(let slot=0;slot<CAPACITY;slot++)free[slot]=slot;
    clearCalls++;lastClearReason=String(reason);return true;
  };
  const release=index=>{const slot=active[index];active[index]=active[--activeCount];free[freeCount++]=slot;};
  const opacity=slot=>{
    const fraction=age[slot]/life[slot];
    return Math.min(1,fraction/.12,Math.max(0,(1-fraction)/.48))*INTENSITIES[intensity].alpha;
  };
  const include=(px,py,margin)=>{bounds[0]=Math.min(bounds[0],px-margin);bounds[1]=Math.min(bounds[1],py-margin);bounds[2]=Math.max(bounds[2],px+margin);bounds[3]=Math.max(bounds[3],py+margin);};
  const fillStar=(slot,alpha)=>{
    const px=x[slot],py=y[slot],s=size[slot]*1.8;
    context.globalAlpha=alpha;context.fillStyle=palette[(colour[slot]/3|0)*3+1];
    context.beginPath();context.moveTo(px,py-s);context.lineTo(px+s*.23,py-s*.23);context.lineTo(px+s,py);context.lineTo(px+s*.23,py+s*.23);context.lineTo(px,py+s);context.lineTo(px-s*.23,py+s*.23);context.lineTo(px-s,py);context.lineTo(px-s*.23,py-s*.23);context.closePath();context.fill();drawCalls++;
  };
  const drawComet=(slot,alpha)=>{
    const start=slot*TRAIL,head=trailHead[slot];
    context.strokeStyle=palette[colour[slot]];context.lineCap='round';context.lineJoin='round';
    context.globalAlpha=alpha*.34;context.lineWidth=Math.max(.45,size[slot]*.43);
    context.beginPath();
    for(let point=1;point<=TRAIL;point++){const at=start+(head+point)%TRAIL;if(point===1)context.moveTo(trailX[at],trailY[at]);else context.lineTo(trailX[at],trailY[at]);}
    context.lineTo(x[slot],y[slot]);
    context.stroke();drawCalls++;
    const brightSeconds=Math.min(age[slot],.014);
    context.globalAlpha=alpha*.73;context.lineWidth=Math.max(.65,size[slot]*.75);context.beginPath();context.moveTo(x[slot]-vx[slot]*brightSeconds,y[slot]-vy[slot]*brightSeconds);context.lineTo(x[slot],y[slot]);context.stroke();drawCalls++;
    context.globalAlpha=alpha;context.fillStyle=palette[(colour[slot]/3|0)*3+1];context.beginPath();context.arc(x[slot],y[slot],Math.max(.7,size[slot]*.7),0,Math.PI*2);context.fill();drawCalls++;
  };
  const drawPetal=(slot,alpha)=>{
    const px=x[slot],py=y[slot],cs=Math.cos(angle[slot]),sn=Math.sin(angle[slot]);
    const major=size[slot]*2.6,minor=size[slot]*1.18;
    const dx=cs*major,dy=sn*major,nx=-sn*minor,ny=cs*minor;
    context.globalAlpha=alpha*.87;context.fillStyle=palette[colour[slot]];context.beginPath();context.moveTo(px-dx,py-dy);context.quadraticCurveTo(px+nx*1.8,py+ny*1.8,px+dx,py+dy);context.quadraticCurveTo(px-nx*1.8,py-ny*1.8,px-dx,py-dy);context.fill();drawCalls++;
    context.globalAlpha=alpha*.6;context.fillStyle=palette[(colour[slot]/3|0)*3+1];context.beginPath();context.moveTo(px-dx,py-dy);context.quadraticCurveTo(px+nx*1.8,py+ny*1.8,px+dx,py+dy);context.lineTo(px-dx,py-dy);context.fill();drawCalls++;
  };
  const drawFilament=(slot,alpha)=>{
    const length=size[slot]*7,cs=Math.cos(angle[slot]),sn=Math.sin(angle[slot]);
    context.globalAlpha=alpha*.65;context.strokeStyle=palette[colour[slot]];context.lineWidth=.65;context.lineCap='round';context.beginPath();context.moveTo(x[slot]-cs*length,y[slot]-sn*length);context.quadraticCurveTo(x[slot]-sn*length*.6,y[slot]+cs*length*.6,x[slot]+cs*length,y[slot]+sn*length);context.stroke();drawCalls++;
  };
  const drawMedusa=(slot,alpha)=>{
    const px=x[slot],py=y[slot],growth=Math.min(1,age[slot]/.15),radius=size[slot]*2.65*growth*(.9+.1*Math.cos(age[slot]*8+phase[slot]));
    context.fillStyle=palette[colour[slot]];context.strokeStyle=palette[(colour[slot]/3|0)*3+2];context.lineWidth=.9;
    context.beginPath();context.moveTo(px-radius,py);context.quadraticCurveTo(px-radius*.7,py-radius*1.15,px,py-radius*1.05);context.quadraticCurveTo(px+radius*.78,py-radius*1.05,px+radius,py);context.quadraticCurveTo(px,py+radius*.36,px-radius,py);context.closePath();
    context.globalAlpha=alpha*.19;context.fill();drawCalls++;context.globalAlpha=alpha*.64;context.stroke();drawCalls++;
    context.globalAlpha=alpha*.36;context.lineWidth=.6;context.beginPath();
    for(let rib=-1;rib<=1;rib++){context.moveTo(px,py-radius*1.03);context.quadraticCurveTo(px+rib*radius*.8,py-radius*.45,px+rib*radius*.63,py+radius*.05);}context.stroke();drawCalls++;
    context.beginPath();context.globalAlpha=alpha*.55;context.lineWidth=.72;
    for(let strand=0;strand<6;strand++){
      const sx=px+(strand-2.5)*radius*.27,sy=py+radius*.08;
      const length=size[slot]*(6.3+(strand%3)*1.35)*Math.min(1,age[slot]/.27);
      const sway=Math.sin(age[slot]*(5.4+strand*.23)+phase[slot]+strand*.81)*size[slot]*1.05;
      context.moveTo(sx,sy);context.quadraticCurveTo(sx+sway,sy+length*.31,sx-sway*.46,sy+length*.58);context.quadraticCurveTo(sx-sway*.91,sy+length*.82,sx+sway*.43,sy+length);
    }context.stroke();drawCalls++;
  };
  const drawString=(slot,alpha)=>{
    const px=x[slot],py=y[slot],dx=vx[slot],dy=vy[slot],length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
    const envelope=Math.min(1,age[slot]/.06)*Math.exp(-age[slot]*4.7),amplitude=(4+size[slot]*3.1)*envelope;
    const oscillation=Math.sin(age[slot]*(25+phase[slot]*1.8)+phase[slot]);
    context.globalAlpha=alpha*.68;context.strokeStyle=palette[colour[slot]];context.lineWidth=.68;context.lineCap='round';context.beginPath();context.moveTo(px,py);
    for(let point=1;point<=8;point++){const u=point/8,displacement=Math.sin(Math.PI*u)*oscillation*amplitude;context.lineTo(px+dx*u+nx*displacement,py+dy*u+ny*displacement);}context.stroke();drawCalls++;
    if(colour[slot]%3===1&&age[slot]<.56){
      const u=Math.min(1,age[slot]/.46),displacement=Math.sin(Math.PI*u)*oscillation*amplitude;
      context.fillStyle=palette[(colour[slot]/3|0)*3+1];context.globalAlpha=alpha*.86;context.beginPath();context.arc(px+dx*u+nx*displacement,py+dy*u+ny*displacement,Math.max(.7,size[slot]*.78),0,Math.PI*2);context.fill();drawCalls++;
    }
  };
  const drawPearl=(slot,alpha)=>{context.globalAlpha=alpha*.74;context.fillStyle=palette[(colour[slot]/3|0)*3+2];context.beginPath();context.arc(x[slot],y[slot],size[slot],0,Math.PI*2);context.fill();drawCalls++;};
  const schedule=()=>{if(frameId===undefined&&activeCount&&permitted())frameId=requestFrame(frame);};
  function frame(){
    frameId=undefined;
    if(!permitted()){clear('unavailable');return;}
    const started=clock(),elapsed=lastTime===undefined?0:started-lastTime;
    if(elapsed>250){clear('frame-gap');return;}
    lastTime=started;
    const dt=Math.max(0,Math.min(elapsed,40))/1000;
    const before=drawCalls;erase();
    bounds[0]=Infinity;bounds[1]=Infinity;bounds[2]=-Infinity;bounds[3]=-Infinity;
    for(let index=0;index<activeCount;){
      // Lifetime follows wall time even on a slow display; integration stays
      // capped so a late frame cannot fling a particle across the canvas.
      const slot=active[index];age[slot]+=Math.max(0,elapsed)/1000;
      if(age[slot]>=life[slot]){release(index);continue;}
      const previousX=x[slot],previousY=y[slot];
      if(kind[slot]!==5){
        vx[slot]+=Math.sin(age[slot]*5+phase[slot])*curve[slot]*dt;
        vy[slot]+=(kind[slot]<2?104:kind[slot]===4?16:32)*dt;
        x[slot]+=vx[slot]*dt;y[slot]+=vy[slot]*dt;
      }
      angle[slot]+=spin[slot]*dt;
      if(kind[slot]===0){
        // Five timed samples span 100–125ms at both 60Hz and 144Hz. A late
        // frame writes only the newest five interpolated samples, never a
        // catch-up queue; the draw path still reaches the current bright head.
        const duration=Math.max(0,elapsed),remainder=trailRemainder[slot],total=remainder+duration;
        // Float32 remainders can land microscopically below an exact boundary.
        const due=Math.floor((total+.0001)/TRAIL_STEP_MS),kept=Math.min(TRAIL,due);
        if(duration>0)for(let sample=due-kept+1;sample<=due;sample++){
          const fraction=Math.min(1,(sample*TRAIL_STEP_MS-remainder)/duration),head=(trailHead[slot]+1)%TRAIL;
          trailHead[slot]=head;trailX[slot*TRAIL+head]=previousX+(x[slot]-previousX)*fraction;trailY[slot*TRAIL+head]=previousY+(y[slot]-previousY)*fraction;
        }
        trailRemainder[slot]=Math.max(0,total-due*TRAIL_STEP_MS);
      }else{
        const head=(trailHead[slot]+1)%TRAIL;trailHead[slot]=head;trailX[slot*TRAIL+head]=x[slot];trailY[slot*TRAIL+head]=y[slot];
      }
      const alpha=opacity(slot),margin=kind[slot]===4?size[slot]*12+5:kind[slot]===3?size[slot]*9+2:size[slot]*5+2;
      include(x[slot],y[slot],margin);
      if(kind[slot]===0){for(let point=0;point<TRAIL;point++)include(trailX[slot*TRAIL+point],trailY[slot*TRAIL+point],margin);drawComet(slot,alpha);}
      else if(kind[slot]===1)fillStar(slot,alpha);
      else if(kind[slot]===2)drawPetal(slot,alpha);
      else if(kind[slot]===3)drawFilament(slot,alpha);
      else if(kind[slot]===4)drawMedusa(slot,alpha);
      else if(kind[slot]===5){include(x[slot]+vx[slot],y[slot]+vy[slot],margin*2);drawString(slot,alpha);}
      else drawPearl(slot,alpha);
      index++;
    }
    if(activeCount){bounds[0]=Math.max(0,bounds[0]);bounds[1]=Math.max(0,bounds[1]);bounds[2]=Math.min(width,bounds[2]);bounds[3]=Math.min(height,bounds[3]);hasDirty=bounds[2]>bounds[0]&&bounds[3]>bounds[1];}
    context.globalAlpha=1;
    frames++;lastFrameDrawCalls=drawCalls-before;maxFrameDrawCalls=Math.max(maxFrameDrawCalls,lastFrameDrawCalls);maxDrawMs=Math.max(maxDrawMs,Math.max(0,clock()-started));
    if(activeCount)schedule();else lastTime=undefined;
  }
  const configure=(patch={})=>{
    if(disposed)return false;
    const next={enabled,effect,intensity,reducedMotion,visible,...patch};
    if(!EFFECTS.has(next.effect))throw TypeError('Unknown impact effect');
    if(!Object.hasOwn(INTENSITIES,next.intensity))throw TypeError('Unknown impact intensity');
    for(const field of ['enabled','reducedMotion','visible'])if(typeof next[field]!=='boolean')throw TypeError(field+' must be boolean');
    let nextColors=colors;
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Impact colours must be an object');nextColors={...colors};for(const hand of Object.keys(HANDS))if(Object.hasOwn(patch.colors,hand))nextColors[hand]=colorHex(patch.colors[hand]);}
    const reason=enabled&&!next.enabled?'disabled':!reducedMotion&&next.reducedMotion?'reduced-motion':visible&&!next.visible?'hidden':effect!==next.effect?'effect-change':undefined;
    enabled=next.enabled;effect=next.effect;intensity=next.intensity;reducedMotion=next.reducedMotion;visible=next.visible;
    if(nextColors!==colors){colors=nextColors;updatePalette();}
    if(reason)clear(reason);return true;
  };
  const resize=({width:nextWidth,height:nextHeight,dpr:nextDpr=1}={})=>{
    if(disposed)return false;
    if(!Number.isFinite(nextWidth)||!Number.isFinite(nextHeight)||nextWidth<0||nextHeight<0||!Number.isFinite(nextDpr)||nextDpr<=0)throw TypeError('Finite canvas dimensions and a positive DPR are required');
    const limitedDpr=Math.min(2,nextDpr);
    if(width===nextWidth&&height===nextHeight&&dpr===limitedDpr)return false;
    clear('resize');width=nextWidth;height=nextHeight;dpr=limitedDpr;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);context.setTransform(dpr,0,0,dpr,0,0);
    return true;
  };
  const strike=({x:originX,y:originY,hand='left',token}={})=>{
    if(!permitted())return 0;
    if(!Number.isFinite(originX)||!Number.isFinite(originY)||!Object.hasOwn(HANDS,hand))return 0;
    const now=clock();
    // A foreground stall can leave an old frame pending when a fresh onset
    // arrives. Retire that old pool before remembering this onset's token;
    // otherwise the stale callback would erase the newly emitted burst too.
    if(lastTime!==undefined&&now-lastTime>250)clear('frame-gap');
    if(token!==undefined){for(let index=0;index<TOKENS;index++)if(tokens[index]===token){duplicates++;return 0;}tokens[tokenCursor]=token;tokenCursor=(tokenCursor+1)%TOKENS;}
    const quality=INTENSITIES[intensity],desired=effect==='meteor-burst'?quality.count:effect==='petal-nebula'?quality.petals:effect==='abyss-medusa'?quality.medusa:quality.strings;
    let medusae=0;if(effect==='abyss-medusa')for(let index=0;index<activeCount;index++)if(kind[active[index]]===4)medusae++;
    let count=0;
    for(let index=0;index<desired;index++){
      // A bell has six procedural threads but still shares one pool slot. Its
      // separate assembly ceiling keeps their total curve count bounded too.
      if(effect==='abyss-medusa'&&index===0&&medusae>=12){dropped++;continue;}
      if(!freeCount){dropped+=desired-index;break;}
      const slot=free[--freeCount];active[activeCount++]=slot;
      const r1=random(),r2=random(),r3=random(),r4=random();
      kind[slot]=effect==='meteor-burst'?(index%4===0?1:0):effect==='petal-nebula'?(index%4===0?3:2):effect==='abyss-medusa'?(index===0?4:6):5;
      colour[slot]=HANDS[hand]*3+(index%3);
      x[slot]=originX+(r1-.5)*5;y[slot]=originY-2;
      const fan=(r2-.5)*(effect==='meteor-burst'?1.5:2.15),speed=(effect==='meteor-burst'?100+r3*108:68+r3*85)*quality.travel;
      vx[slot]=Math.sin(fan)*speed;vy[slot]=-Math.cos(fan)*speed;
      age[slot]=0;life[slot]=effect==='meteor-burst'?.55+r4*.4:effect==='petal-nebula'?.65+r4*.5:kind[slot]===4?.92+r4*.28:kind[slot]===5?.72+r4*.32:.52+r4*.42;
      size[slot]=(kind[slot]===4?5.7:kind[slot]===5?1+r1*.5:kind[slot]===6?.7+r1*.6:kind[slot]===1?1.5+r1*1.2:kind[slot]===2?1.4+r1*1.15:1+r1*.8)*quality.size;
      angle[slot]=r2*Math.PI*2;spin[slot]=(r3-.5)*(kind[slot]===2?7:3);phase[slot]=r4*Math.PI*2;curve[slot]=(r1-.5)*(effect==='meteor-burst'?58:90);
      if(kind[slot]===4){y[slot]=originY-20;vx[slot]=(r2-.5)*19;vy[slot]=-(116+r3*34)*quality.travel;curve[slot]=(r1-.5)*12;}
      if(kind[slot]===5){x[slot]=originX;y[slot]=originY-1;vx[slot]=(index/(desired-1)-.5)*92*quality.travel;vy[slot]=-(66+r3*18)*quality.travel;}
      trailHead[slot]=0;trailRemainder[slot]=0;for(let point=0;point<TRAIL;point++){trailX[slot*TRAIL+point]=x[slot];trailY[slot*TRAIL+point]=y[slot];}
      count++;
    }
    emitted+=count;peak=Math.max(peak,activeCount);
    if(lastTime===undefined)lastTime=now;schedule();return count;
  };
  const onVisibility=()=>{if(doc.hidden)clear('hidden');};
  doc?.addEventListener?.('visibilitychange',onVisibility);
  const dispose=()=>{if(disposed)return;clear('dispose');doc?.removeEventListener?.('visibilitychange',onVisibility);disposed=true;};
  const getDiagnostics=()=>({enabled,effect,intensity,reducedMotion,visible:visible&&!doc?.hidden,disposed,width,height,dpr,capacity:CAPACITY,active:activeCount,peak,frames,emitted,dropped,duplicates,clearCalls,lastClearReason,rafPending:frameId!==undefined,maxDrawMs,lastFrameDrawCalls,maxFrameDrawCalls,drawCalls,tokenCapacity:TOKENS,trailSamples:TRAIL});
  return Object.freeze({configure,resize,strike,clear,dispose,getDiagnostics});
}

return {createImpactRenderer};})();
const {MIST_PROFILE}=(()=>{/** Generated by scripts/build-mist-density.mjs. Original deterministic mist density.
 * Six 128 x 192 alpha planes: Float32 density, then Math.round(value * 255).
 * Only immutable base64 is shared; each painter decodes its own private bytes.
 */
const MIST_DENSITY_WIDTH=128;
const MIST_DENSITY_HEIGHT=192;
const MIST_DENSITY_ALPHA=Object.freeze([
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQAAAAABAQAAAAABAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAgIBAQEBAQEBAQEBAQEBAQEBAgICAgICAgICAgIBAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAEBAQICAgICAgICAgIBAQEBAQEBAQIBAQEBAgICAwMDAwIDAwIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAAAAAAAAAAEBAQAAAQEBAgMDAwMDAwICAgICAgEBAQECAwICAgICAgIDBAQEAwMEAwIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQAAAAEBAQEBAQABAQIDAwMDAwMDAwMCAgICAgICAgIEAwICAgMDAwMFBQUFBAUEAgICAQAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQECAgECAQEBAQEBAQEBAQEBAgMDBAQEBAQEAwMDAwMDAgICAgUEAwMEBQQDAwUGBgYGBgUDAgIBAQAAAAEBAQAAAAAAAAAAAAEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQICAgICAgICAQEBAQEBAQEBAgMEBAUFBQQEBAQEBAMDAwMDBQYEBAYGBAMDBQcICAcHBgQDAwIBAQEBAQEBAQEAAAAAAAABAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgICAgEBAQICAwMDAwMCAgIBAQEBAQECAwQFBQYGBgUFBAUEBQQEBAMGBwYFCAcEAwMECAkJCQgHBQMDAgIBAQEBAQEBAQEAAAABAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECAgICAgEBAgICAwMDAwMCAgEBAgEBAQIDBAUGBwcHBgUFBQUFBQUEBAcIBwcKBwQEBAQHCwsLCQgGBAUEAwICAgICAgEBAQEBAQEBAQEBAgICAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEDAwMDAwICAgIDBAQEBAMCAQECAgECAwQFBgcICAgHBwYGBgYGBgUFCAkJCgwJBQUEBAULDQ0LCQgFBQUEBAMDAwICAgEBAQEBAQEBAgICAgIBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgIDAwMDAwICAgMEBAUEAwMBAgICAgIEBQYHCAkJCQkIBwcHBwcGBQYKCgsLDQsHBQUFBQgNDgoIBwYFBQUFBQQEBAMCAgIBAQICAgIDAwMDAgEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQECAgMEBAQEBAMCAwMEBQQEAwECAgICBAUHBwgJCgoKCgkICAgICAcGCgsLDQwPDAgHBgUFBgoLCQcGBgYFBQYGBQUEBAMDAwMCAwMDAwQEBAMCAgIBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAgMEBQQEAwMDAwQFBAQCAQICAgQFBwcICQsLDAwLCgkJCQkJBwkMDQ0ODhAMCQkHBgYHCAkJCAcGBgcGBgYHBgUFBAQEBAQEBAQEBQQEAwICAgICAgECAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAgIDAwQFBQUFAwMDBAUFBAIBAgIDBQYHBwcJDA0NDQ0LCgoKCgoIDA4ODg8PEAsKCgkHBgcICQoJCAcHBwgHBgYIBwYGBgYGBgUGBgYFBQQDAwICAgICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAgMDBAUGBgUFAwMDBQUEAgICAgQFBgcHCAkNDw8PDg0MDAsMCwsPEA8PEBAOCwoKCggHBwgJCgoKCQgHCAgHBgcICAcHCAgIBwcHBwYFBQQEAwMDBAQDAgIBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQECAwQEBQYGBgYFAwIFBQQCAgIDBAUFBgcICg4QERERDw4ODg4NDhISERESEA0LCgoKCQcHCAkKCwsKCQgICAgHBwkJCQkJCQkICAgIBwYHBgYFBQUFBAMCAgIBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEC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BQcICQUCAQIBAgMDBAMBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAQEBAAAAAAAAAAAAAAEBAgIBAQEDBwoIBggICAkJCQoMDAgFAgIFBwgJCAkLDAwKBwYHCQkJCAgICQkJCAgHBgYGBgUFBQYGBgYGBgYGBQQGCAgIBAIAAgECAwMEAwEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAAAAAAAAAAAAAAAAAQEBAgEBAQIGCQcGBwYGBgYGBgYGBAIBAQMFBgkKCQsNDQ0JBggKCQcICAgJCQgIBwcHCAkJCAcGBwcHBwcHBwUEBAYHBwYEAQACAQICAwMDAgEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQAAAAAAAAAAAAAAAAABAQEBAQEBAgYIBgYFBQUEBAMDAwICAQABAgMDBAkLCw0PDgsHCQsIBwgICQoKCQcHBwcICgoJCAcICAgHCAgHBQQFBgcGBQMBAAEBAgICAwQCAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAAAAAAAAAAAAAAAAAAAEBAQEBAQEBBAcGBAQEBAMDAwICAQEAAAABAQEBBQkKCw4PDQkKCgcHCAgJCgoJBwcHBwkKCwoICAgJCQgJCAYFBAUGBgYEAgEAAQIBAgICAwMCAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAQEBAQEBAQEDBgUEAwMDAwICAgEBAAAAAAAAAAACBQcJCw4OCwoJBwcICAkJCQgHBwYHCQoLCgkICQoJCAgGBQQEBQcGBAMBAQABAgECAgIDAwIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEEBQQCAgEBAgICAQEAAAAAAAAAAAEDBAYICw4MCwkGBgcHCAgIBwcGBgcICgoKCQgJCQgHBgUEBAQFBgUDAgEAAAECAQECAgMCAgEAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEAAQIDBAMCAQEBAQIBAQAAAAAAAAAAAAECBAYJDQ0LCAYGBgYHBwcGBgYGBgcICQkICAkJBwYEBAQEBQYGBAIBAQAAAQICAQICAwIBAQAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQAAAQECAgICAQEBAQEAAAAAAAAAAAAAAQIDBQcKDQoHBQYGBgYGBgYGBgUGBwcHCAgHCAcGBAMEBAQFBwUCAQEAAAEBAgIBAQICAgEBAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQAAAQEBAQEBAQEBAAAAAAAAAAAAAAABAQIEBQgKCAYFBQUFBQUFBQUFBQYGBgYGBgYGBQQDAwMEBAcGAwIBAQAAAQECAgEBAQICAQEAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAAAAAAAAAQEBAQEAAAAAAAAAAAAAAAEBAgMEBgcGBQQFBQUFBQUFBQUFBgYGBQUFBQUEAwMDBAQGBwUCAQEAAAABAQIBAQEBAgIBAQAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAAAAAAAAAQEBAQAAAAAAAAAAAAAAAAEBAgQEBQUEBAQEBQUFBQUFBAUGBgYFBAQEBAMDAwMEBQYFAwIBAQAAAAEBAgEBAQEBAQEBAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAQECBAQEBAMDBAQFBQUFBAQEBQUGBgUFBAQEAwMDAwQGBQQCAgEAAAAAAQEBAQEBAQEBAQEAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQABAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAABAQIEBAQEAwMEBAQEBAQEBAQEBQYFBQUFBAQCAwMDBQUEAgIBAQAAAAABAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAABAQQEBAMCAwMDAwQEBQQDAwMDBAUFBQQEAwICAwMEAwMCAQEBAAAAAAEBAQEAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAwQDAwICAwMDAwUFBAMDAgIDBAQEBAMCAgICAwMDAgEBAQAAAAAAAAEBAQAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDAwMCAgICAgMEBAQEAwMCAgICAwMCAgICAgIDAgIBAQEAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAgIBAQICAwMDAwMDAgIBAQECAgEBAQICAgICAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgIBAQEBAQICAgICAgICAQEBAQEBAQEBAgICAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAABAQEBAQEBAQEBAQEAAAAAAAAAAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQICAQEBAQEBAQEBAQEBAQEBAQEAAAABAQEAAAAAAAAAAAABAQAAAQEBAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAgEBAQEBAQECAgICAgEBAQEBAQEBAQECAgICAQEBAQEBAQEBAQEAAAABAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgEBAQEBAgICAgICAgICAgICAgICAgICAgICAgICAgICAgMCAQEBAQECAQEBAQEBAQECAgIBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAQICAgICAwMCAgICAgICAgMDAwMCAgMDAwICAgICAgMDAwMCAgICAgIBAQEBAQEBAgICAgICAgEBAQEBAgEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAECAgICAgICAgIEBQMDAwMDAwMDAwMDAwMDAwQDAwMCAgICAwQEBAQEAwICAgEBAQEBAQIDAwMDAwMDAgEBAQICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEAAAAAAAAAAAAAAAAAAgIDAwICAwMCAgQGBQMDAwQEBAQEBAQEBAQDAwMDAwICAgIDBAUFBQUEAwICAgICAgICAwQEBAQEBAMCAgICAgICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAAAAAAAAAAAAAAAAAAECAwMDAwMDAwMCBAYGBAQEBAQEBQYFBQUEBAQDAwMCAgICAwQFBgYGBQQDAgICAwMDAwQFBQUFBQUFBAICAgIDAwICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAEDAwQEAwQEAwMDBgcGBQUFBQUGCAkIBgUFBAQDAwICAwMDBQYGBgYFBAMDAwMEBQUFBgYGBgYGBgYFAwMCAwMDAgICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAQIEBAQEBAQEAwMGCAcFBQUGBgcJCwwLBwUFBAMDAwMDAwQFBgYGBQUEBAQEBAYHBwcHBwcHBwcIBwYDAwMDAwMDAgICAgIBAgEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAABAgQFBQUFBQUEAwUHBwUFBgYHCAkLDQ4MBwUEBAMDAwMEBAUGBgUFBQUFBQUGCAkJCAgICAkJCQkJBwQEBQQDAwMDAgICAgICAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAECBAUFBQYFBQUDBAYGBgYHBwcICAoODw8KBgUEAwQEBAQEBQUFBQYGBgYGBwkKCwoJCQkKCgsLCwoIBgYGBQQDAwMDAgICAgICAgICAgEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEBQYGBwYGBgUEBgYGBwcICAkJCQ0REQ0HBQQEBAUEBAQFBgYGBwgHBwgJCwsLCwoKCwsMDQ0NCwoJCAcGBQQEAwMDAgICAgICAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMFBgYHBwcHBgUHBwcHCAgJCQkJDRITDgcFBQQFBQUFBQYHBwgICQkJCQsMDAwMDAwNDQ4PDg0MCwkIBwYFBQQEAwMCAgIDAwMCAgICAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgUGBwcICAcHBggICAgICQkKCgoMExUPBwYGBQUFBQUFBggICQoKCgoLDA0ODw4ODg4NDg8ODQsKCQgHBwYGBQQEAwICAgMDAwMCAgICAgEBAQAAAAAAAAAAAAAAAAAAAAAAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAYHBwgJCAgHCAkJCQkJCgoLCwwSFhAIBwcHBgUFBgYHCQoKCwsLCwwNDxANDQ0ODQwNDg4MCggIBwcHBwcGBQQDAgIDBAQEAwMCAgICAgEBAAAAAAAAAAAAAAAAAAAAAAABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEDBQcICQkJCAcICQkKCgoKCgsMDBAUEQoICAgHBgYGBgcKDAwLCwwMDQ4PDgwMDAwMCwsODgsJCAgHBwcICAcFBAMCAgQFBQQDAwMDAgICAQEBAAAAAAAAAAAAAAAAAAAAAAAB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AgUGBwcGBgUDAgIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAgICAgICAgIBAQAAAAACAwQEBAQFBwYGBwcICgsLCQcFBAUGBgcMDg8PEBAQERESERISDwkIBgUGBwQAAAAAAQICAgIBAQECBQYGBgYFBAMCAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAgICAgICAQAAAAAAAAECBAMDBAUHBgYHBwcJCwsJBgUEBQUFBgkMDQ0NDQ4ODg4ODg4OCQcGBAQFBgIAAAAAAQICAgICAgMEBQYFBQQDAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQABAQEBAQICAQEAAAAAAAAAAAEDAwMDBAYFBgcHBwgKCgoFBQQEBQUFBgkLCwsMDAsLCwwMCwoIBgYFBAQEBQIAAAAAAQICAgICAwQFBQQEAwICAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAQEBAQEBAAAAAAAAAAAAAQMDAwMDBAUGBwcGBwgJCQYEBAQEBAQFBggJCgoKCQkKCgoKCAYFBQUEAwMEBAEAAAAAAQEBAgMDBAQEBAMCAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQAAAAAAAAAAAAAAAgMDAwMDBAYGBgYGBgcIBgQEAwMDAwMEBgcHBwcGBgcICAcHBQQEBAQEAwIDAwEAAAAAAQECAgMDAwMDAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAAAAAAAAAAAAAAAACAwMCAgIDBQUFBQUEBQYFAwMDAwMDAwMEBAQFBAMDBAUGBgYEAwMEBAMDAgIDAgAAAAABAQECAwMDAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgICAgIEBAQEBAMDBAQDAwMDAgICAgIDAwMCAgICAwQFBAMCAgMDAwMCAgICAAAAAAABAQICAgICAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQICAQEBAgMDAwMDAgIDAwICAgICAgICAgICAgICAgICAgQDAgICAgICAgIBAgIBAAAAAAABAQECAgICAgEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQIBAQEBAgMDAwIBAQICAgICAgICAgEBAQEBAgICAgEBAwICAQECAgICAQEBAQEAAAAAAAABAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAgICAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgIBAQEBAQEBAQEBAQAAAAAAAAABAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAQEBAQAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQEBAQEAAAAAAAEBAQEBAQEBAQEBAQEBAQEAAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAQEBAQEBAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAABAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAABAQEBAQEBAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAQEBAQEBAQICAgICAgICAQEBAQEBAQICAQICAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAgIBAQEBAQEBAgEBAQECAgICAgICAgICAgEBAQECAgICAQEBAgICAgICAgIDAwMBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAgICAgICAgEBAQEBAgICAQICAgICAgICAgIDAgICAQEBAQECAgEBAgICAgMDAgICAgQEAwICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQICAgICAgMCAQEBAQICAgICAgICAgMDAwMDAwMCAgEBAQEBAQICAgMDAwMDAwMDAwIDAwYEAwMDAwICAQEBAAAAAAAAAQABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgICAgMDBAIBAQECAgICAgICAgIDAwMEBAQDAwIBAQEBAQEBAQIDBAQEBAQEBAQEAwMDBgUDAwQDAwIBAQEAAAAAAAEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAwMDAwQEAgEBAgICAgICAgICAgMDBAQEBAMCAQEBAQEBAQECAwQFBQUGBgYGBQUEBAQGBQMDBQQEAgEBAAAAAAAAAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgMDAwQEBAQCAgICAgICAgICAgICAwMDBAQDAwEBAQEBAQEBAQIEBQcHBwcICAgHBgUFBQcFAwMGBQQCAQEAAAAAAAEBAQICAgICAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAwQEBQUFBQICAgICAgMCAgICAgIDAwMEAwMCAQEBAQEBAQEBAgQHCQkJCQoKCQgHBgcHCAYEBAcGBAIBAQAAAAABAQECAgICAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEDBAUGBgYFAwICAgIDAwICAgICAwMDAwMDAgIBAgIBAQEBAQECBQgKDAwMDAsKCQgHCAoKBgUEBwYEAgEAAAAAAQECAgMDAwMDAgICAgIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQMFBgcHBwYDAgMCAwMCAgICAgIDAwQEAwMCAgICAgEBAgICAQIECQwNDw4ODQwKCQkKDA0HBgUHBQMCAQAAAAABAgMDBAMDAwMDAgICAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAwUHCAgICAUDAwIDAwMCAgICAwMDBAQDAwICAgICAQICAgIBAgQIDQ8REQ8PDgwKCgsNDggGBggFAwIBAAAAAQIDBAUEBAQEAwMDAgMCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQIEBggICAkJCAMCAgMDAwICAgIDAwMEBAQDAgICAgIBAgICAgEBAwgKDRESEREQDgwLCw0OCQcHCAQCAgEAAQABAwUGBgUEBAQEAwMDAwIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgQHCAgJCwoIBAEBAwMDAgICAgIDAwQEBAMCAgICAgIDAwICAgEECQoLEBEREhIQDgwNDg8LCAgJBAICAAAAAQMFBwcGBgUFBQQEAwQEAwIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEDBQgJCQsLCgkDAQEDAwICAwMDAwMDBAQEAwICAwMCAgMDAgICAQQKCwsOERETFRMQDg4QEQ0JCwkDAgIAAAACBQcJCAgHBwYGBQUFBQQDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgMGCQkKDAsJCAIBAQIDAgMDAwMDAwMDBAQDAgMDAwIDAwMCAgIBBQsMDA4RERQXFhMQERIUDgsLBwICAQABAQMHCQoKCQoJCQgHBwYGBQQCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAwYICgwLCgkFAgEBAgMCAwMDAwMDAwMDBAMEBAMCAwMDAwICAQIGDAwNDhETFRgYFRMTFRQPDQoFAQIBAAACBgkKCwsMDQwLCgkIBwYFBAMBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQIDBQgLCwoKBgIBAAECAgIDAwMDAwMDAwMDBAQDAgMDAwMCAgECAwkNDQ0OERQXGhgWFRUVEg4MCAMBAgEAAQMICgkLDQ8PDg0LCgkIBwYEAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgQFCAwKCgYDAgEAAAECAgMCAgMDAwMDAwQEBAMDAwMDAgIBAgMHDA4NDg4QFBkaGBcWFRQQDAkGAgICAQACBQoJCQsOEA8PDQwLCgkHBQMCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQIDBAUICwoIBAIBAAAAAAEBAgICAgIDAwMDBAQEAgMDAwICAQIEBwsODg0ODhAUGRoZFxcWEg4LCAQCAgIBAQMHCgkKCxAREA8ODQwLCQcFAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAQECAgMEBQgLCgYDAgEAAAAAAQECAQICAgIDAwMEBAQCAwMDAgICBAcKDQ8PDg4PEBQZGhkZGBUQDQoGAwICAQEBBAkKCgwPEQ8ODw8ODQsJBwQCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEAAAAAAAAAAAAAAAEBAQICAgMFCAoIBQIBAAAAAAACAgICAgICAgIDAwQFAwIDBAMCAQIGCg0PEA8PDw8QFBgaGRgVEQ4LCAQCAwICAQMFCwoNEQ4LCw4QEA4NCwkGBAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAAABAQEBAQABAQEBAQICAwYICQgEAgEAAAAAAAICAwMCAgICAgMDBAUDAgQEAwIBAwgNDg8QEBAQEBASFhcWFBIPDAgEAwMDAwICBAgLDBIOCgkMEREQDw0LCAYDAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEAAAEBAQECAgIDBggICQQBAAAAAAABAwMDAwMCAgICAwQEBQIDBAQDAgIECxAQEBEQEBAQERETExIRDwsHBAIDAwIFAgIFCg0REgsKChASERAODQsIBgMCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgEBAQEBAQAAAAEBAgICAwMFCAoJAwEAAAAAAAEDBAQEAwICAgICBAUEAgQEAwMCAgUNEREREhEREREREREQDw4KBQMCAwMDBQQCBAgOEBMNCwoMEhIRDw0MCwgGAwIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAQEBAQEBAAAAAQIDAwMDAwQHCgkDAQEBAQAAAQIEBAQEAgICAgMEBAMDBAQDAgIDBw8TEhESERESEhIREA4NCgUDAwMCAwQEAwQIDBESEQsKCgwREQ8PDQsKCQYEAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEAAAABAwMDBAQDAwQGBgQBAQEBAQAAAQMEBAQDAgIDAwICAwQEAwICAgQJERQTEhMSEhMTEhEOCwkHBAMDAgICAwMGCQ0SEhQLCwoKCw0ODA0NCwoIBgQDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEAAQIDAwMDAwQEAwMFBAICAgIBAQABAQMEBAMCAwIBAgQEBAQDAgMEBgwTFRQTExITFBMSEAsIBgQDBAICAgMDBgsPEhMTDgsLCwoKCgoKCQsMCggGBAMCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAgICAgICAwQEAwUFAwMDAwIBAQABAgQEAwICAgIEBQQEAwIDBggJDxQWFhQUEhMUFBIOCQYEAwQEAwIDBAcMEBEVExYMDAwLCwoKCQkICAoKCAYFAwIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAgICAgICAwQEBgYEBAQEAgEBAQEBAwUDAgIBAwQEBAMDAgYKCw0SFRYXFBQSExQUEAsHBQQEBAMCAwUIDBERFBMUEQ0MDAsLCgoJCAcHCAkIBwUEAwIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQECAgICAgICAwQHCAcGBQQCAgIBAQECBQQCAQIDBAQDAwIDCg0PEBQVFRUUEhARExIOCgYFBQUDAwIEBwwPEhMVExYNDQwMCwsKCgkIBwYGBwgHBgQDAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEBAQEBAQEBAQECAgICAgICAgIEBgcJCQcFAwICAgEBAQEDBQIBAgMDAwICAgcNEBESFBQREREQDg4PDgwIBQYFBAMDAgYLDhQTFRUUEA0MCwsLCwoKCAcHBgYGBwcGBQMCAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQECAgICAgMDAgICAgMFBgcHBgQDAgICAQEAAQIGAgECAgICAgMFCg4REhMUEg0MDg0MCwsLCgYFBgUDAwIECA4SFxYWFREODQwLCwsLCgkHCAkIBgUGBgYFBAIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQICAgICAgIDAwQDAgICAwQFBQUEBAMCAgIBAQABAQQEAQECAQECBAYKDhESExMPCwoLCwoJCQkHBQYGBAMDAgYMEhgaGBYSDg4NDAsLCgoJCAgJCQkHBgUGBQUEAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgICAgICAwMEBQQCAgIDBAQEAwIDAwICAQEBAAABAwMBAQEBAQIDBQkMDxAREg4KCQoKCQgHBgUFBgQEAwIECA8XGxsXFxAPDg0NCgkJCAgICAcICAgHBgYFBAMCAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAQEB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AwMDAgIEBQgKCgoKCQkICAgHBwYFBAMCAgIBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAgMFBwwODg0JBwYFBQYHCAgICAkJCQYDBQkKCQsLCgkIBwcLCQcIBwMCAwYCAgEBAgICAwMEBAMDAwQGCAoKCgoJCAgICAcGBQUEAwICAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAwQFCQwNDAgHBgUFBgYHBwcHCAkJBgMECAsICgoJBwcHBwwIBgcGAgIEBAECAQEDAwMEBQUEBAQDBAYJCgoKCgkIBwcHBwYFBAQDAgIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAABAQEBAQEBAQEBAQEBAQEBAAAAAQECAwQHCgsKBwYGBQUFBgYGBQYHCAgFBAQICwgJCQgGBwcMDwYFBgQCAgUCAQEBAgMEBAUFBQUEBAQEBQgJCgkJCAcHBgYGBgUEAwMCAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAABAQEBAQEBAQAAAAAAAAAAAAAAAQIDBAUJCggGBQUFBAUFBQUEBQYHBwUEBQgLBwgIBgUGBw0OBgQGAwICBQEBAQIDBAQFBQYGBQMDBAMEBwgJCQgHBgYFBQUFBAQDAgIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAQEBAQEAAAAAAAAAAAAAAAEBAgMDBQcJCAYFBAQEBAQEAwQFBQYGBQQHCQsHBwcFBQQFCgwHBAYDAgIEAgEBAgMEBQUGBgYFAwIDAwMFBgcHBwYFBQQEAwMDAwICAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAQIDAwQEBgcIBgUEAwMDAwMDAwQFBQUFBQgJCwcGBgQFAwMGCwcEBQMCAwMCAQECAwQEBQUFBQUEAgIDAwMEBQYFBQQDAwICAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwMDAwQEBQYGBAMDAgICAgICAwUFBQUICAkKBgYGBQUCAgQIBgUFAwECAwIBAQIDBAUEBAUFBQUCAQICAgMEBAQDAwICAgEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAwMDAwMDBAQDAwICAQEBAgIDBAUFBwkJCgcFBQQGBAICAwUFBQUDAQICAgEBAgMEBQUFBQQEBQQCAQICAgICAgICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAgICAgIDAwICAQEBAQEBAgMEBQYJCQkHBQUFBQUCAgMDAwUGBQMCAgICAQIDBAQFBQUFBQUEBAMBAQICAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgICAQEBAgICAgEBAQEBAQECAwQFBwkJCAQEBAQFBAICAwMDBAcFAwIBAgICAgMEBQUFBQUFBQQEAwIBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEBAQEBAgEBAQEBAQEBAQEBAQEBAQMDBAYHCAcFAwMDBAQCAgIDAgIEBwUEAgICAgICBAUFBQUFBQQEBAQDAwEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAQEBAgMEBQYGBQMDAwMEAwECAwMCAgMGBgQDAgICAQIEBQUFBQUEBAMDAwMCAgEBAQEBAQEBAAAAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAQECAgMEBQQDAgICBAMCAQICAgICAwQGBQQDAgEBAgQFBAQEBAQDAwMCAgICAQEBAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAQECAgMDAwICAQIDAwEBAQICAgICAwQFBAMCAQECAwQEAwMDAwMCAgICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEAAAAAAAAAAAAAAAABAQEBAgICAQEBAQICAQEBAgICAgICAgQDAgEBAQIDAwMDAwMDAgIBAQICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAgIBAQECAgECAgICAwMCAQEBAgICAgICAgICAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAAABAQEBAQEBAQECAQECAgIBAQEBAgICAgICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAABAQAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAAAAAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAAABAQEBAQEBAQEBAQEAAAABAQEBAQAAAAAAAAAAAAAAAAAAAAEBAAAAAAEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQIBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQECAgICAgEBAQEBAQEBAQEBAgICAgIBAQEBAQEBAQECAQAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAQEBAQEBAQEBAgICAgICAgICAgICAgIBAQEBAgICAwMDAgEBAQEBAgICAgIBAAABAQEBAQEBAQEBAQICAQEBAQEBAQEBAQICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAAAAAQEBAQEBAQICAgIDAgICAwMDAgICAgICAgIBAQECAwMEBAQEAgICAgIDAwICAQAAAQEBAQEBAgICAgICAgICAgICAQECAgICAwMDAgICAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAgICAgICAwMCAgMDAwMDAgICAgICAgEBAgMDBAUFBQUEAgICAwMCAQEAAAEBAQEBAQICAgICAgICAgICAgIBAgICAgIDBAMDAgICAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAgICAgICAgICAgICAwQEBAMDAwMDAwMCAQECBAUGBgYHBwYEAwQEAwEBAAAAAQECAQICAgMDAwMDAwICAgIDAgICAwMDAwMFBAQDAwMDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQICAgICAgICAgICAgMEBQUEAwMDAwMEAgEBAQIEBQgICAgIBwYEBQQCAQABAQEBAgICAwQEBAQEBAQEAwMDAwMCAgMDAwMDBAUFBQQEAwMDAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgIBAQEBAgICAgICAgMDAwMDBAUFBQQEBAQEBAMCAgICAgMFCAkJCAgICAYGBAIAAAEBAQICAgQFBgYFBQYGBQUEBAQEAwIDAwQEBAQEBgYFBQQEAwMDAgICAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAgICAgICAgICAgICAgIDAwMEBAUFBgYFBAQFBQUGBAICAgIDBAUICQkIBwcHBwYDAQAAAQECAgIDBQcICAcHCAgHBgUFBQUEAwMEBQQEBQYHBwYFBQQEAwMDAgIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQICAgICAgICAgICAgICAwMEBAQFBgYGBgUFBQUGBwgFBAQEBAQFBgkJCQcGBQYGBQIAAAABAQICAgQHCAoKCgoKCggHBgYGBQQDBAUFBQUGCAgHBwYFBQQEAwMCAgEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgICAwMDAwMDAwMCAwMDBAQFBQYGBgcGBQYGBgcKCgcFBgYGBgYHCgoIBgUEBQQDAQAAAAEBAgICBQgKCwwMDAwLCggHBwYGBAQFBgYGBgkKCQgIBwYFBAQDAwICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAgMDAwQDAwMDAwMDBAQFBQYGBgYGBwYGBgcHCQwLCQcICAgIBwgKCggGBQMDAgEBAAAAAAICAgIGCQwNDg4ODg0KCAcHBwYFBQYHBwcICwsKCQgHBgUEBAMDAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIDAwMEBAQDAwQEAwQEBQUGBgYGBgYIBwcHCAgLDQwKCQoKCgoKCQsLCAYEAwEBAAAAAAAAAgICAwgLDg8QERISEAwJBwcGBgUFBwgKCQoNDAsKCQcGBQQEAwMCAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgMDBAQEBQQDBAQEBAUFBgYGBgYGBwkICQkJCQwNCwsLDQ4NDAwLDAwJBgMBAAAAAAAAAAABAgMFCg0QEhQWFhYUDwsIBwYGBQYICQwMCw0NCwoJCAYFBAQDAwMCAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECAwQEBQUFBAMEBAUFBgYGBgYGBgYICgkLDQsMDAsLDA4REQ8ODQwNDgkFAgEAAAAAAAAAAAECBAkNDxIVGBgXFxcUDgkHBgYGBwkKDg8NDQwKCgoIBgUEBAQDAwICAgIBAQEAAAAAAAAAAAAAAAAAAAAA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AgICAgICAgICAgICAgICAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQECAgMEBAQDAwMEBQYFBAIBAAEBAQMEBQYHBwcICQkIBwYHBwgJCgkJCQkJCgsLDw4NDAsLDQ4PGB8fDgwOExgZEwkGAwICAgICAwICAgIBAQECAgICAgIBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAwQDAwMCAwMEBQUEAwEAAAABAgQGBwgIBwgICAgGBQYGBwkJCQgICQkKCgwODQwMDAwNDhQcHRwQCgwQFhcRCAQDAwICAgICAgICAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQECAgIDAwICAgICAwQEBQUDAgEAAAABAwQGBwgICQgIBwUFBgYHCQkICAgICQkKDQ0LDA0NDQ0UGhsbGhEKCw4TFQ8HBAMDAgICAgICAgEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQICAgMCAgICAgIDAwQEBAQCAQAAAAECBAUGBwgJCQcHBQUFBgYICQgHCAgJCQwMCwsMDAwMDhcZGRkYEAkKDRETDAYDAwMCAgICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAgICAgEBAgICAgIDAwMEBAIBAQABAQIDBAUGBwgJBwYFBAUFBgcICAcHCAgJCwoKCwsLCwsOExUWFhUOCQkLEBEJBQMDAgICAgICAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAgIBAQEBAQECAgIDAwMDAgEBAQEBAQMEBQYHCAkHBgYEBAUFBgcHBwcIBwkKCQoKCgoKCgoLDA4QEQwICAoPDwYEAwMCAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQECAQEBAQEBAQICAgICAwIBAQEBAQEBAgMEBQcICAcFBQUEBAUFBQYHBwgHCQgJCQkJCQkJCAkJCQoLCQgHCg8OBQMDAwIBAQEBAQEAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAQEBAQEBAQICAwQEBgcHBgYFBQUDBAQEBgcHBwcICAgICAgICAcHCAgICAgHBwcJDQwFAwMCAQEBAQEAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAwQEBQYGBgYFBQQDBAQFBgcGBwcHBwcHBwcHBgcHBwcHBwYGBggMCwQDAgIBAQAAAAAAAAABAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAQEBAQEBAQICAgICAwQEBQUGBgYFBAMDBAYGBgcGBQYGBgYGBgYGBgYGBgYGBgYGCAoJAwICAQAAAAAAAAAAAAABAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAAAAAQEBAQEBAAAAAAAAAAAAAAABAQEBAQECAwMEBQUGBQUEAwMFBgUGBgUEBQUFBQUFBQUFBQUFBQUFBgcHCAcCAgEAAAAAAAAAAAAAAAEBAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQABAQEAAAAAAAABAQEAAAAAAAAAAAAAAAAAAAEBAQICAwMEBQUEBAMDAwQFBQYEBAQEBAQEBAQEBQUEBAQEBAQGBwcHBgICAQAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAEBAQAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAABAQICAgMEBAMDAwMDBAUFBQMDAwMDBAQEAwQEBAQEAwMEBQYGBgUFAwEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAABAAAAAAEBAQECAgMDAgICAgIDBAUDAgICAwMEBAMDAwMDAwMDAwMFBQUFBAQDAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAEBAQEBAgICAQICAgIDAwICAgIDAwMDAwICAgICAgIDAwQEBAQDAwIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAAAAAAAAAAAEBAQEBAQEBAQICAgECAgICAgICAgICAgICAgMDAwMDAwICAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQIBAQEBAQEBAQEBAQECAgICAgICAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQICAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAABAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAQEBAQAAAAAAAAABAQEBAQEAAAAAAAAAAQEBAQEBAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAABAQEBAQEBAQEBAQEAAAAAAQEBAQEBAQEBAAAAAQEBAQEBAQEBAQAAAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQAAAAAAAQEBAQEBAQEBAQEBAQEBAQEBAQEBAgICAgICAQEAAAABAQEBAQEBAQEBAAAAAAEBAQAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAQICAgICAQEBAQEBAgIBAQIDAwICAgICAQEAAAEBAQEBAgEBAQEAAAABAQEBAQAAAAEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAgICAgICAgICAgEBAgIDAwICAwQEAwICAwICAQEAAQEBAQEBAQEBAQAAAQEBAQEBAAABAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAgIBAQEBAQICAgICAwMDAwMDAwMDBAQEAgIEBQUEAwMDAwIBAQEAAQEBAQEBAQEBAAABAQEBAQEAAAEBAQICAgEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAEBAQEBAQICAgICAgIBAQEBAQICAwMDAwMDBAQEBAUFBQUDAwYGBgQDAwMDAwIBAQEBAQEBAQECAQEAAQEBAQIBAQAAAQEBAgMCAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQECAgICAwMDAgIBAQEBAgMDAwMDBAQEBAUFBgcHBgQEBwcHBQQEAwMDAgIBAQEBAQEBAgIBAQABAQEBAgEBAAEBAQIDBAMDAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQECAgIDAwMDAwMDAgEBAQECAwICAwMDBAUFBgYHCAgGBgYJCAgGBQQEAgICAQEBAQEBAQECAgEBAQEBAQECAQEBAQECAwQEBAQCAQEBAQEBAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQECAQECAgICAwMDAwQEBAMCAgEBAQICAgICAgMEBQUGBggKBwYICQwKCQcFBQQCAQEBAQEBAQEBAQICAQEBAQEBAgIBAQECAgIFBQUFBQIBAQEBAQEAAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQICAgICAwMDBAQEBAQEAwICAgICAgICAgICAgMEBAUGCAsIBwkNDwwKCAYFAwEBAAAAAAEBAQEBAQEBAQEBAQECAwIBAQMCAwYGBQYGAwIBAQEBAQABAQEBAQAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQECAgIDAwMDBAQEBAUFBQQDAwMDAwICAgICAgICAwMEBAYKDQoJCxETDgsJBgUCAQAAAAAAAAEBAQEBAQEBAQEBAQIDAgECBAMEBwYGBwYDAgIDAgEBAQEBAQEBAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQECAQEBAQICAwMDAwQEBAUFBQUFBAMDAwQDAwMDAwMDAwMDAwQEBgwPDAsNExYQDAgFAwEBAAAAAAAAAAEBAQEBAQEBAQECAgMCAQMFAwUIBwcHBgQDAwMCAQEBAQEBAQEBAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAgICAgEBAgMDAwQEBAUFBQUGBgUEBAQEBAQEAwMEBAQEAwMEBAUGDRAMDQ4UGxMMBwQCAQEAAAAAAAAAAQEBAQEBAQEBAQICAwICAwYEBQkICAgFBAQEBAIBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQECAgICAgICAwMEBAUFBQUFBgYGBQUEBAQEBAQEBAUFBQUEBAUFBQgNDgwODxIeFgwGAwIBAQAAAAAAAAAAAAEBAAEBAQECAgIDAwIDBwUFCQkJCAUEBAQEAgEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAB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GBMQDw4NDAsOEBAPDgwKCQcFBAQEBAUEAwIBAQEBAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAgICAgIDAwICAgMDAwQDAwMEBggJCQoLDAwMDAwKDA0OEBUaFhEPERMTERATFxQRERAaHhURFBEPDAwNEwsJCw8PERQTEhAODQwLCw0PDw4NCwkHBQQEBAQFBgUDAgIBAQEAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEBAgICAwMCAgIDAwMFBAICAgMEBQYICgwNDQwMCgwMDA4QFxoVEQ8RExEQDxEVFBEPDhscFhARDgwKCg4TCQkLDg4PEBAQDw4MDAsKDQ8ODQ0LCAUEBAQEBAYHBgUDAgIBAQEAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQICAgIDAgICAgMDBQUDAgICAgMDBAUJDA0LCQkLCwsMDRAWFxQRDxESDw4OEBUVEQ4MGBkVDQ4MCwgKEBEJCAwODA4PDw8PDQwLCgoODg4NDQsIBQUEBAQFBgYFBQQDAgEBAQAAAAAAAAAAAAAAAAAAAQEBAQICAgEBAQEBAQECAgICAgICAgICAwMFBAMEBAQEBAQFBQYHBwcHCQoKCwsMDhESERAPERAODQ4QFBYSDQoVFhMLDAsJBgwSCggJDgwLDA4ODg8NCwoJDA4ODQ0MCwgHBgYFBQYGBQQEAwMCAQEBAAAAAAAAAAAAAAAAAAABAQEBAgICAQEBAQEBAQICAgICAgICAgICAwQDBAQFBQUFBQUGBgYHBwcICQoKCgoKDA8QDw8QDw0NDhEUFhMNCRIUEQkLCgcJEA4ICAwODAsNDQ0NDw4LCgsNDg0NDAsKCQkICAcGBgUEBAMDAgIBAQEAAAAAAAAAAAAAAAAAAAEBAQICAgIBAQECAQEBAgICAgICAgICAgIEAwQEBQUFBQUFBQYGBwcHBwgICQgHCAgJDQ8PDhAODQ4PEhQVEwwJDxIOCAoKBw8RCAcJDg4NDQ8ODQ0PDQwLDQ0NDQ0MCwoKCQkIBwYFBAMDAwICAQEBAAAAAAAAAAAAAAAAAAABAQEBAgICAgEBAQIBAQEBAQECAgICAgICAgQCBAQEBQUFBQUGBgYHBwcHBwgGBQUFBgcMDg4ODw4MDQ8RExQSDAoOEAsHCQoLEA0HBwwODg0ODw4MDA0NDQ0NDQ0NDAsKCgkJCAcGBQUEAwICAgIBAQAAAAAAAAAAAAAAAAAAAAEBAQICAgICAQEBAgIBAQEBAQECAgICAgIDAwMEBAQEBAUFBQUGBgYGBwcHBgQDBAQFBgsNDQ0PDQsMDhESExALCgwOCgYHCxESBwYJDQ0MDA0ODQsKCw0NDQwNDAwLCgoJCAcGBQUEBAMCAgICAQEBAAAAAAAAAAAAAAAAAAAAAQEBAgICAgICAQECAgEAAQEBAQICAgICAgQDAwQEAwMEBAQEBAUFBgYGBgYEAwMDAwQGCwwMDQ4MCgsOEBERDQoJCgwLBgYLERAGBwsMCgkKDA0MCgkKDA0MDAwLCwoJCAcHBQMCAwMDAgICAgEBAQEAAAAAAAAAAAAAAAAAAAABAQEBAQICAgIBAQICAQEBAQEBAQECAgIDAwMEBAMDBAQEBAMDBAQEBAUFBAMDBAMDAwUKCwsMDQsJCg0OEBALCQgJCQoGBQoPDAUHCwsIBwgLDQsJCAgLDAwLCwoKCQgHBgQDAgICAgICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQECAgEBAgIBAQEBAQEBAQEBAQICAwMDAwQFBgUEAwMEBAQEBAQEAwQFAwMDBQoKCgsMCgkJCw0ODgoIBwgICgYECA0LBQcJCAUFBggLCwgHBwkLCwoKCQgHBgUDAgICAgEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQICAQECAgEBAQEBAQEBAQEBAQIDAwMCBAUGBgUEBAQEBAUEBAQEBQQDAgQGCQkJCgsKCAgKCw0NCggGBgYJBQQGDAsGBgcGBAQFBggKCAYGBgkJCQgIBwYEAwICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQICAQEBAQEBAQEBAQEBAgMDAgMEBAUFBQQEBAQEBQQEBAQFBAICBAYHCAgJCgkIBwgJCgsJBwUFBQgEAwUKCwYFBQQDAwQEBQgIBQUFBwgIBwYFAwICAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAgIBAQEBAQEBAQEBAQECAgICBAQDBAQEBAQEBAQEBAQEBAQDAgIEBQYHBwgICQgGBwcICQkGAwMEBwQDBAcKBwUFBAMDAwMDBQcGBAQFBgYFBAMCAgIBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQECAgEBAQEBAQEBAQEBAQICAgIEAwMEAwMDAwMDAwQEBAQEAwMCAgMFBQYGBwcHBwUGBgcHBwQCAgMGBAMDBQkIBgUEAwICAgMDBQYDBAMEBAMDAgICAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQICAQEBAQEBAQEBAQEBAgICAwQDAwMDAwMDAwMDAwMEBAMCAgICAgQEBAUGBgYGBAUFBQUFAwIBAgUDAwIEBwcGBQQCAgICAgMEBAMDAwMCAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAgEBAQEBAQEAAAEBAQECAgIDAwMDAwMDAgIDAwMDAwICAgICAgICAwMDBAUFBQUDBAQDAwMCAQECAwMDAgMFBgYFBAICAQICAgMDBAICAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQAAAQEBAQICAwMDAwMCAgICAgMCAgIBAQEBAgICAQECAwMDBAQEBAMDAwICAQEBAQECAwICAgMFBQUEAgEBAgICAgMDAgICAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQEBAQEBAAABAQEBAgIDAwMDAgICAgICAgEBAQEBAQECAgEBAQECAgIDAwMDAgICAQEBAQEBAQECAgICAgQEBAMCAQEBAgICAgICAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQEBAQEAAAEBAQECAgMDAwICAgICAgICAQEBAQEBAQEBAQEBAQEBAQICAgICAgEBAQEBAQEBAQEBAQICAwMEAwIBAQEBAQECAgICAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQEBAQAAAQEBAQICAwICAQEBAQEBAQEAAQEBAQEBAQEBAQEBAQEBAQICAgEBAQEBAQEAAAEBAQEBAQICAwMCAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEBAQAAAAAAAAEBAAEBAQEBAgICAgEBAQEBAQEBAQABAQEBAQEBAQAAAAEBAQEBAQEBAQEBAAAAAAEAAQEBAQEBAQICAgIBAQABAQEBAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgEBAQEBAQEBAQEAAAABAQEBAAAAAAAAAAABAQEBAQEBAAAAAAAAAAABAQEBAQEBAgICAQEBAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAQAAAQEAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEAAAAAAAAAAQEAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQEBAAAAAAEBAQEBAQEBAQEBAQEBAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgEBAQAAAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQECAgICAgIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgICAgMDAgIBAQEBAQEBAQECAgICAQEBAQIBAQEBAQAAAAEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAgIDBAMDAgEBAQEBAQEBAQICAgIBAQECAwICAQEBAAABAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAAAAAAAAAAAAAAAAAAAAAQECAgMEBAQDAgEBAQEBAQEBAgMDAgIBAQIDAgICAQEAAAEBAQEBAQEBAQEAAAABAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQAAAAAAAAAAAAAAAAABAQEDBAUFBQQDAgEBAQEBAQECAwMDAgICAgQDAwIBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQAAAAAAAAAAAAAAAAABAQMFBgYFBQQDAwEBAQEBAQIDAwMCAgMDBAMDAgIBAQEBAgICAgICAgIBAQEBAQEAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEAAAAAAAAAAAAAAAAAAAEBAwYHBwcGBQUEAgEBAQEBAgMDAwMCAwQEAwQDAgEBAQICAgICAgICAgIBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAEDBggJCAcGBQUDAQEBAQECAgMDAwMEBAQEBAMCAQEBAgICAgICAgICAgIBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAQIFCAkJCAgHBQQCAgEBAQIDAwMDAwUFBAQFBAMCAQIDAwICAgICAgICAgEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQECAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgQICQkJCQkGBAQDAgEBAgMDAwMEBgUFBQUEAwICAgQDAwMCAgICAgICAgEBAQAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAgICAgIBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECBAcJCgoKCgkGBQQDAQECAwMEAwQGBgcIBgUEAwIDBQQDAwMDAgICAgICAQEBAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAgICAgIBAQEBAQABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIEBwoLCwsLCwkGBgQCAQIDBAQDBAYGBwoHBQQEAwQGBQQDAwMDAgICAgIBAQEAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIDAgMDAgIBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgUICgsMDA0NDAkHBAIBAgMDBAMFBgcICgkEBAQEBQcGBQQDAwMDAgICAgEBAQAAAAAAAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQECAgMDAwQDAgEBAQEBAQEBAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECBgkLDQ0NDQ4OCwgFAgECAwMDAwQGBgcJCwUEBAUGCAgGBQQEAwMCAgICAQEBAAAAAAAAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECAwQEBQQCAQEBAQEBAQEBAQEAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIHCg0ODg4ODxANCQUDAgMDAgICAwUFBgkLBwQEBAYICQcGBQUEAwMCAgIBAQEAAAAAAAABAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQMEBQUFBQMBAQEBAQEBAQEBAQEAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwgMDg8PDw8QEQ4KBgQCAwICAQECAwQFCAsKBQQFBgkJCAcHBgUEAwMCAgEBAQEAAAAAAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAwQFBgcHBAECAgICAQEBAgEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAEDCQ0PEBAQEBETEAoGBAMEAwIBAQECAgQHCgoHBQUGCgoJCAcHBgUDAwICAQEBAQEAAAABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQECBAYHCAgGAgICAgICAQECAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAABAQAAAAAAAQQKDRARERERExQQCwYEAwQDAgEBAQICAwcKCggFBQgLCwoJCAcHBQQDAwIBAQEBAQAAAAEBAQEAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQIEBggICQcDAgICAgICAQICAQEBAQEBAgIBAQEBAQEBAQEBAAAAAQEAAAAAAAECAwoNDxESERMVFA8LBwQDAwMBAQABAQICBgoKCAcHCQwMCwoJCAcGBAMDAgIBAQEBAQABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAgQGCAkKCQUDAgMDAwMCAgIDAgICAgECAgEBAQEBAQABAQEBAQEBAAAAAAAAAQMDCgwOEBISFRcUDgoHBQQDAgAAAAEBAQIECQoJCAkLDQwLCwkIBwYEAwMCAgICAgEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQICAwYJCgsLCAUDAwMDAwMDAgIDAgICAgMCAQEBAQEBAAAAAAABAQAAAAAAAAABAwUKDA4QExQYFhINCAYFBAQBAAAAAAAAAQMHCQkJCgsNDQwLCgkIBgUEAwMCAgICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgIEBwkLDAwKBwUEAwMDAwQDAwMDAwMEBAQDAwMCAgIBAAAAAAAAAAAAAAAAAQEEBwkMDRAUFxkWEgsHBQQFBQEAAAAAAAAAAQUICAgKCwwNDAsKCQgHBQQDAwICAgICAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgIBAQICAgQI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AQEBAQICAgEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQIDAwIDAwQGBwYGBgYGBgcJCg8QEA8QEREMBwcHBwoPCwgFBAQEAgEAAAAAAQIDBAMCAwQFBgYGBgYGBQQDAwMCAQEBAQEBAQEBAQEBAgIBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEAAQEBAgMCAgMDBAcGBQUFBQUHCAkKDA0LCgsNDgkGBgYHCQ0JBwQEBAQCAQAAAAAAAQIDAwICAwQEBAQEBQUFBAMDAgEBAQEBAQEBAQEBAQICAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAAABAQECAgICAwQGCAgGBQQEBgcHCAgICAcHCAoLBwUFBgYJCwgGBAMDAwIBAAAAAAABAgMDAgICAgICAgMDBAQEAwICAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAgIEBQYGBwYEBAUGBQUFBQUFBQUGBwgGBQUFBggJBgUDAwICAgEAAAAAAAABAgMCAgEBAQEBAgIDAwMCAgICAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAwQEBAQFBQQEBAQDBAQEBQUFBQUFBgUEBAQFBwcGBAICAgIBAQAAAAAAAAEBAwIBAQEBAQEBAQICAgICAgIBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAQEBAQIDAwMDAwMEBAQEAwMDBAQEBAQEBAQFBAMDAwQFBgUDAgICAgEBAAAAAAAAAAECAgEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQECAgMDAgICAgMDAwMCAgMDAwMDAwMDAwMDAwMDAwQEBAMCAQEBAQEBAAAAAAAAAQECAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAgICAgICAQEBAgMDAgICAgIDAwMDAwMDAgICAgICAwMDAwIBAQEBAQEBAQAAAAAAAQEBAQEBAQEBAQEBAQABAQEBAQEAAQEBAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQEBAQECAgICAQEBAgICAgICAgICAgICAgICAgICAgEBAQEBAQEBAQAAAAABAQEBAQAAAAAAAAAAAAABAQEBAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQEBAQEBAQEBAQICAgIBAQEBAgIBAQEBAQEBAQIBAQEBAgICAQEBAQEBAQEAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEBAQEBAQAAAAABAQEBAQEBAQEBAQEBAQEBAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA',
]);

/** Original aurora mist: causal births, fixed drawing budgets, private sprites.
 * No DOM, audio, scheduling or drawing-time resource construction.
 */
const MIST_CAPACITY=504;
const MIST_TAIL_SECONDS=2.3;
const MIST_BUDGETS=Object.freeze({soft:240,radiant:378,bloom:504});
const SPLITS=Object.freeze({soft:Object.freeze([60,180]),radiant:Object.freeze([90,288]),bloom:Object.freeze([120,384])});
const HANDS=Object.freeze(['left','right','unknown','both']);
const DEFAULTS=Object.freeze({left:'#79cbb1',right:'#b5a2df',unknown:'#baa0e1'});
const EARLY=Object.freeze([Object.freeze([.055,.15]),Object.freeze([.03,.11]),Object.freeze([]),Object.freeze([.035,.085,.14,.22])]);
const RATES=Object.freeze([30,22,12,34]),LIVES=Object.freeze([1.95,.86,2.25,1.7]);
const WIDTH=MIST_DENSITY_WIDTH,HEIGHT=MIST_DENSITY_HEIGHT,VARIANTS=6,SLOTS=128,KEYS=8;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
function colour(value){if(typeof value!=='string'||!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value))throw TypeError('Mist colours must be #rgb or #rrggbb');return value.length===4?'#'+value.slice(1).split('').map(c=>c+c).join('').toLowerCase():value.toLowerCase();}
function mix(a,b,t=.5){a=parseInt(a.slice(1),16);b=parseInt(b.slice(1),16);let out=0;for(let s=0;s<=16;s+=8)out|=Math.round(((a>>>s)&255)*(1-t)+((b>>>s)&255)*t)<<s;return '#'+out.toString(16).padStart(6,'0');}
const hand=value=>value===0||value===1||value===3?value:2;
function valid(r,time){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(Number.isFinite(r.paintEnd)||r.paintEnd===Infinity)&&r.paintEnd>=r.paintStart&&time>=r.paintStart&&time-r.paintEnd<=MIST_TAIL_SECONDS;}
function newer(a,b,time){const heldA=time<a.paintEnd,heldB=time<b.paintEnd;return heldA!==heldB?heldA:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}

function createMistPainter({createCanvas}={}){
  if(typeof createCanvas!=='function')throw TypeError('An offscreen canvas factory is required');
  let colors={...DEFAULTS,both:mix(DEFAULTS.left,DEFAULTS.right)},tone='dark',intensity='radiant',ready=false,sprites,halo,resourceBuilds=0,spriteCanvases=0;
  const densities=[],lightParticleColors=new Array(4),point=new Float64Array(2),bounds=new Float64Array(4),order=new Uint16Array(SLOTS),primary=new Int16Array(88),selected=new Uint8Array(88),pitches=new Uint8Array(KEYS);
  const quotas=new Uint16Array(88*4),used=new Uint16Array(88*4),generations=new Uint32Array(SLOTS),lastSample=new Float64Array(SLOTS),lastContactHand=new Uint8Array(88),lastContactSerial=new Uint32Array(88);
  const mx=new Float32Array(120),my=new Float32Array(120),mw=new Float32Array(120),mh=new Float32Array(120),mr=new Float32Array(120),ma=new Float32Array(120),ml=new Float32Array(120),mc=new Uint8Array(120),mk=new Uint8Array(120),mv=new Uint8Array(120),mf=new Uint8Array(120);
  const px=new Float32Array(384),py=new Float32Array(384),ps=new Float32Array(384),pa=new Float32Array(384),pl=new Float32Array(384),pc=new Uint8Array(384);
  const result={active:0,contacts:0,mist:0,newEmissions:0,omittedBirths:0,drawCalls:0,bounds};
  let mistCount=0,particleCount=0,pitchCount=0,newCandidates=0,clipWidth=0,clipHeight=0,clipLine=0;
  lastSample.fill(-Infinity);primary.fill(-1);
  function decodeDensity(){
    if(densities.length)return;
    for(let variant=0;variant<VARIANTS;variant++){
      const binary=atob(MIST_DENSITY_ALPHA[variant]),density=new Uint8Array(WIDTH*HEIGHT);
      if(binary.length!==density.length)throw Error('Mist density data has the wrong dimensions');
      for(let i=0;i<density.length;i++)density[i]=binary.charCodeAt(i);
      densities.push(density);
    }
  }
  function palette(base,light){return [mix(base,'#8994e4',.22),mix(base,light?'#405c6c':'#fcfcff',light?.3:.94),mix(base,'#6dd6e2',.75)];}
  function warm(next){
    decodeDensity();const cache=new Map(),sets=new Array(2);let canvases=0;
    for(let t=0;t<2;t++){
      sets[t]=new Array(4);
      for(let h=0;h<4;h++){
        const tint=palette(next[HANDS[h]],t===1);sets[t][h]=new Array(3);
        for(let layer=0;layer<3;layer++){
          const c=tint[layer];let images=cache.get(c);
          if(!images){
            images=new Array(VARIANTS);const rgb=parseInt(c.slice(1),16);
            for(let v=0;v<VARIANTS;v++){
              const canvas=createCanvas(WIDTH,HEIGHT),ctx=canvas?.getContext?.('2d');if(!ctx)throw Error('Mist sprite Canvas 2D is unavailable');
              const image=ctx.createImageData(WIDTH,HEIGHT),density=densities[v];
              for(let p=0;p<density.length;p++){const i=p*4;image.data[i]=rgb>>>16;image.data[i+1]=(rgb>>>8)&255;image.data[i+2]=rgb&255;image.data[i+3]=density[p];}
              ctx.putImageData(image,0,0);images[v]=canvas;canvases++;
            }
            cache.set(c,images);
          }
          sets[t][h][layer]=images;
        }
      }
    }
    const glow=createCanvas(64,64),ctx=glow?.getContext?.('2d');if(!ctx)throw Error('Mist halo Canvas 2D is unavailable');
    const gradient=ctx.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'#ffffff');gradient.addColorStop(.12,'#ffffffdc');gradient.addColorStop(.30,'#ffffff4d');gradient.addColorStop(.64,'#ffffff08');gradient.addColorStop(1,'#ffffff00');ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);
    sprites=sets;halo=glow;spriteCanvases=canvases+1;resourceBuilds++;
  }
  function configure(patch={}){
    const nextTone=patch.tone??tone,nextIntensity=patch.intensity??intensity,next={...colors};
    if(nextTone!=='dark'&&nextTone!=='light')throw TypeError('Unknown mist tone');
    if(!Object.hasOwn(MIST_BUDGETS,nextIntensity))throw TypeError('Unknown mist intensity');
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Mist colours must be an object');for(let h=0;h<3;h++)if(Object.hasOwn(patch.colors,HANDS[h]))next[HANDS[h]]=colour(patch.colors[HANDS[h]]);}
    next.both=mix(next.left,next.right);const rebuild=!ready||HANDS.some(h=>next[h]!==colors[h]),changed=rebuild||tone!==nextTone||intensity!==nextIntensity;
    if(rebuild){warm(next);for(let h=0;h<4;h++)lightParticleColors[h]=mix(next[HANDS[h]],'#28434d',.24);}colors=next;tone=nextTone;intensity=nextIntensity;ready=true;return changed;
  }
  function reset(){generations.fill(0);lastSample.fill(-Infinity);used.fill(0);pitchCount=0;lastContactSerial.fill(0);}
  function flow(age,birth,pitch,width,layer){
    const u=age/1.95,p=pitch*.117,spread=Math.pow(Math.max(0,u),.9),unit=Math.pow(width/32,.35),common=Math.sin(birth*.76+age*2.9+p)*13+Math.sin(birth*1.13+age*4.0+p*.7)*5;
    point[0]=Math.sin(birth*3.2+p+(layer===2?.8:0))*width*(layer===1?.24:layer===2?1.16:.94)*smooth(age/.55)+common*spread*unit*.55+(layer===2?8:0)*u;
    point[1]=-age*(layer===2?78:layer===1?92:91)-age*age*10;
  }
  function offer(r,slot,channel,index,born,early,time){
    if(born>=r.paintEnd||born>time)return;
    const age=time-born,seed=(r.pitch*73856093)^(index*19349663)^(channel*83492791)^Math.floor(r.paintStart*1000)^(early?0x6a09e667:0),random=hash(seed+31),buildup=early?0:smooth((born-r.paintStart-.32)/.45);
    const life=channel===0?.72+buildup*1.23:channel===1?.50+buildup*.36:channel===2?2.25:.65+random*.25+buildup*(.45+random*.35);
    if(age<0||age>=life)return;
    const isNew=born>lastSample[slot]+1e-9;if(isNew)newCandidates++;
    const pitch=r.pitch-21,at=pitch*4+channel,quota=quotas[at];if(!selected[pitch]||used[at]>=quota)return;
    const stride=early?1:Math.max(1,Math.ceil(RATES[channel]*LIVES[channel]/Math.max(1,quota)));
    if(!early&&index%stride!==(r.pitch+channel)%stride)return;
    const h=hand(r.hand),u=age/life,energy=1/(1+Math.max(0,pitchCount-1)*.10),light=tone==='light';flow(age,born,r.pitch,r.width,Math.min(channel,2));
    const compactScale=.43+.57*buildup;if(channel!==2){point[0]*=compactScale;point[1]*=compactScale;}
    if(channel===3){
      const size=.42+hash(seed+313)*.45,alpha=smooth(age/.04)*Math.pow(1-u,1.2)*(.26+random*.43)*energy;
      px[particleCount]=r.x+point[0]+(hash(seed+217)-.5)*(8+age*12);py[particleCount]=r.y+point[1]-2;ps[particleCount]=size;pa[particleCount]=alpha;pl[particleCount]=r.y;pc[particleCount]=h;particleCount++;
    }else{
      const compactW=channel===0?12+age*8:8+age*6,longW=channel===0?22+age*34:channel===1?13+age*10:30+age*27,compactH=18+age*14,longH=channel===0?31+age*34:channel===1?29+age*18:35+age*29;
      const breakup=smooth((age-.90)/.48),island=smooth((Math.sin(born*7.3+r.pitch*.117)*.5+.5-.22)/.62),gaps=1-breakup+breakup*(.14+.86*island),farBuild=channel===2?smooth((born-r.paintStart-.32)/.55):1;
      mx[mistCount]=r.x+point[0]+(random-.5)*r.width*(.08+.32*u);my[mistCount]=r.y-2+point[1];mw[mistCount]=(channel===2?longW:compactW+(longW-compactW)*buildup)*Math.pow(r.width/32,.35);mh[mistCount]=channel===2?longH:compactH+(longH-compactH)*buildup;
      mr[mistCount]=Math.sin(born*.85+age*1.7+r.pitch*.1)*.28+(hash(seed+173)-.5)*.24;ma[mistCount]=smooth(age/(channel===1?.035:.065))*Math.pow(1-u,channel===1?.65:1.05)*energy*(channel===0?.86:channel===1?1.05:.22)*(light?.85:1)*(.75+random*.40)*gaps*farBuild;
      ml[mistCount]=r.y;mc[mistCount]=h;mk[mistCount]=channel;mv[mistCount]=index%VARIANTS;mf[mistCount]=index%3===0?1:0;mistCount++;
    }
    used[at]++;if(isNew)result.newEmissions++;
  }
  function sample(r,slot,time){
    for(let channel=0;channel<4;channel++){
      if(r.attack)for(let i=EARLY[channel].length-1;i>=0;i--)offer(r,slot,channel,i,r.paintStart+EARLY[channel][i],true,time);
      const start=r.paintStart+(channel===2?.48:.32),last=Math.floor((Math.min(time,r.paintEnd-1e-9)-start)*RATES[channel]),first=Math.max(0,Math.ceil((time-MIST_TAIL_SECONDS-start)*RATES[channel]));
      for(let i=last;i>=first;i--)offer(r,slot,channel,i,start+i/RATES[channel],false,time);
    }
  }
  function include(x,y,hw,hh,line){const left=Math.max(0,x-hw),top=Math.max(0,y-hh),right=Math.min(clipWidth,x+hw),bottom=Math.min(clipHeight,line,y+hh);if(right<=left||bottom<=top)return;bounds[0]=Math.min(bounds[0],left);bounds[1]=Math.min(bounds[1],top);bounds[2]=Math.max(bounds[2],right);bounds[3]=Math.max(bounds[3],bottom);}
  function image(ctx,source,x,y,w,h,alpha,line){if(alpha<=.001)return;ctx.globalAlpha=clamp(alpha);ctx.drawImage(source,x-w/2,y-h/2,w,h);include(x,y,w/2,h/2,line);result.drawCalls++;}
  function localClip(ctx,line){if(line<clipLine){ctx.beginPath();ctx.rect(0,0,clipWidth,Math.max(0,Math.min(clipHeight,line)));ctx.clip();}}
  function paint(ctx,time,records,indices,count,viewport){
    if(!ready)throw Error('Configure mist resources before painting');
    result.active=0;result.contacts=0;result.mist=0;result.newEmissions=0;result.omittedBirths=0;result.drawCalls=0;bounds.fill(0);mistCount=0;particleCount=0;pitchCount=0;newCandidates=0;used.fill(0);quotas.fill(0);primary.fill(-1);selected.fill(0);lastContactSerial.fill(0);
    if(!Number.isFinite(time)||!Number.isFinite(viewport?.width)||!Number.isFinite(viewport?.height)||viewport.width<=0||viewport.height<=0)return result;
    clipWidth=viewport.width;clipHeight=viewport.height;clipLine=0;let ordered=0;
    for(let i=0;i<Math.min(SLOTS,Math.max(0,count));i++){
      const slot=indices[i],r=records[slot];if(!Number.isInteger(slot)||slot<0||slot>=SLOTS||!valid(r,time))continue;
      if(generations[slot]!==r.serial){generations[slot]=r.serial;lastSample[slot]=-Infinity;}
      const pitch=r.pitch-21,old=primary[pitch];if(old<0||newer(r,records[old],time))primary[pitch]=slot;
      let at=ordered;while(at>0&&newer(r,records[order[at-1]],time)){order[at]=order[at-1];at--;}order[at]=slot;ordered++;
    }
    // Record priority is held-before-tail, then newest onset. Fair quotas are
    // assigned by pitch, so duplicate tails never earn another key's share.
    for(let i=0;i<ordered&&pitchCount<KEYS;i++){const r=records[order[i]],pitch=r.pitch-21;if(!selected[pitch]){selected[pitch]=1;pitches[pitchCount++]=pitch;}}
    const split=SPLITS[intensity];
    for(let i=0;i<pitchCount;i++){
      const pitch=pitches[i],q=Math.floor(split[0]/pitchCount)+(i<split[0]%pitchCount?1:0),main=Math.floor(q*.55),near=Math.floor(q*.27);
      quotas[pitch*4]=main;quotas[pitch*4+1]=near;quotas[pitch*4+2]=q-main-near;quotas[pitch*4+3]=Math.floor(split[1]/pitchCount)+(i<split[1]%pitchCount?1:0);
    }
    for(let i=0;i<ordered;i++){const slot=order[i],r=records[slot];sample(r,slot,time);lastSample[slot]=Math.max(lastSample[slot],time);if(selected[r.pitch-21])clipLine=Math.max(clipLine,r.y);}
    result.active=mistCount+particleCount;result.mist=mistCount;result.omittedBirths=Math.max(0,newCandidates-result.newEmissions);
    bounds[0]=Infinity;bounds[1]=Infinity;bounds[2]=-Infinity;bounds[3]=-Infinity;
    const sets=sprites[tone==='light'?1:0];ctx.save();ctx.beginPath();ctx.rect(0,0,clipWidth,Math.max(0,Math.min(clipHeight,clipLine)));ctx.clip();ctx.globalCompositeOperation=tone==='light'?'source-over':'screen';
    for(let layer=2;layer>=0;layer--)for(let i=0;i<mistCount;i++){
      if(mk[i]!==layer||ma[i]<=.001)continue;ctx.save();localClip(ctx,ml[i]);ctx.translate(mx[i],my[i]);ctx.rotate(mr[i]);if(mf[i])ctx.scale(-1,1);ctx.globalAlpha=clamp(ma[i]);ctx.drawImage(sets[mc[i]][layer][mv[i]],-mw[i]/2,-mh[i]/2,mw[i],mh[i]);ctx.restore();
      const cs=Math.abs(Math.cos(mr[i])),sn=Math.abs(Math.sin(mr[i]));include(mx[i],my[i],(cs*mw[i]+sn*mh[i])/2,(sn*mw[i]+cs*mh[i])/2,ml[i]);result.drawCalls++;
    }
    for(let i=0;i<particleCount;i++){
      ctx.save();localClip(ctx,pl[i]);image(ctx,halo,px[i],py[i],3,3,pa[i]*.16,pl[i]);ctx.globalAlpha=clamp(pa[i]);ctx.fillStyle=tone==='light'?lightParticleColors[pc[i]]:'#f6f5ff';ctx.fillRect(px[i]-ps[i]/2,py[i]-ps[i]/2,ps[i],ps[i]);include(px[i],py[i],ps[i]/2,ps[i]/2,pl[i]);result.drawCalls++;ctx.restore();
    }
    ctx.globalCompositeOperation='source-over';
    for(let i=0;i<pitchCount;i++){
      const pitch=pitches[i],r=records[primary[pitch]],elapsed=time-r.paintStart,release=Math.max(0,time-r.paintEnd),attack=smooth(elapsed/.03),core=attack*Math.exp(-release/.064)*.93,haze=attack*Math.exp(-release/.24)*.93,h=hand(r.hand),x=r.x,y=r.y-1;
      lastContactHand[pitch]=h;lastContactSerial[pitch]=r.serial;if(haze<.006)continue;
      ctx.save();localClip(ctx,r.y);image(ctx,sets[h][0][2],x,y-12,r.width*2.1,60,haze*(tone==='light'?.85:1.18),r.y);image(ctx,halo,x,y-3,r.width*1.70,28,haze*.74,r.y);image(ctx,halo,x,y-2.5,r.width*.80,13,core*.98,r.y);
      if(core>.008){ctx.globalAlpha=core;ctx.fillStyle='#fffdf8';const w=Math.max(3,r.width*.23);ctx.fillRect(x-r.width*.115,y-1.35,w,1.15);include(x-r.width*.115+w/2,y-.775,w/2,.575,r.y);result.drawCalls++;}
      ctx.restore();result.contacts++;
    }
    ctx.restore();if(!Number.isFinite(bounds[0]))bounds.fill(0);return result;
  }
  function getDiagnostics(){const perPitch=[];for(let i=0;i<pitchCount;i++){const pitch=pitches[i];perPitch.push({pitch:pitch+21,clouds:[used[pitch*4],used[pitch*4+1],used[pitch*4+2]],quotas:[quotas[pitch*4],quotas[pitch*4+1],quotas[pitch*4+2]],particles:used[pitch*4+3],particleQuota:quotas[pitch*4+3],contactSerial:lastContactSerial[pitch],contactHand:lastContactHand[pitch]});}return {ready,tone,intensity,budget:MIST_BUDGETS[intensity],mistBudget:SPLITS[intensity][0],particleBudget:SPLITS[intensity][1],capacity:MIST_CAPACITY,tailSeconds:MIST_TAIL_SECONDS,colors:{...colors},spriteCanvases,resourceBuilds,densityVariants:densities.length,perPitch};}
  return Object.freeze({configure,paint,reset,getDiagnostics});
}
const MIST_PROFILE=Object.freeze({effect:'aurora-mist',capacity:MIST_CAPACITY,budgets:MIST_BUDGETS,tailSeconds:MIST_TAIL_SECONDS,previewSeconds:.9,createPainter:createMistPainter});

return {MIST_PROFILE};})();
const {PLUME_PROFILE}=(()=>{/** Breathing plume: the frozen H v3 material with a direct-canvas painter bridge.
 * One narrow quad per selected pitch; no FBO, ray march, fluid iteration,
 * audio, DOM geometry reads, or owned animation loop. CPU pools are private.
 * Official API references actually read for this implementation:
 * https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext
 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/texImage2D
 * https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/blendFunc
 * https://registry.khronos.org/webgl/specs/latest/2.0/
 * https://wikis.khronos.org/webgl/HandlingContextLost
 */
const PLUME_LIMITS=Object.freeze({keys:8,records:128,sourcesPerKey:4,noiseSize:64,height:188,tailSeconds:2.3,maxDpr:2});
const HANDS=Object.freeze(['left','right','unknown','both']),DEFAULTS=Object.freeze({left:'#79cbb1',right:'#b5a2df',unknown:'#baa0e1'}),GAINS=Object.freeze({soft:.74,radiant:1,bloom:1.18});
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
function colour(c){if(typeof c!=='string'||!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(c))throw TypeError('Plume colours must be #rgb or #rrggbb');return c.length===4?'#'+c.slice(1).split('').map(v=>v+v).join('').toLowerCase():c.toLowerCase();}
function mean(a,b){a=parseInt(a.slice(1),16);b=parseInt(b.slice(1),16);let out=0;for(let s=0;s<=16;s+=8)out|=Math.round((((a>>>s)&255)+((b>>>s)&255))*.5)<<s;return '#'+out.toString(16).padStart(6,'0');}
const hand=n=>n===0||n===1||n===3?n:2;
function valid(r,t){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(Number.isFinite(r.paintEnd)||r.paintEnd===Infinity)&&r.paintEnd>=r.paintStart&&t>=r.paintStart&&t-r.paintEnd<=PLUME_LIMITS.tailSeconds;}
function newer(a,b,t){return (t<a.paintEnd)!==(t<b.paintEnd)?t<a.paintEnd:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}

const PLUME_VERTEX_SHADER=`#version 300 es
precision highp float;
layout(location=0) in vec2 a_position;
uniform vec2 u_view;
uniform vec4 u_key;
out vec2 v_local;
void main(){
  vec2 css=vec2(u_key.x+(a_position.x-.5)*u_key.z,u_key.y-a_position.y*u_key.w);
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  v_local=vec2((a_position.x-.5)*u_key.z,a_position.y*u_key.w);
}`;

const PLUME_FRAGMENT_SHADER=`#version 300 es
precision highp float;
in vec2 v_local;
uniform sampler2D u_noise;
uniform vec4 u_sources[4];
uniform vec3 u_sourceColors[4];
uniform int u_sourceCount;
uniform float u_keyWidth;
uniform float u_seed;
uniform float u_time;
uniform float u_gain;
uniform float u_light;
out vec4 outColor;
float n(vec2 p){return texture(u_noise,(p+.5)/64.).r;}
void main(){
  float x=v_local.x,h=v_local.y;
  vec2 p=vec2(x*.084,h*.052-u_time*1.45)+vec2(u_seed,u_seed*.37);
  vec2 q=vec2(n(p*.63+vec2(u_time*.19,7.1)),n(p*.71+vec2(13.4,-u_time*.14)));
  vec2 warp=p+(q-.5)*2.25;
  float broad=n(warp*.78+vec2(4.7,8.2));
  float middle=n(warp*1.91+vec2(-3.2,11.7));
  float fine=n(warp*4.17+vec2(15.3,2.6));
  float lateral=(n(vec2(h*.031-u_time*.41,u_seed+17.2))-.5)*(4.+h*.125);
  float width=4.5+u_keyWidth*.34*smoothstep(0.,46.,h)+u_keyWidth*.26*q.y*smoothstep(12.,94.,h);
  float across=(x-lateral)/width;
  float envelope=exp(-across*across*1.38)*(1.-smoothstep(171.,188.,h));
  float breakup=smoothstep(.28,.73,broad*.61+middle*.39);
  float holes=smoothstep(.59,.86,middle*.62+fine*.38)*smoothstep(35.,110.,h);
  float density=envelope*breakup*(1.-holes*.91);
  float inner=envelope*pow(max(0.,middle*.67+fine*.33),2.2);
  // A height-dependent transport delay samples emission history. There is no
  // branch on known total note duration. Release removes the bottom first.
  float velocity=mix(122.,224.,q.x*.65+broad*.35);
  float travel=h/velocity;
  float emission=0.,core=0.,haze=0.,colorWeight=0.;
  vec3 colored=vec3(0.);
  for(int i=0;i<4;i++){
    if(i>=u_sourceCount)break;
    vec4 source=u_sources[i];
    float front=smoothstep(-.025,.075,source.x-travel);
    float off=1.-smoothstep(0.,.105,source.y-travel);
    float alive=front*off;
    emission=max(emission,alive);
    colored+=u_sourceColors[i]*alive;colorWeight+=alive;
    float attack=smoothstep(0.,.027,source.x);
    core=max(core,attack*exp(-max(0.,source.y)/.064));
    haze=max(haze,attack*exp(-max(0.,source.y)/.22));
  }
  vec3 handColor=colored/max(.0001,colorWeight);
  float heightFade=mix(1.,.35,smoothstep(55.,185.,h));
  float readingLane=mix(1.,.46+.54*smoothstep(u_keyWidth*.25,u_keyWidth*.64,abs(x)),smoothstep(20.,65.,h));
  float volume=density*emission*heightFade*readingLane;
  float whiteInner=inner*emission*exp(-h/68.);
  // H3: light only selected interior folds beside the score lane. These
  // moving iso-density bands share the existing noise samples; their height
  // windows break the main fold upward and disperse its minor branch early.
  float shoulder=smoothstep(u_keyWidth*.28,u_keyWidth*.58,abs(x))*(1.-smoothstep(u_keyWidth*.85,u_keyWidth*1.32,abs(x)));
  float iso=middle*.72+broad*.28;
  float mainRidge=1.-smoothstep(.024,.085,abs(iso-.55));
  float branchRidge=1.-smoothstep(.022,.075,abs(iso-.70));
  float mainHeight=smoothstep(10.,29.,h)*(1.-smoothstep(82.,126.,h));
  float branchHeight=smoothstep(12.,26.,h)*(1.-smoothstep(48.,84.,h));
  float orientation=x/max(1.,width)+(q.x-.5)*.28;
  float mainSide=mix(.28,1.,smoothstep(-.40,.50,orientation));
  float branchSide=1.-smoothstep(-.35,.55,orientation);
  float foldBreak=smoothstep(.24,.69,fine*.60+q.y*.40);
  float cleft=(1.-smoothstep(.018,.070,abs(iso-.43)))*mainHeight*shoulder;
  volume*=1.-cleft*.40;whiteInner*=1.-cleft*.25;
  float foldGlow=pow(envelope,.60)*emission*heightFade*readingLane*shoulder*foldBreak*(mainRidge*mainHeight*mainSide+branchRidge*branchHeight*branchSide*.48)*(1.-holes*.50);
  float hot=exp(-pow(x/max(2.,u_keyWidth*.36),2.)-pow(h/6.8,2.))*core;
  float near=exp(-pow(x/max(4.,u_keyWidth*.49),2.)-pow(h/12.,2.))*haze;
  float alpha=clamp((volume*.73+whiteInner*.21+foldGlow*.80+near*.24+hot*.95)*u_gain,0.,.92);
  vec3 mid=mix(handColor,vec3(.47,.83,.94),.16);
  vec3 lit=mix(mid,vec3(.98,.99,1.),clamp(whiteInner*.90+foldGlow*.95+hot,0.,1.));
  lit=mix(lit,mix(handColor,vec3(.12,.25,.34),.49),u_light*(1.-hot)*.68);
  alpha*=mix(1.,.84,u_light);
  outColor=vec4(lit*alpha,alpha);
}`;

function createPlumeRenderer({canvas,onUnavailable}={}){
  if(!canvas||typeof canvas.getContext!=='function')throw TypeError('A dedicated WebGL canvas is required');
  let gl,program,vertexShader,fragmentShader,vao,buffer,texture,uniforms,available=false,disposed=false,lost=false,initialized=false,lastNotice=0,reason='initializing',shaderLog='',configured=false,tone='dark',intensity='radiant',colors={...DEFAULTS,both:mean(DEFAULTS.left,DEFAULTS.right)},pixelRatio=1,drawWidth=0,drawHeight=0,resourceBuilds=0;
  const noise=new Uint8Array(64*64),vertices=new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),rgb=new Float32Array(12),order=new Uint16Array(128),primary=new Int16Array(88),selected=new Int8Array(88),pitches=new Uint8Array(8),sourceCounts=new Uint8Array(8),sourceSlots=new Uint16Array(32),sources=new Array(8),sourceColors=new Array(8),bounds=new Float64Array(4);
  for(let i=0;i<8;i++){sources[i]=new Float32Array(16);sourceColors[i]=new Float32Array(12);}for(let i=0;i<noise.length;i++)noise[i]=Math.floor(hash(i^0x2f6e2b1)*256);
  const result={available:false,active:0,contacts:0,plumes:0,sourceWindows:0,omittedRecords:0,drawCalls:0,quadCssPixels:0,bounds};let pitchCount=0;
  function clearCounts(){result.available=available;result.active=result.contacts=result.plumes=result.sourceWindows=result.omittedRecords=result.drawCalls=result.quadCssPixels=0;bounds.fill(0);pitchCount=0;}
  function releaseResources(){if(!gl)return;if(texture){gl.deleteTexture(texture);texture=null;}if(buffer){gl.deleteBuffer(buffer);buffer=null;}if(vao){gl.deleteVertexArray(vao);vao=null;}if(program){gl.deleteProgram(program);program=null;}if(vertexShader){gl.deleteShader(vertexShader);vertexShader=null;}if(fragmentShader){gl.deleteShader(fragmentShader);fragmentShader=null;}uniforms=null;}
  // Initial capability failure is observable through isAvailable/diagnostics,
  // never a callback into a host whose painter assignment is still in its TDZ.
  function notifyUnavailable(kind){if(!initialized||disposed||lastNotice===kind)return;lastNotice=kind;if(onUnavailable)onUnavailable(reason);}
  function lostHandler(event){if(disposed)return;event.preventDefault?.();lost=true;available=false;reason='WebGL context lost; renderer unavailable';clearCounts();notifyUnavailable(1);}
  function restoredHandler(){if(disposed)return;lost=false;available=false;reason='WebGL context restored; create a new renderer to rebuild resources';clearCounts();notifyUnavailable(2);}
  canvas.addEventListener?.('webglcontextlost',lostHandler,false);canvas.addEventListener?.('webglcontextrestored',restoredHandler,false);
  function compile(type,source){const shader=gl.createShader(type);if(!shader)throw Error('WebGL shader allocation unavailable');gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){shaderLog=gl.getShaderInfoLog(shader)||'Shader compilation failed';gl.deleteShader(shader);throw Error(gl.isContextLost()?'WebGL context lost during shader compilation':shaderLog);}return shader;}
  try{
    gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});
    if(!gl)throw Error('WebGL2 is unavailable or canvas already owns another context');if(gl.isContextLost())throw Error('WebGL context is already lost');const attrs=gl.getContextAttributes();if(!attrs?.alpha||!attrs?.premultipliedAlpha)throw Error('Required transparent premultiplied WebGL buffer is unavailable');
    vertexShader=compile(gl.VERTEX_SHADER,PLUME_VERTEX_SHADER);fragmentShader=compile(gl.FRAGMENT_SHADER,PLUME_FRAGMENT_SHADER);program=gl.createProgram();if(!program)throw Error('WebGL program allocation unavailable');gl.attachShader(program,vertexShader);gl.attachShader(program,fragmentShader);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)){shaderLog=gl.getProgramInfoLog(program)||'Program link failed';throw Error(shaderLog);}
    vao=gl.createVertexArray();buffer=gl.createBuffer();texture=gl.createTexture();if(!vao||!buffer||!texture)throw Error('WebGL geometry or texture allocation unavailable');gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,64,64,0,gl.RED,gl.UNSIGNED_BYTE,noise);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
    uniforms={view:gl.getUniformLocation(program,'u_view'),key:gl.getUniformLocation(program,'u_key'),noise:gl.getUniformLocation(program,'u_noise'),sources:gl.getUniformLocation(program,'u_sources[0]'),colors:gl.getUniformLocation(program,'u_sourceColors[0]'),count:gl.getUniformLocation(program,'u_sourceCount'),keyWidth:gl.getUniformLocation(program,'u_keyWidth'),seed:gl.getUniformLocation(program,'u_seed'),time:gl.getUniformLocation(program,'u_time'),gain:gl.getUniformLocation(program,'u_gain'),light:gl.getUniformLocation(program,'u_light')};
    if(Object.values(uniforms).some(v=>v===null))throw Error('A required WebGL uniform is unavailable');if(gl.isContextLost())throw Error('WebGL context lost during initialization');gl.useProgram(program);gl.uniform1i(uniforms.noise,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);gl.bindVertexArray(null);resourceBuilds=1;available=true;reason='ready';
  }catch(error){available=false;reason=String(error?.message??error);if(gl?.isContextLost?.())lost=true;try{releaseResources();}catch{} }
  function configure(patch={}){
    const nextTone=patch.tone??tone,nextIntensity=patch.intensity??intensity,next={...colors};if(nextTone!=='dark'&&nextTone!=='light')throw TypeError('Unknown plume tone');if(!Object.hasOwn(GAINS,nextIntensity))throw TypeError('Unknown plume intensity');if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Plume colours must be an object');for(let h=0;h<3;h++)if(Object.hasOwn(patch.colors,HANDS[h]))next[HANDS[h]]=colour(patch.colors[HANDS[h]]);}next.both=mean(next.left,next.right);const changed=!configured||tone!==nextTone||intensity!==nextIntensity||HANDS.some(h=>next[h]!==colors[h]);colors=next;tone=nextTone;intensity=nextIntensity;for(let h=0;h<4;h++){const n=parseInt(colors[HANDS[h]].slice(1),16);rgb[h*3]=(n>>>16)/255;rgb[h*3+1]=((n>>>8)&255)/255;rgb[h*3+2]=(n&255)/255;}configured=true;return changed;
  }
  function reset(){clearCounts();if(available&&!disposed&&!gl.isContextLost()){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);}}
  function paint(time,records,indices,count,viewport){
    clearCounts();if(!available||disposed)return result;if(gl.isContextLost()){lost=true;available=false;reason='WebGL context lost before paint';result.available=false;notifyUnavailable(1);return result;}if(!configured)throw Error('Configure plume colors before painting');
    if(!Number.isFinite(time)||!Number.isFinite(viewport?.width)||!Number.isFinite(viewport?.height)||viewport.width<=0||viewport.height<=0){gl.clear(gl.COLOR_BUFFER_BIT);return result;}
    pixelRatio=Math.min(PLUME_LIMITS.maxDpr,Math.max(.5,Number.isFinite(viewport.dpr)&&viewport.dpr>0?viewport.dpr:1));const w=Math.max(1,Math.round(viewport.width*pixelRatio)),h=Math.max(1,Math.round(viewport.height*pixelRatio));if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;drawWidth=w;drawHeight=h;gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    primary.fill(-1);selected.fill(-1);sourceCounts.fill(0);let ordered=0;
    for(let i=0;i<Math.min(128,Math.max(0,count));i++){const slot=indices[i],r=records[slot];if(!Number.isInteger(slot)||slot<0||slot>=128||!valid(r,time))continue;const p=r.pitch-21,old=primary[p];if(old<0||newer(r,records[old],time))primary[p]=slot;let at=ordered;while(at>0&&newer(r,records[order[at-1]],time)){order[at]=order[at-1];at--;}order[at]=slot;ordered++;}
    for(let i=0;i<ordered&&pitchCount<8;i++){const p=records[order[i]].pitch-21;if(selected[p]<0){selected[p]=pitchCount;pitches[pitchCount++]=p;}}
    for(let i=0;i<ordered;i++){const slot=order[i],r=records[slot],key=selected[r.pitch-21];if(key<0||sourceCounts[key]>=4){result.omittedRecords++;continue;}sourceSlots[key*4+sourceCounts[key]++]=slot;}
    gl.useProgram(program);gl.bindVertexArray(vao);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform2f(uniforms.view,viewport.width,viewport.height);gl.uniform1f(uniforms.time,time);gl.uniform1f(uniforms.gain,GAINS[intensity]);gl.uniform1f(uniforms.light,tone==='light'?1:0);bounds[0]=Infinity;bounds[1]=Infinity;bounds[2]=-Infinity;bounds[3]=-Infinity;
    for(let key=0;key<pitchCount;key++){
      const p=pitches[key],r=records[primary[p]],n=sourceCounts[key],s=sources[key],c=sourceColors[key],quadWidth=r.width*2.85,quadHeight=PLUME_LIMITS.height;let core=0;
      s.fill(0);c.fill(0);for(let i=0;i<n;i++){const e=records[sourceSlots[key*4+i]],age=time-e.paintStart,release=e.paintEnd===Infinity?-10000:Math.max(-10000,time-e.paintEnd),role=hand(e.hand),at=i*4,ct=i*3;s[at]=age;s[at+1]=release;s[at+2]=1;c[ct]=rgb[role*3];c[ct+1]=rgb[role*3+1];c[ct+2]=rgb[role*3+2];core=Math.max(core,smooth(age/.027)*Math.exp(-Math.max(0,release)/.064));}
      gl.uniform4f(uniforms.key,r.x,r.y,quadWidth,quadHeight);gl.uniform1f(uniforms.keyWidth,r.width);gl.uniform1f(uniforms.seed,hash(r.pitch*73856093)*61);gl.uniform1i(uniforms.count,n);gl.uniform4fv(uniforms.sources,s);gl.uniform3fv(uniforms.colors,c);gl.drawArrays(gl.TRIANGLES,0,6);result.drawCalls++;result.sourceWindows+=n;if(core>.006)result.contacts++;
      const x0=Math.max(0,r.x-quadWidth/2),y0=Math.max(0,r.y-quadHeight),x1=Math.min(viewport.width,r.x+quadWidth/2),y1=Math.min(viewport.height,r.y);if(x1>x0&&y1>y0){bounds[0]=Math.min(bounds[0],x0);bounds[1]=Math.min(bounds[1],y0);bounds[2]=Math.max(bounds[2],x1);bounds[3]=Math.max(bounds[3],y1);result.quadCssPixels+=(x1-x0)*(y1-y0);}
    }
    gl.bindVertexArray(null);result.active=result.plumes=pitchCount;if(!Number.isFinite(bounds[0]))bounds.fill(0);return result;
  }
  function dispose(){if(disposed)return;disposed=true;available=false;reason='disposed';canvas.removeEventListener?.('webglcontextlost',lostHandler,false);canvas.removeEventListener?.('webglcontextrestored',restoredHandler,false);try{releaseResources();}finally{clearCounts();}}
  function getDiagnostics(){return {available,reason,shaderLog,disposed,contextLost:lost,configured,tone,intensity,colors:{...colors},resourceBuilds,resources:{program:program?1:0,shaders:(vertexShader?1:0)+(fragmentShader?1:0),vertexArrays:vao?1:0,buffers:buffer?1:0,textures:texture?1:0,framebuffers:0},noiseBytes:noise.byteLength,vertexBytes:vertices.byteLength,uniformPoolBytes:8*(16+12)*4,limits:PLUME_LIMITS,pixelRatio,drawingBuffer:[drawWidth,drawHeight],drawingBufferRgbaBytesEstimate:drawWidth*drawHeight*4,filteredTextureSamplesPerFragment:6,currentQuadCssPixels:result.quadCssPixels,material:'local 2D domain-warp plume; four causal source windows per key, no ray march or fluid solver',compilationEvidence:'status queried on this context; native validation belongs to host',noAutomaticRestore:true};}
  initialized=true;
  return Object.freeze({configure,paint,reset,dispose,getDiagnostics,isAvailable:()=>available});
}

const PLUME_BUDGETS=Object.freeze({soft:8,radiant:8,bloom:8});

/** Direct-canvas bridge. _ctx belongs to the host's 2D layer and is ignored.
 * Fields are counted as fields; they do not invent particle birth/drop metrics.
 */
function createPlumePainter({canvas,onUnavailable}={}){
  if(onUnavailable!==undefined&&typeof onUnavailable!=='function')throw TypeError('onUnavailable must be a function');
  const bounds=new Float64Array(4),result={active:0,contacts:0,mist:0,newEmissions:0,omittedBirths:0,drawCalls:0,bounds,plumes:0,sourceWindows:0,omittedRecords:0,quadCssPixels:0,available:false};let disposed=false;
  function clearResult(available=false){result.active=result.contacts=result.mist=result.newEmissions=result.omittedBirths=result.drawCalls=result.plumes=result.sourceWindows=result.omittedRecords=result.quadCssPixels=0;bounds.fill(0);result.available=available;}
  function unavailable(reason){clearResult(false);if(!disposed&&onUnavailable)onUnavailable(reason);}
  const renderer=createPlumeRenderer({canvas,onUnavailable:unavailable});result.available=renderer.isAvailable();
  function configure(patch){return renderer.configure(patch);}
  function paint(_ctx,time,records,indices,count,viewport){
    const field=renderer.paint(time,records,indices,count,viewport);
    result.active=field.active;result.contacts=field.contacts;result.drawCalls=field.drawCalls;result.plumes=field.plumes;result.sourceWindows=field.sourceWindows;result.omittedRecords=field.omittedRecords;result.quadCssPixels=field.quadCssPixels;result.available=field.available;
    result.mist=result.newEmissions=result.omittedBirths=0;bounds[0]=field.bounds[0];bounds[1]=field.bounds[1];bounds[2]=field.bounds[2];bounds[3]=field.bounds[3];return result;
  }
  function reset(){renderer.reset();clearResult(renderer.isAvailable());}
  function dispose(){if(disposed)return;disposed=true;try{renderer.dispose();}finally{clearResult(false);}}
  function getDiagnostics(){return {...renderer.getDiagnostics(),effect:'breathing-plume',metricKind:'fields',capacity:8,budget:8,directCanvas:true};}
  return Object.freeze({configure,paint,reset,dispose,getDiagnostics,isAvailable:()=>renderer.isAvailable()});
}

const PLUME_PROFILE=Object.freeze({createPainter:createPlumePainter,effect:'breathing-plume',capacity:8,budgets:PLUME_BUDGETS,tailSeconds:2.3,previewSeconds:.9,directCanvas:true,metricKind:'fields'});

return {PLUME_PROFILE};})();
const {SPARK_CROWN_PROFILE}=(()=>{/** Q1 · 星冠流光. One larger particle-crown sample at actual app scale.
 * Two GPU batches: root-only contacts and layered analytic point sparks.
 * No textures, framebuffer passes, simulation, audio, geometry reads or RAF.
 */
const FLOW_DUST_LIMITS = Object.freeze({
  records: 128, keys: 8, sourcesPerKey: 4, particlesPerSource: 384,
  maxDpr: 2, maxKeyWidth: 96, tailSeconds: 2.8, previewSeconds: 1.45,
});
const FLOW_DUST_BUDGETS = Object.freeze({soft:256,radiant:320,bloom:384});
const DEFAULTS = Object.freeze({left:'#79cbb1', right:'#b5a2df', unknown:'#baa0e1'});
const PROFILES = Object.freeze({
  soft: Object.freeze({particles:FLOW_DUST_BUDGETS.soft, gain:.82, size:.96}),
  radiant: Object.freeze({particles:FLOW_DUST_BUDGETS.radiant, gain:1, size:1}),
  bloom: Object.freeze({particles:FLOW_DUST_BUDGETS.bloom, gain:1.15, size:1.08}),
});
const HAND_NAMES = Object.freeze(['left','right','unknown']);
const clamp = value => Math.max(0, Math.min(1, value));
function hash32(value) {
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d);
  value = Math.imul(value ^ (value >>> 15), 0x846ca68b);
  return (value ^ (value >>> 16)) >>> 0;
}
const random24 = value => (hash32(value) & 0xffffff) / 16777216;
function normalizedColor(value) {
  if (typeof value !== 'string' || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    throw TypeError('Flow dust colours must be #rgb or #rrggbb');
  }
  return (value.length === 4 ? '#' + value.slice(1).split('').map(c => c+c).join('') : value).toLowerCase();
}
const handRole = value => value === 0 || value === 1 || value === 3 ? value : 2;
function validRecord(record, time) {
  return record && Number.isInteger(record.pitch) && record.pitch >= 21 && record.pitch <= 108 &&
    Number.isFinite(record.x) && Number.isFinite(record.y) && Number.isFinite(record.width) && record.width > 0 &&
    Number.isFinite(record.paintStart) && (record.paintEnd === Infinity || Number.isFinite(record.paintEnd)) &&
    record.paintEnd >= record.paintStart && time >= record.paintStart && time-record.paintEnd < FLOW_DUST_LIMITS.tailSeconds;
}
function newer(a, b, time) {
  const aHeld = time < a.paintEnd, bHeld = time < b.paintEnd;
  if (aHeld !== bHeld) return aHeld;
  if (a.paintStart !== b.paintStart) return a.paintStart > b.paintStart;
  return (Number.isFinite(a.serial) ? a.serial : 0) > (Number.isFinite(b.serial) ? b.serial : 0);
}

const SOURCE_UNIFORMS = `
uniform vec2 u_view;
uniform vec4 u_geometry[32]; // CSS centre x, strike y, physical width, exact integer seed
uniform vec4 u_timing[32];   // age, last permitted birth age, velocity envelope, hand
uniform vec3 u_colors[3];
uniform float u_clock;
uniform float u_gain;
uniform float u_light;
vec3 handColor(int role, float side) {
  if (role == 3) return side < 0. ? u_colors[0] : u_colors[1];
  return u_colors[clamp(role, 0, 2)];
}
`;

const FLOW_DUST_POINT_VERTEX_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform int u_particlesPerSource;
uniform float u_dpr;
uniform float u_size;
uniform float u_maxPointSize;
out vec3 v_color;
out vec3 v_tint;
out vec2 v_axis;
out float v_line;
out float v_alpha;
uint hash32(uint n) {
  n = (n ^ (n >> 16u)) * 0x7feb352du;
  n = (n ^ (n >> 15u)) * 0x846ca68bu;
  return n ^ (n >> 16u);
}
float rnd(uint n) { return float(hash32(n) & 0xffffffu) / 16777216.; }
// Curl of two smooth, nonparallel scalar modes. This transports a cloud of
// independent points; there is no visible carrier line, S-stem or ribbon.
vec2 curlField(vec2 q, float clock) {
  float a=q.x+q.y*.70+clock*.34;
  float b=q.x*.64-q.y*1.07-clock*.28;
  float c=q.x*1.73-q.y*1.41+clock*.21;
  float d=q.x*.37+q.y*.43+clock*.47;
  float dx=cos(a)*sin(b)+sin(a)*cos(b)*.64;
  float dy=cos(a)*sin(b)*.70-sin(a)*cos(b)*1.07;
  dx += .46*(cos(c)*cos(d)*1.73-sin(c)*sin(d)*.37);
  dy += .46*(-cos(c)*cos(d)*1.41-sin(c)*sin(d)*.43);
  return vec2(dy,-dx);
}
void main() {
  int source=gl_VertexID/u_particlesPerSource;
  int particle=gl_VertexID-source*u_particlesPerSource;
  vec4 geo=u_geometry[source], timing=u_timing[source];
  uint seed=uint(geo.w)*747796405u+uint(particle)*2891336453u;
  int burstCount=u_particlesPerSource/4;
  bool burst=particle<burstCount;
  int layer=(particle-burstCount)%10;
  bool nearRoot=!burst && layer<3;
  bool highTail=!burst && layer==9;
  float life=burst ? .42+.50*rnd(seed+1u)
    : nearRoot ? .48+.50*rnd(seed+1u)
    : highTail ? 1.90+.70*rnd(seed+1u) : 1.10+1.10*rnd(seed+1u);
  float period=life+.065+.19*rnd(seed+2u);
  // Continuous phases span their period, keeping real low births throughout
  // a hold rather than launching every continuing slot in one early cohort.
  float phase=burst ? .003+.031*rnd(seed+3u) : .005+period*rnd(seed+3u);
  // Attack slots are a single brief spray. Held slots keep their own staggered
  // stream. Both branches cap births at the same causally allowed source age.
  float birth=burst ? phase : phase+floor((timing.y-phase)/period)*period;
  float age=timing.x-birth;
  v_color=vec3(0.); v_tint=vec3(0.); v_axis=vec2(0.,1.); v_line=0.; v_alpha=0.; gl_PointSize=1.;
  gl_Position=vec4(-3.,-3.,0.,1.);
  if (timing.y<phase || age<=0. || age>=life) return;
  float z=age/life;
  float x0=(rnd(seed+4u)-.5)*geo.z*(burst ? .42 : .63);
  float angle=(rnd(seed+6u)-.5)*1.36;
  float launch=285.+165.*rnd(seed+5u);
  float targetHeight=nearRoot ? 56.+65.*rnd(seed+5u)
    : highTail ? 340.+95.*rnd(seed+5u) : 230.+70.*rnd(seed+5u);
  float gravity=34.+34.*rnd(seed+7u);
  float rise=burst
    ? cos(angle)*launch*age-gravity*age*age
    : targetHeight*pow(z,nearRoot ? 1.02 : 1.12);
  vec2 q=vec2(x0+geo.x*.11,rise)*vec2(.041,.026);
  q+=vec2(geo.w*.017,geo.w*.031);
  vec2 curl=curlField(q,u_clock);
  float spread=burst
    ? sin(angle)*launch*age*.40*(1.-.22*z)
    : (rnd(seed+6u)-.5)*age*(nearRoot ? 32. : 24.)+(rnd(seed+8u)-.5)*age*age*3.;
  float micro=sin(age*(2.+rnd(seed+7u)*2.)+rnd(seed+8u)*6.283185)*min(2.,age*6.);
  float x=x0+curl.x*age*(burst ? 2.8 : 4.0)+spread+micro;
  float height=6.+rise+curl.y*age*(burst ? 1.1 : 2.4);
  vec2 css=vec2(geo.x+x,geo.y-height);
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  // The soft hand-colour footprint supplies local body without an upper fog
  // quad. The actual near-white core remains substantially smaller than this.
  float size=(3.0+1.4*pow(rnd(seed+9u),2.))*mix(1.06,.78,z);
  if (particle%19==0) size+=.28;
  v_line=particle%19==0 ? 1. : 0.;
  if (v_line>.5) size=(5.4+2.8*rnd(seed+9u))*mix(1.,.82,z);
  float verticalSpeed=burst ? cos(angle)*launch-2.*gravity*age
    : targetHeight/life*(nearRoot ? 1.02 : 1.12)*pow(max(.001,z),nearRoot ? .02 : .12);
  float lateralSpeed=burst ? sin(angle)*launch*.40
    : (rnd(seed+6u)-.5)*(nearRoot ? 32. : 24.);
  v_axis=normalize(vec2(lateralSpeed,-verticalSpeed)+vec2(.001));
  gl_PointSize=clamp(size*u_size*u_dpr,.65,u_maxPointSize);
  float appear=smoothstep(0.,.015,age);
  float fadeStart=burst ? .62 : nearRoot ? .55 : highTail ? .66 : .78;
  float disappear=1.-smoothstep(life*fadeStart,life,age);
  float strength=burst ? .82+.17*rnd(seed+10u) : .70+.27*rnd(seed+10u);
  v_alpha=appear*disappear*strength*timing.z*u_gain;
  vec3 color=handColor(int(timing.w),x);
  v_tint=mix(color,mix(color,vec3(.055,.16,.21),.54),u_light);
  color=mix(color,vec3(.98,.995,1.),.61+.22*rnd(seed+11u));
  v_color=mix(color,mix(color,vec3(.10,.24,.30),.42),u_light);
}`;

const FLOW_DUST_POINT_FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec3 v_color;
in vec3 v_tint;
in vec2 v_axis;
in float v_line;
in float v_alpha;
out vec4 outColor;
void main() {
  vec2 q=gl_PointCoord*2.-1.;
  float radius=dot(q,q);
  if (radius>1. || v_alpha<=0.) discard;
  // Preserve a small readable core instead of multiplying the entire point
  // by a steep Gaussian. A separate low-alpha hand-colour edge stays soft.
  float core,halo;
  if (v_line>.5) {
    float along=dot(q,v_axis), across=dot(q,vec2(-v_axis.y,v_axis.x));
    float taper=1.-smoothstep(.45,.94,abs(along));
    core=exp(-across*across*120.)*taper;
    halo=exp(-across*across*28.)*taper;
  } else {
    core=1.-smoothstep(.015,.19,radius);
    halo=exp(-radius*1.45)*(1.-smoothstep(.67,1.,radius));
  }
  float coreAlpha=clamp(core*v_alpha*1.08,0.,.96);
  float haloAlpha=clamp(halo*v_alpha*.32,0.,.34);
  float alpha=coreAlpha+haloAlpha*(1.-coreAlpha);
  outColor=vec4(v_color*coreAlpha+v_tint*haloAlpha*(1.-coreAlpha),alpha);
}`;

const FLOW_DUST_FIELD_VERTEX_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform ivec2 u_ranges[8];
out vec2 v_local;
flat out int v_start;
flat out int v_count;
const vec2 CORNERS[6]=vec2[6](vec2(0.,0.),vec2(1.,0.),vec2(0.,1.),vec2(0.,1.),vec2(1.,0.),vec2(1.,1.));
void main() {
  ivec2 range=u_ranges[gl_InstanceID];
  vec4 geo=u_geometry[range.x];
  vec2 corner=CORNERS[gl_VertexID];
  float halfWidth=geo.z*.69+6.;
  v_local=vec2((corner.x*2.-1.)*halfWidth,mix(-1.,33.,corner.y));
  vec2 css=vec2(geo.x+v_local.x,geo.y-v_local.y);
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  v_start=range.x; v_count=range.y;
}`;

const FLOW_DUST_FIELD_FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
in vec2 v_local;
flat in int v_start;
flat in int v_count;
out vec4 outColor;
float hash21(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
void main() {
  vec4 geo=u_geometry[v_start];
  float root=0.; int rootHand=2;
  for (int i=0;i<4;i++) {
    if (i>=v_count) break;
    vec4 source=u_timing[v_start+i];
    float release=max(0.,source.x-source.y);
    float attack=1.-exp(-source.x/.018);
    float contact=attack*exp(-release/.10)*source.z;
    if (contact>root) {root=contact; rootHand=int(source.w);}
  }
  float x=v_local.x, h=v_local.y, w=geo.z;
  float bias=(hash21(vec2(geo.w*.17,9.1))-.5)*w*.11;
  float headWidth=.240+.040*hash21(vec2(geo.w*.31,7.3));
  float headHeight=6.7+1.5*hash21(vec2(geo.w*.23,2.7));
  float headCenter=8.4+1.3*hash21(vec2(geo.w*.19,6.2));
  float core=exp(-pow((x-bias)/max(2.6,w*headWidth),2.)-pow((h-headCenter)/headHeight,2.));
  float heart=exp(-pow((x-bias*.6)/max(1.7,w*.13),2.)-pow((h-headCenter-.4)/3.5,2.));
  float foot=exp(-pow(x/max(3.,w*.25),2.)-pow((h-1.5)/3.3,2.));
  float halo=exp(-pow(x/max(4.,w*.46),2.)-pow((h-6.)/10.8,2.));
  float breathe=1.+.025*sin(u_clock*1.2+geo.w*.071);
  float rootAlpha=clamp((core*.89+heart*.51+foot*.31+halo*.18)*root*u_gain*breathe,0.,.982);
  vec3 tint=handColor(rootHand,x);
  vec3 rootColor=mix(tint,vec3(.982,.993,1.),clamp(core*.82+heart*.44+foot*.28,0.,.98));
  rootColor=mix(rootColor,mix(rootColor,vec3(.10,.23,.29),.42)*(1.-core*.08),u_light*(1.-heart));
  // This entire batch is only a root and its immediate local halo. All upper
  // volume is made by the actual point sprites; no grey fill or sheet exists.
  float edgeX=1.-smoothstep(w*.57+3.,w*.69+5.5,abs(x));
  float edgeY=1.-smoothstep(24.,32.,h);
  float alpha=rootAlpha*edgeX*edgeY;
  outColor=vec4(rootColor*alpha,alpha);
}`;

function createFlowDustPainter({canvas,onUnavailable}={}) {
  if (!canvas || typeof canvas.getContext !== 'function') throw TypeError('A dedicated transparent WebGL2 canvas is required');
  if (onUnavailable !== undefined && typeof onUnavailable !== 'function') throw TypeError('onUnavailable must be a function');
  let gl=null, vao=null, pointProgram=null, fieldProgram=null;
  let pointVertex=null, pointFragment=null, fieldVertex=null, fieldFragment=null;
  let pointUniforms=null, fieldUniforms=null, available=false, disposed=false, contextLost=false;
  let reason='initializing', lastNotice='', tone='dark', intensity='radiant', configured=false;
  let colors={...DEFAULTS}, pixelRatio=1, drawWidth=0, drawHeight=0, maxPointSize=1;
  let paintCalls=0, resourceBuilds=0, clearCalls=0;
  const geometry=new Float32Array(32*4), timing=new Float32Array(32*4), rgb=new Float32Array(9);
  const ranges=new Int32Array(8*2), order=new Uint16Array(128), seen=new Uint8Array(128);
  const selected=new Int8Array(88), pitches=new Uint8Array(8), sourceCounts=new Uint8Array(8), slots=new Uint16Array(32);
  const bounds=new Float64Array(4);
  const result={available:false,active:0,particles:0,contacts:0,plumes:0,fields:0,sourceWindows:0,drawCalls:0,omittedRecords:0,submittedPointVertices:0,bounds};
  const compileLog={pointVertex:{status:null,log:''},pointFragment:{status:null,log:''},pointLink:{status:null,log:''},fieldVertex:{status:null,log:''},fieldFragment:{status:null,log:''},fieldLink:{status:null,log:''}};

  function clearCounts() {
    result.available=available;
    result.active=result.particles=result.contacts=result.plumes=result.fields=result.sourceWindows=result.drawCalls=result.omittedRecords=result.submittedPointVertices=0;
    bounds.fill(0);
  }
  function clearCanvas() {
    if (!gl || gl.isContextLost()) return;
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); clearCalls++;
  }
  function notify() {
    if (disposed || !onUnavailable || lastNotice===reason) return;
    lastNotice=reason;
    try { onUnavailable(reason); } catch { /* Host notification cannot corrupt renderer cleanup. */ }
  }
  function releaseResources() {
    if (gl) {
      if (pointProgram) gl.deleteProgram(pointProgram);
      if (fieldProgram) gl.deleteProgram(fieldProgram);
      if (pointVertex) gl.deleteShader(pointVertex);
      if (pointFragment) gl.deleteShader(pointFragment);
      if (fieldVertex) gl.deleteShader(fieldVertex);
      if (fieldFragment) gl.deleteShader(fieldFragment);
      if (vao) gl.deleteVertexArray(vao);
    }
    pointProgram=fieldProgram=pointVertex=pointFragment=fieldVertex=fieldFragment=vao=null;
    pointUniforms=fieldUniforms=null;
  }
  function unavailable(message) {
    available=false; reason=message; clearCounts(); notify();
  }
  function lostHandler(event) {
    if (disposed) return;
    event.preventDefault?.(); contextLost=true;
    unavailable('WebGL2 context lost; flow dust is unavailable');
  }
  function restoredHandler() {
    if (disposed) return;
    contextLost=false;
    releaseResources();
    unavailable('WebGL2 context restored; create a new flow dust painter to rebuild its private resources');
  }
  canvas.addEventListener?.('webglcontextlost',lostHandler,false);
  canvas.addEventListener?.('webglcontextrestored',restoredHandler,false);
  function compile(type,source,label) {
    const shader=gl.createShader(type);
    if (!shader) throw Error('WebGL2 shader allocation failed: '+label);
    gl.shaderSource(shader,source); gl.compileShader(shader);
    const log=compileLog[label]; log.status=Boolean(gl.getShaderParameter(shader,gl.COMPILE_STATUS));
    log.log=gl.getShaderInfoLog(shader)||'';
    if (!log.status) {gl.deleteShader(shader); throw Error(label+': '+(log.log||'shader compilation failed'));}
    return shader;
  }
  function link(vertex,fragment,label) {
    const program=gl.createProgram();
    if (!program) throw Error('WebGL2 program allocation failed: '+label);
    gl.attachShader(program,vertex); gl.attachShader(program,fragment); gl.linkProgram(program);
    const log=compileLog[label]; log.status=Boolean(gl.getProgramParameter(program,gl.LINK_STATUS));
    log.log=gl.getProgramInfoLog(program)||'';
    if (!log.status) {gl.deleteProgram(program); throw Error(label+': '+(log.log||'program link failed'));}
    return program;
  }
  function uniforms(program,points) {
    const out={view:gl.getUniformLocation(program,'u_view'),geometry:gl.getUniformLocation(program,'u_geometry[0]'),timing:gl.getUniformLocation(program,'u_timing[0]'),colors:gl.getUniformLocation(program,'u_colors[0]'),clock:gl.getUniformLocation(program,'u_clock'),gain:gl.getUniformLocation(program,'u_gain'),light:gl.getUniformLocation(program,'u_light')};
    if (points) {
      out.count=gl.getUniformLocation(program,'u_particlesPerSource');
      out.dpr=gl.getUniformLocation(program,'u_dpr'); out.size=gl.getUniformLocation(program,'u_size');
      out.maxSize=gl.getUniformLocation(program,'u_maxPointSize');
    } else out.ranges=gl.getUniformLocation(program,'u_ranges[0]');
    if (Object.values(out).some(value=>value===null)) throw Error('A required flow dust WebGL2 uniform is unavailable');
    return out;
  }
  try {
    gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});
    if (!gl) throw Error('WebGL2 is unavailable or this canvas already owns another context');
    if (gl.isContextLost()) throw Error('WebGL2 context is already lost');
    const attributes=gl.getContextAttributes();
    if (!attributes?.alpha || !attributes?.premultipliedAlpha) throw Error('A transparent premultiplied WebGL2 buffer is required');
    pointVertex=compile(gl.VERTEX_SHADER,FLOW_DUST_POINT_VERTEX_SHADER,'pointVertex');
    pointFragment=compile(gl.FRAGMENT_SHADER,FLOW_DUST_POINT_FRAGMENT_SHADER,'pointFragment');
    pointProgram=link(pointVertex,pointFragment,'pointLink');
    fieldVertex=compile(gl.VERTEX_SHADER,FLOW_DUST_FIELD_VERTEX_SHADER,'fieldVertex');
    fieldFragment=compile(gl.FRAGMENT_SHADER,FLOW_DUST_FIELD_FRAGMENT_SHADER,'fieldFragment');
    fieldProgram=link(fieldVertex,fieldFragment,'fieldLink');
    pointUniforms=uniforms(pointProgram,true); fieldUniforms=uniforms(fieldProgram,false);
    vao=gl.createVertexArray(); if (!vao) throw Error('WebGL2 vertex array allocation failed');
    const pointRange=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    maxPointSize=pointRange && Number.isFinite(pointRange[1]) ? Math.max(1,pointRange[1]) : 1;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0,0,0,0);
    if (gl.isContextLost()) throw Error('WebGL2 context lost during initialization');
    resourceBuilds=1; available=true; reason='ready';
  } catch (error) {
    available=false; reason=String(error?.message??error); contextLost=Boolean(gl?.isContextLost?.());
    try {clearCanvas(); releaseResources();} catch {releaseResources();}
    // Defer initial failure so a host can finish assigning its painter first.
    if (typeof globalThis.queueMicrotask==='function') globalThis.queueMicrotask(notify);
    else Promise.resolve().then(notify);
  }

  function configure(patch={}) {
    if (disposed) return false;
    const nextTone=patch.tone??tone, nextIntensity=patch.intensity??intensity, next={...colors};
    if (nextTone!=='dark' && nextTone!=='light') throw TypeError('Unknown flow dust tone');
    if (!Object.hasOwn(PROFILES,nextIntensity)) throw TypeError('Unknown flow dust intensity');
    if (patch.colors!==undefined) {
      if (!patch.colors || typeof patch.colors!=='object') throw TypeError('Flow dust colours must be an object');
      for (let i=0;i<3;i++) if (Object.hasOwn(patch.colors,HAND_NAMES[i])) next[HAND_NAMES[i]]=normalizedColor(patch.colors[HAND_NAMES[i]]);
    }
    const changed=!configured || tone!==nextTone || intensity!==nextIntensity || HAND_NAMES.some(hand=>next[hand]!==colors[hand]);
    colors=next; tone=nextTone; intensity=nextIntensity;
    for (let i=0;i<3;i++) {
      const packed=parseInt(colors[HAND_NAMES[i]].slice(1),16), at=i*3;
      rgb[at]=((packed>>>16)&255)/255; rgb[at+1]=((packed>>>8)&255)/255; rgb[at+2]=(packed&255)/255;
    }
    configured=true; return changed;
  }
  function upload(program,uniform,width,height,time,profile) {
    gl.useProgram(program);
    gl.uniform2f(uniform.view,width,height); gl.uniform4fv(uniform.geometry,geometry);
    gl.uniform4fv(uniform.timing,timing); gl.uniform3fv(uniform.colors,rgb);
    gl.uniform1f(uniform.clock,time); gl.uniform1f(uniform.gain,profile.gain); gl.uniform1f(uniform.light,tone==='light'?1:0);
  }
  function include(x0,y0,x1,y1,width,height) {
    x0=Math.max(0,x0); y0=Math.max(0,y0); x1=Math.min(width,x1); y1=Math.min(height,y1);
    if (x1<=x0 || y1<=y0) return;
    bounds[0]=Math.min(bounds[0],x0); bounds[1]=Math.min(bounds[1],y0);
    bounds[2]=Math.max(bounds[2],x1); bounds[3]=Math.max(bounds[3],y1);
  }
  function countLivePoints(source,amount) {
    const at=source*4, age=timing[at], stop=timing[at+1], base=Math.imul(geometry[at+3],747796405);
    let live=0;
    for (let particle=0;particle<amount;particle++) {
      const seed=(base+Math.imul(particle,2891336453))>>>0;
      const burstCount=Math.floor(amount/4), burst=particle<burstCount;
      const layer=(particle-burstCount)%10, nearRoot=!burst&&layer<3, highTail=!burst&&layer===9;
      const life=burst ? .42+.50*random24(seed+1)
        : nearRoot ? .48+.50*random24(seed+1)
        : highTail ? 1.90+.70*random24(seed+1) : 1.10+1.10*random24(seed+1);
      const period=life+.065+.19*random24(seed+2);
      const phase=burst ? .003+.031*random24(seed+3) : .005+period*random24(seed+3);
      if (stop<phase) continue;
      const birth=burst ? phase : phase+Math.floor((stop-phase)/period)*period;
      const elapsed=age-birth;
      if (elapsed>0 && elapsed<life) live++;
    }
    return live;
  }
  function paint(_context,time,records,indices,count,viewport) {
    clearCounts();
    if (!available || disposed) return result;
    if (gl.isContextLost()) {contextLost=true; unavailable('WebGL2 context lost before flow dust paint'); return result;}
    if (!configured) configure();
    if (!Number.isFinite(time) || !Number.isFinite(viewport?.width) || !Number.isFinite(viewport?.height) || viewport.width<=0 || viewport.height<=0) {
      clearCanvas(); return result;
    }
    paintCalls++;
    pixelRatio=Math.min(2,Math.max(.5,Number.isFinite(viewport.dpr)&&viewport.dpr>0?viewport.dpr:1));
    const width=viewport.width, height=viewport.height, w=Math.max(1,Math.round(width*pixelRatio)), h=Math.max(1,Math.round(height*pixelRatio));
    if (canvas.width!==w) canvas.width=w; if (canvas.height!==h) canvas.height=h;
    drawWidth=w; drawHeight=h; gl.viewport(0,0,w,h); clearCanvas();
    selected.fill(-1); sourceCounts.fill(0); seen.fill(0);
    let ordered=0, pitchCount=0;
    const inputCount=Math.min(128,Math.max(0,Number.isFinite(count)?Math.floor(count):0));
    for (let i=0;i<inputCount;i++) {
      const slot=indices?.[i];
      if (!Number.isInteger(slot) || slot<0 || slot>=128 || seen[slot]) continue;
      seen[slot]=1; const record=records?.[slot]; if (!validRecord(record,time)) continue;
      let at=ordered;
      while (at>0 && newer(record,records[order[at-1]],time)) {order[at]=order[at-1];at--;}
      order[at]=slot; ordered++;
    }
    for (let i=0;i<ordered && pitchCount<8;i++) {
      const pitch=records[order[i]].pitch-21;
      if (selected[pitch]<0) {selected[pitch]=pitchCount; pitches[pitchCount++]=pitch;}
    }
    for (let i=0;i<ordered;i++) {
      const slot=order[i], key=selected[records[slot].pitch-21];
      if (key<0 || sourceCounts[key]>=4) {result.omittedRecords++;continue;}
      slots[key*4+sourceCounts[key]++]=slot;
    }
    if (!pitchCount) return result;
    geometry.fill(0); timing.fill(0); ranges.fill(0);
    const profile=PROFILES[intensity];
    bounds[0]=bounds[1]=Infinity; bounds[2]=bounds[3]=-Infinity;
    let sourceCount=0;
    for (let key=0;key<pitchCount;key++) {
      const n=sourceCounts[key]; ranges[key*2]=sourceCount; ranges[key*2+1]=n;
      let contact=0;
      for (let s=0;s<n;s++) {
        const record=records[slots[key*4+s]], at=sourceCount*4, age=time-record.paintStart;
        const releaseKnown=Number.isFinite(record.paintEnd) && time>=record.paintEnd;
        const stop=releaseKnown?record.paintEnd-record.paintStart:age;
        const widthCss=Math.min(FLOW_DUST_LIMITS.maxKeyWidth,Math.max(2,record.width));
        const serial=Number.isFinite(record.serial)?Math.floor(record.serial):Math.floor(record.paintStart*1000);
        geometry[at]=record.x; geometry[at+1]=record.y; geometry[at+2]=widthCss;
        geometry[at+3]=1+(hash32((serial^Math.imul(record.pitch,73856093))>>>0)&65535);
        timing[at]=age; timing[at+1]=stop;
        const raw=Number.isFinite(record.velocity)?record.velocity:.72;
        timing[at+2]=.53+.47*Math.sqrt(clamp(raw>1?raw/127:raw));
        timing[at+3]=handRole(record.hand);
        const released=Math.max(0,age-stop);
        contact=Math.max(contact,(1-Math.exp(-age/.018))*Math.exp(-released/.10)*timing[at+2]);
        result.particles+=countLivePoints(sourceCount,profile.particles);
        const radius=widthCss*.35+126;
        include(record.x-radius,record.y-480,record.x+radius,record.y+1,width,height);
        sourceCount++;
      }
      if (contact>.006) result.contacts++;
    }
    gl.bindVertexArray(vao);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
    upload(fieldProgram,fieldUniforms,width,height,time,profile);
    gl.uniform2iv(fieldUniforms.ranges,ranges);
    gl.drawArraysInstanced(gl.TRIANGLES,0,6,pitchCount); result.drawCalls++;
    upload(pointProgram,pointUniforms,width,height,time,profile);
    gl.uniform1i(pointUniforms.count,profile.particles); gl.uniform1f(pointUniforms.dpr,pixelRatio);
    gl.uniform1f(pointUniforms.size,profile.size); gl.uniform1f(pointUniforms.maxSize,maxPointSize);
    result.submittedPointVertices=sourceCount*profile.particles;
    gl.drawArrays(gl.POINTS,0,result.submittedPointVertices); result.drawCalls++;
    gl.bindVertexArray(null);
    result.active=result.particles; result.sourceWindows=sourceCount;
    result.plumes=0; result.fields=pitchCount;
    if (!Number.isFinite(bounds[0])) bounds.fill(0);
    return result;
  }
  function reset() {
    if (disposed) return;
    clearCanvas(); geometry.fill(0); timing.fill(0); ranges.fill(0); clearCounts();
  }
  function dispose() {
    if (disposed) return;
    clearCanvas(); disposed=true; available=false; reason='disposed';
    canvas.removeEventListener?.('webglcontextlost',lostHandler,false);
    canvas.removeEventListener?.('webglcontextrestored',restoredHandler,false);
    releaseResources(); geometry.fill(0); timing.fill(0); ranges.fill(0); clearCounts();
  }
  function getDiagnostics() {
    return {
      available,reason,disposed,contextLost,configured,backend:'webgl2',directCanvas:true,
      metricKind:'analytically-live GPU point sprites; active and particles are the same lifetime count, not CPU positions or births',
      counts:{active:result.active,particles:result.particles,contacts:result.contacts,fields:result.fields,sourceWindows:result.sourceWindows,submittedPointVertices:result.submittedPointVertices,drawCalls:result.drawCalls,omittedRecords:result.omittedRecords},
      compileLog:JSON.parse(JSON.stringify(compileLog)),
      shaderLog:Object.entries(compileLog).map(([label,value])=>label+': '+(value.status===null?'not compiled':value.status?'OK':'FAILED')+(value.log?'\n'+value.log:'')).join('\n'),
      resources:{programs:(pointProgram?1:0)+(fieldProgram?1:0),shaders:(pointVertex?1:0)+(pointFragment?1:0)+(fieldVertex?1:0)+(fieldFragment?1:0),vertexArrays:vao?1:0,buffers:0,textures:0,framebuffers:0},
      resourceBuilds,paintCalls,clearCalls,perFrameResourceCreation:0,
      privateSourceBytes:geometry.byteLength+timing.byteLength+ranges.byteLength+slots.byteLength,
      limits:FLOW_DUST_LIMITS,budget:8,capacity:8,tone,intensity,colors:{...colors,both:'left on the left, right on the right; no averaged third colour'},
      candidatePointsPerSource:PROFILES[intensity].particles,pixelRatio,maxPointSize,drawingBuffer:[drawWidth,drawHeight],
      drawingBufferRgbaBytesEstimate:drawWidth*drawHeight*4,
      lifetimeCountMayIncludeViewportClippedPoints:true,conservativeBounds:true,
      alpha:'premultiplied output; ONE / ONE_MINUS_SRC_ALPHA',
      sourceTiming:'birth cutoff is min(current age, known release age); a future end and Infinity are identical before release',
      noAudioOrOwnedRaf:true,noAutomaticRestore:true,
      material:'Q1 星冠流光 first sample: 256/320/384 fixed slots per source, quarter attack arcs plus layered near-root/crown/sparse-high continuous points, occasional short point-shader streaks, root-only quads and zero upper fill/textures',

    };
  }
  clearCounts();
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>available,getDiagnostics});
}

// The host counts root surfaces (at most eight), while counts.particles retains
// analytically live GPU slots. Birth counters are not collected by this painter.
function createSparkCrownPainter(options){
  const inner=createFlowDustPainter(options),bounds=new Float64Array(4);
  const result={available:false,active:0,contacts:0,plumes:0,sourceWindows:0,
    omittedRecords:0,drawCalls:0,mist:0,newEmissions:0,omittedBirths:0,bounds};
  function clearResult(available=false){
    result.available=available;result.active=result.contacts=result.plumes=result.sourceWindows=result.omittedRecords=result.drawCalls=0;
    result.mist=result.newEmissions=result.omittedBirths=0;bounds.fill(0);
  }
  function paint(ctx,time,records,indices,count,viewport){
    const sampled=inner.paint(ctx,time,records,indices,count,viewport);
    result.available=sampled.available;result.active=sampled.fields;
    result.contacts=sampled.contacts;result.plumes=sampled.plumes;
    result.sourceWindows=sampled.sourceWindows;result.omittedRecords=sampled.omittedRecords;
    result.drawCalls=sampled.drawCalls;result.mist=result.newEmissions=result.omittedBirths=0;
    for(let i=0;i<4;i++)bounds[i]=sampled.bounds[i];return result;
  }
  function reset(){inner.reset();clearResult(inner.isAvailable());}
  function dispose(){try{inner.dispose();}finally{clearResult(false);}}
  return Object.freeze({configure:patch=>inner.configure(patch),paint,reset,dispose,
    isAvailable:()=>inner.isAvailable(),getDiagnostics:()=>inner.getDiagnostics()});
}
const SPARK_CROWN_PROFILE=Object.freeze({
  createPainter:createSparkCrownPainter,effect:'spark-crown',capacity:FLOW_DUST_LIMITS.keys,
  budgets:Object.freeze({soft:FLOW_DUST_LIMITS.keys,radiant:FLOW_DUST_LIMITS.keys,bloom:FLOW_DUST_LIMITS.keys}),
  tailSeconds:FLOW_DUST_LIMITS.tailSeconds,previewSeconds:FLOW_DUST_LIMITS.previewSeconds,directCanvas:true,metricKind:'fields'
});

return {SPARK_CROWN_PROFILE};})();
const {SILK_PROFILE}=(()=>{/** Silk stream · 辉光丝瀑. Independent Canvas contact-light material.
 * Short transported comet segments lead, fine dust supports. Analytic births
 * depend on music seconds, never RAF cadence. Resources/pools are private.
 */
const SILK_CAPACITY=768;
const SILK_TAIL_SECONDS=2.3;
const SILK_BUDGETS=Object.freeze({soft:320,radiant:512,bloom:768});
const LAYERS=Object.freeze({
  soft:Object.freeze({filaments:32,particles:264,gain:.72,shoulder:.77,rate:.78}),
  radiant:Object.freeze({filaments:64,particles:424,gain:1,shoulder:1,rate:1}),
  bloom:Object.freeze({filaments:96,particles:648,gain:1.12,shoulder:1.17,rate:1.18})
});
const HANDS=Object.freeze(['left','right','unknown','both']);
const DEFAULTS=Object.freeze({left:'#7bc9a0',right:'#e0ba78',unknown:'#b49ad9'});
const MAX_RECORDS=128,MAX_KEYS=8,MAX_FILAMENTS=96,MAX_PARTICLES=648;
const LIFE=Object.freeze([1.75,.30,1.35]),RATES=Object.freeze([8,6,42]);
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
function colour(v){if(typeof v!=='string'||!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v))throw TypeError('Silk colours must be #rgb or #rrggbb');return v.length===4?'#'+v.slice(1).split('').map(x=>x+x).join('').toLowerCase():v.toLowerCase();}
function mix(a,b,t=.5){a=parseInt(a.slice(1),16);b=parseInt(b.slice(1),16);let out=0;for(let s=0;s<=16;s+=8)out|=Math.round(((a>>>s)&255)*(1-t)+((b>>>s)&255)*t)<<s;return '#'+out.toString(16).padStart(6,'0');}
const role=h=>h===0||h===1||h===3?h:2;
function valid(r,t){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(r.paintEnd===Infinity||Number.isFinite(r.paintEnd))&&r.paintEnd>=r.paintStart&&t>=r.paintStart&&t-r.paintEnd<SILK_TAIL_SECONDS;}
function newer(a,b,t){return (t<a.paintEnd)!==(t<b.paintEnd)?t<a.paintEnd:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}
function seedFor(r,birth,channel){return ((r.pitch*73856093)^(birth*19349663)^Math.floor(r.paintStart*1000)^(channel*83492791))>>>0;}
function bornAt(r,birth,channel,rate){return r.paintStart+(birth+.15+hash(seedFor(r,birth,channel)+23)*.62)/rate;}

function createSilkPainter({createCanvas}={}){
  if(typeof createCanvas!=='function')throw TypeError('A private Canvas factory is required');
  let ready=false,disposed=false,tone='dark',intensity='radiant',bakeCount=0,paintCalls=0;
  let colors={...DEFAULTS,both:mix(DEFAULTS.left,DEFAULTS.right)};
  const sets=new Array(8),bounds=new Float64Array(4),points=new Float64Array(8);
  const order=new Uint16Array(MAX_RECORDS),primary=new Int16Array(88),selected=new Int8Array(88),pitches=new Uint8Array(MAX_KEYS);
  const fQuota=new Uint16Array(MAX_KEYS),dQuota=new Uint16Array(MAX_KEYS),fUsed=new Uint16Array(MAX_KEYS),dUsed=new Uint16Array(MAX_KEYS);
  const serials=new Float64Array(MAX_RECORDS),seenSerial=new Uint8Array(MAX_RECORDS),burstSeen=new Uint16Array(MAX_RECORDS);
  const lastBirth=new Float64Array(MAX_RECORDS*3);
  const fx=new Float32Array(MAX_FILAMENTS),fy=new Float32Array(MAX_FILAMENTS),fw=new Float32Array(MAX_FILAMENTS),fa=new Float32Array(MAX_FILAMENTS),flife=new Float32Array(MAX_FILAMENTS),falpha=new Float32Array(MAX_FILAMENTS);
  const fspeed=new Float32Array(MAX_FILAMENTS),fbend=new Float32Array(MAX_FILAMENTS),fdrift=new Float32Array(MAX_FILAMENTS),fsway=new Float32Array(MAX_FILAMENTS),fphase=new Float32Array(MAX_FILAMENTS),fx0=new Float32Array(MAX_FILAMENTS),ftail=new Float32Array(MAX_FILAMENTS),fsize=new Float32Array(MAX_FILAMENTS);
  const fh=new Uint8Array(MAX_FILAMENTS),fk=new Uint8Array(MAX_FILAMENTS);
  const dx=new Float32Array(MAX_PARTICLES),dy=new Float32Array(MAX_PARTICLES),ds=new Float32Array(MAX_PARTICLES),da=new Float32Array(MAX_PARTICLES),dh=new Uint8Array(MAX_PARTICLES);
  const contactCore=new Float32Array(88),contactGlow=new Float32Array(88),contactHand=new Uint8Array(88),contactX=new Float32Array(88),contactY=new Float32Array(88),contactWidth=new Float32Array(88);
  const result={active:0,contacts:0,mist:0,filaments:0,particles:0,newEmissions:0,omittedBirths:0,drawCalls:0,spriteCssPixels:0,strokeCssPixelsEstimate:0,omittedRecords:0,bounds};
  let filamentCount=0,dustCount=0,keyCount=0,currentGain=1;
  lastBirth.fill(-1);

  function canvas(w,h){const c=createCanvas(w,h);c.width=w;c.height=h;const ctx=c.getContext('2d');if(!ctx)throw Error('Silk sprite Canvas 2D is unavailable');bakeCount++;return [c,ctx];}
  function bake(handColor,light){
    const body=light?mix(handColor,'#203640',.40):mix(handColor,'#ecf5fb',.19);
    const tip=light?mix(handColor,'#18313c',.30):'#f8fcff';
    const edge=light?mix(handColor,'#18313c',.35):mix(handColor,'#eef8ff',.72);
    const [grain,gc]=canvas(24,24),[halo,hc]=canvas(64,64),[shoulder,sc]=canvas(64,96),[wick,wc]=canvas(32,96);
    let g=gc.createRadialGradient(12,12,0,12,12,12);g.addColorStop(0,tip);g.addColorStop(.20,tip);g.addColorStop(.40,body+'c4');g.addColorStop(.74,body+'22');g.addColorStop(1,body+'00');gc.fillStyle=g;gc.fillRect(0,0,24,24);
    g=hc.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,body+'e3');g.addColorStop(.20,body+'a3');g.addColorStop(.53,body+'40');g.addColorStop(1,body+'00');hc.fillStyle=g;hc.fillRect(0,0,64,64);
    // Static optical shoulder: an elongated soft volume, not a density cloud.
    sc.save();sc.translate(32,52);sc.scale(1,1.42);g=sc.createRadialGradient(0,0,0,0,0,31);g.addColorStop(0,body+'d6');g.addColorStop(.25,body+'7d');g.addColorStop(.65,body+'1d');g.addColorStop(1,body+'00');sc.fillStyle=g;sc.fillRect(-32,-37,64,68);sc.restore();
    // An asymmetric, soft short flare; the live sampler moves only its finite
    // born packet. No white full-height column or repeated decorative outline.
    const image=wc.createImageData(32,96),data=image.data;
    const rgb=parseInt((light?body:'#fbfeff').slice(1),16);
    for(let y=0;y<96;y++)for(let x=0;x<32;x++){
      const center=15.5+(y-30)*.028,width=3.1+(y/96)*.9;
      const value=Math.exp(-Math.pow((x-center)/width,2)-Math.pow((y-29)/24,2));
      const at=(y*32+x)*4;data[at]=rgb>>>16;data[at+1]=(rgb>>>8)&255;data[at+2]=rgb&255;data[at+3]=Math.round(value*255);
    }
    wc.putImageData(image,0,0);
    return {grain,halo,shoulder,wick,body,tip,edge};
  }
  function clearResult(){result.active=result.contacts=result.mist=result.filaments=result.particles=result.newEmissions=result.omittedBirths=result.drawCalls=result.spriteCssPixels=result.strokeCssPixelsEstimate=result.omittedRecords=0;bounds.fill(0);filamentCount=dustCount=keyCount=0;}
  function reset(){seenSerial.fill(0);serials.fill(0);lastBirth.fill(-1);burstSeen.fill(0);clearResult();}
  function configure(patch={}){
    if(disposed)throw Error('Silk painter is disposed');
    const nextTone=patch.tone??tone,nextIntensity=patch.intensity??intensity,next={...colors};
    if(nextTone!=='dark'&&nextTone!=='light')throw TypeError('Unknown silk tone');
    if(!Object.hasOwn(SILK_BUDGETS,nextIntensity))throw TypeError('Unknown silk intensity');
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Silk colours must be an object');for(let i=0;i<3;i++)if(Object.hasOwn(patch.colors,HANDS[i]))next[HANDS[i]]=colour(patch.colors[HANDS[i]]);}
    next.both=mix(next.left,next.right);
    const recolor=!ready||HANDS.some(h=>next[h]!==colors[h]),changed=recolor||tone!==nextTone||intensity!==nextIntensity;
    if(recolor){for(let light=0;light<2;light++)for(let h=0;h<4;h++)sets[light*4+h]=bake(next[HANDS[h]],Boolean(light));}
    colors=next;tone=nextTone;intensity=nextIntensity;ready=true;if(changed)reset();return changed;
  }
  function include(x0,y0,x1,y1,view){x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(view.width,x1);y1=Math.min(view.height,y1);if(x1>x0&&y1>y0){bounds[0]=Math.min(bounds[0],x0);bounds[1]=Math.min(bounds[1],y0);bounds[2]=Math.max(bounds[2],x1);bounds[3]=Math.max(bounds[3],y1);}}
  function sprite(ctx,image,x,y,w,h,alpha,view){if(alpha<=.002||w<=0||h<=0)return;ctx.globalAlpha=Math.min(1,alpha);ctx.drawImage(image,x-w/2,y-h/2,w,h);include(x-w/2,y-h/2,x+w/2,y+h/2,view);result.spriteCssPixels+=w*h;result.drawCalls++;}
  function pathAt(index,age,out,at){
    const rise=age*fspeed[index]+age*age*(fk[index]===2?6:11);
    // Birth still starts at the source. The main bend reaches the air beside
    // a 28px note at 15–30px height, then transports a short segment upward.
    // Birth-dependent side, reach and phase do not form matched twin rails.
    const turn=fbend[index]*smooth((rise-1)/(fk[index]===1?22:28))*(1-.18*smooth((rise-52)/90));
    const ripple=fsway[index]*Math.sin(fphase[index]+age*2.4)*smooth(rise/20);
    out[at]=fx[index]+fx0[index]+turn+fdrift[index]*age*age+ripple;
    out[at+1]=fy[index]-rise;
  }
  function addFilament(r,age,seed,kind){
    const life=kind===1?.205+hash(seed+37)*.095:kind===2?.66+hash(seed+37)*.26:1.10+hash(seed+37)*.65;
    if(age<0||age>=life)return -1;
    const i=filamentCount++,a=hash(seed+7),b=hash(seed+79),c=hash(seed+151),narrow=kind===1;
    fx[i]=r.x;fy[i]=r.y;fw[i]=r.width;fa[i]=age;flife[i]=life;fh[i]=role(r.hand);fk[i]=kind;
    fspeed[i]=narrow?66+b*30:kind===2?108+b*40:54+b*35;
    fbend[i]=(a<.5?-1:1)*r.width*(narrow?.48+c*.24:.72+c*.34);
    fdrift[i]=(b-.5)*r.width*(narrow?.02:.10);fsway[i]=r.width*(narrow?.025:.10+c*.055);
    fphase[i]=r.paintStart*.78+r.pitch*.13+a*6.283;fx0[i]=(c-.5)*r.width*.08;
    ftail[i]=narrow?.12+c*.02:kind===2?.085+c*.055:.14+c*.08+(c>.88?.055:0);
    fsize[i]=narrow?r.width*(.09+c*.03):.95+c*.40;
    const rise=age*fspeed[i]+age*age*(kind===2?6:11),far=1-smooth((rise-108)/58);
    const ageFade=1-smooth((age/life-(narrow?.28:.40))/(narrow?.72:.60));
    falpha[i]=smooth(age/(narrow?.018:.026))*ageFade*far*(.79+a*.19)*currentGain;
    return i;
  }
  function addDust(r,age,seed,onset){
    const life=.60+hash(seed+37)*.75;if(age<0||age>=life)return -1;
    const i=dustCount++,a=hash(seed+7),b=hash(seed+79),c=hash(seed+151),speed=(onset?93:39)+b*(onset?45:48);
    const rise=age*speed+age*age*12,lean=(a-.5)*r.width*(.24+age*.40),curl=Math.sin(r.paintStart*.81+r.pitch*.13+age*(2.4+c*1.4)+b*6.28)*r.width*.14*smooth(age/.18);
    dx[i]=r.x+lean+curl;dy[i]=r.y-rise;ds[i]=(.25+c*.39+(c>.91?.25:0))*(r.black?.94:1);dh[i]=role(r.hand);
    da[i]=smooth(age/.025)*Math.pow(1-age/life,1.35)*(1-smooth((rise-105)/49))*(.36+a*.33)*currentGain;
    return i;
  }
  function eligible(r,born,time){return born<=time&&born<r.paintEnd;}
  function emit(r,key,channel,age,seed,onset){
    const life=channel===2?.60+hash(seed+37)*.75:channel===1?.205+hash(seed+37)*.095:onset?.66+hash(seed+37)*.26:1.10+hash(seed+37)*.65;
    if(age<0||age>=life)return 0;
    if(channel===2){if(dUsed[key]>=dQuota[key]||dustCount>=MAX_PARTICLES)return 1;addDust(r,age,seed,onset);dUsed[key]++;}
    else{if(fUsed[key]>=fQuota[key]||filamentCount>=MAX_FILAMENTS)return 1;addFilament(r,age,seed,channel===1?1:onset?2:0);fUsed[key]++;}
    return 2;
  }
  function sampleChannel(r,slot,key,channel,time,density){
    const rate=RATES[channel]*density,previous=lastBirth[slot*3+channel];
    let last=Math.floor((Math.min(time,r.paintEnd)-r.paintStart)*rate);
    while(last>=0&&!eligible(r,bornAt(r,last,channel,rate),time))last--;
    const first=Math.max(0,Math.ceil((time-LIFE[channel]-r.paintStart)*rate)-1);
    for(let birth=last;birth>=first;birth--){
      const born=bornAt(r,birth,channel,rate),seed=seedFor(r,birth,channel),age=time-born;
      const outcome=emit(r,key,channel,age,seed,false);
      if(birth>previous&&outcome){if(outcome===2)result.newEmissions++;else result.omittedBirths++;}
    }
    lastBirth[slot*3+channel]=Math.max(previous,last);
  }
  function onsetPacket(r,slot,key,time){
    if(!r.attack)return;
    let mask=burstSeen[slot];
    // A brief, faster onset packet; its eleven births are distinct from the
    // steadier stream. attack:false never fabricates this packet on resume.
    for(let b=0;b<11;b++){
      const channel=b===0?1:b<3?0:2,seed=seedFor(r,b,7),born=r.paintStart+.006+b*.0025+hash(seed+23)*.008;
      if(!eligible(r,born,time))continue;
      const seen=Boolean(mask&(1<<b));mask|=1<<b;
      const outcome=emit(r,key,channel,time-born,seed,true);
      if(!seen&&outcome){if(outcome===2)result.newEmissions++;else result.omittedBirths++;}
    }
    burstSeen[slot]=mask;
  }
  function line(ctx,x0,y0,x1,y1,width,alpha,color,view){
    if(alpha<=.002)return;ctx.globalAlpha=Math.min(1,alpha);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    const half=width/2+.5,left=Math.min(x0,x1)-half,top=Math.min(y0,y1)-half,right=Math.max(x0,x1)+half,bottom=Math.max(y0,y1)+half;
    include(left,top,right,bottom,view);result.strokeCssPixelsEstimate+=(right-left)*(bottom-top);result.drawCalls++;
  }
  function paint(ctx,time,records,indices,count,viewport){
    clearResult();if(disposed)return result;if(!ready)throw Error('Configure silk resources before painting');
    if(!Number.isFinite(time)||!Number.isFinite(viewport?.width)||!Number.isFinite(viewport?.height)||viewport.width<=0||viewport.height<=0)return result;
    paintCalls++;const light=tone==='light',layer=LAYERS[intensity],offset=light?4:0;currentGain=layer.gain;
    bounds[0]=bounds[1]=Infinity;bounds[2]=bounds[3]=-Infinity;
    primary.fill(-1);selected.fill(-1);fUsed.fill(0);dUsed.fill(0);contactCore.fill(0);contactGlow.fill(0);let ordered=0;
    for(let i=0;i<Math.min(MAX_RECORDS,Math.max(0,count));i++){
      const slot=indices[i],r=records[slot];if(!Number.isInteger(slot)||slot<0||slot>=MAX_RECORDS||!valid(r,time))continue;
      const p=r.pitch-21,old=primary[p];if(old<0||newer(r,records[old],time))primary[p]=slot;
      let at=ordered;while(at>0&&newer(r,records[order[at-1]],time)){order[at]=order[at-1];at--;}order[at]=slot;ordered++;
    }
    for(let i=0;i<ordered&&keyCount<MAX_KEYS;i++){const p=records[order[i]].pitch-21;if(selected[p]<0){selected[p]=keyCount;pitches[keyCount++]=p;}}
    for(let k=0;k<keyCount;k++){fQuota[k]=Math.floor(layer.filaments/keyCount)+(k<layer.filaments%keyCount?1:0);dQuota[k]=Math.floor(layer.particles/keyCount)+(k<layer.particles%keyCount?1:0);}
    for(let i=0;i<ordered;i++){
      const slot=order[i],r=records[slot],p=r.pitch-21,key=selected[p];if(key<0){result.omittedRecords++;continue;}
      if(!seenSerial[slot]||serials[slot]!==r.serial){serials[slot]=r.serial;seenSerial[slot]=1;for(let c=0;c<3;c++)lastBirth[slot*3+c]=-1;burstSeen[slot]=0;}
      const elapsed=time-r.paintStart,release=Math.max(0,time-r.paintEnd),rise=1-Math.exp(-elapsed/.022),core=rise*Math.exp(-release/.067),glow=rise*Math.exp(-release/.205);
      if(core>contactCore[p])contactCore[p]=core;
      if(glow>contactGlow[p]){contactGlow[p]=glow;contactHand[p]=role(r.hand);const geometry=records[primary[p]];contactX[p]=geometry.x;contactY[p]=geometry.y;contactWidth[p]=geometry.width;}
      // Reserve each key's young low flare before longer tails; new held
      // records are sorted first, so old releases cannot consume its quota.
      sampleChannel(r,slot,key,1,time,layer.rate);
      onsetPacket(r,slot,key,time);
      sampleChannel(r,slot,key,0,time,layer.rate);
      sampleChannel(r,slot,key,2,time,layer.rate);
    }
    ctx.save();ctx.beginPath();ctx.rect(0,0,viewport.width,viewport.height);ctx.clip();ctx.lineCap='round';ctx.globalCompositeOperation=light?'source-over':'lighter';
    // The near-key optical volume is a shoulder, not a separate smoke system.
    for(let k=0;k<keyCount;k++){
      const p=pitches[k],halo=contactGlow[p];if(halo<.006)continue;
      const set=sets[offset+contactHand[p]],x=contactX[p],y=contactY[p],w=contactWidth[p];
      const breath=.94+.06*Math.sin(time*5.2+p*.41),strength=halo*layer.shoulder*breath;
      sprite(ctx,set.shoulder,x,y-13,w*1.65,50,strength*(light?.30:.34),viewport);result.mist++;
      sprite(ctx,set.halo,x,y-4,w*1.30,22,strength*(light?.42:.58),viewport);result.mist++;
    }
    for(let i=0;i<filamentCount;i++){
      const set=sets[offset+fh[i]],age=fa[i],alpha=falpha[i];if(alpha<=.002)continue;
      pathAt(i,age,points,6);
      if(fk[i]===1){
        // A short curved light body, rather than a pointed upright stamp.
        // Each finite young packet keeps its side/shape after key release.
        const tail=Math.min(age*.85,ftail[i]);for(let j=0;j<3;j++)pathAt(i,age-tail*(1-j/3),points,j*2);
        const w=fsize[i];
        sprite(ctx,set.halo,points[4],points[5],w*4.6,18,alpha*(light?.32:.38),viewport);
        for(let j=0;j<3;j++){
          const q=(j+.5)/3,taper=.30+.70*q,width=w*(.38+.62*q);
          line(ctx,points[j*2],points[j*2+1],points[j*2+2],points[j*2+3],width*2.0,alpha*taper*(light?.24:.25),set.body,viewport);
          line(ctx,points[j*2],points[j*2+1],points[j*2+2],points[j*2+3],width,alpha*taper*(light?.82:.89),set.edge,viewport);
        }
        sprite(ctx,set.wick,points[6],points[7],w*2.2,14,alpha*(light?.24:.30),viewport);
      }else{
        const tail=Math.min(age*.82,ftail[i]);for(let j=0;j<3;j++)pathAt(i,age-tail*(1-j/3),points,j*2);
        for(let j=0;j<3;j++){
          const q=(j+.5)/3,taper=.12+.88*q*q,width=fsize[i]*(.28+.72*q);
          line(ctx,points[j*2],points[j*2+1],points[j*2+2],points[j*2+3],width*2.7,alpha*taper*(light?.27:.30),set.body,viewport);
          line(ctx,points[j*2],points[j*2+1],points[j*2+2],points[j*2+3],width,alpha*taper*(light?.92:1),set.edge,viewport);
        }
        sprite(ctx,set.grain,points[6],points[7],5.3+fsize[i],5.3+fsize[i],alpha*(light?.94:1),viewport);
        const tip=1.05+fsize[i]*.40;ctx.globalAlpha=Math.min(1,alpha*(light?.90:.98));ctx.fillStyle=set.tip;ctx.fillRect(points[6]-tip/2,points[7]-tip/2,tip,tip);include(points[6]-tip/2,points[7]-tip/2,points[6]+tip/2,points[7]+tip/2,viewport);result.drawCalls++;
      }
    }
    ctx.globalCompositeOperation='source-over';
    for(let i=0;i<dustCount;i++){const set=sets[offset+dh[i]],size=ds[i]*3.0;sprite(ctx,set.grain,dx[i],dy[i],size,size,da[i],viewport);}
    ctx.globalCompositeOperation=light?'source-over':'lighter';
    for(let k=0;k<keyCount;k++){
      const p=pitches[k],core=contactCore[p];if(core<.006)continue;
      const set=sets[offset+contactHand[p]],x=contactX[p],y=contactY[p],w=contactWidth[p],gain=Math.min(1,core*layer.gain);
      sprite(ctx,set.grain,x,y-2,w*.75,13,gain*(light?.82:.95),viewport);
      ctx.globalAlpha=gain;ctx.fillStyle=light?set.edge:'#fffdf5';const cw=Math.max(4,w*.39),ch=Math.min(2.6,Math.max(1.7,w*.067));ctx.fillRect(x-cw/2,y-ch*.84,cw,ch);include(x-cw/2,y-ch*.84,x+cw/2,y+ch*.16,viewport);result.drawCalls++;result.contacts++;
    }
    ctx.restore();result.filaments=filamentCount;result.particles=dustCount;result.active=filamentCount+dustCount+result.mist+result.contacts;
    if(!Number.isFinite(bounds[0]))bounds.fill(0);return result;
  }
  function dispose(){if(disposed)return;disposed=true;ready=false;for(let i=0;i<sets.length;i++)sets[i]=undefined;reset();}
  function getDiagnostics(){return {ready,disposed,tone,intensity,colors:{...colors},capacity:SILK_CAPACITY,budget:SILK_BUDGETS[intensity],layers:LAYERS[intensity],maxKeys:MAX_KEYS,maxRecords:MAX_RECORDS,tailSeconds:SILK_TAIL_SECONDS,spriteSets:ready?8:0,spriteCanvases:ready?32:0,spriteDecodedRgbaBytes:ready?444416:0,spritePayloadEstimateExcludesDriverOverhead:true,resourceBakes:bakeCount,paintCalls,currentSpriteCssPixels:result.spriteCssPixels,currentStrokeBoundingPixelsEstimate:result.strokeCssPixelsEstimate,drawCalls:result.drawCalls,omittedRecords:result.omittedRecords,causalBirths:true,material:'J2 side-transported tapered comet segments with explicit small bright heads and curved young light bodies; dust unchanged, no full-path wire cage',validationScope:'material reviewed at original key sizes; application playback, responsive layout and user preference are evaluated separately'};}
  return Object.freeze({configure,paint,reset,dispose,getDiagnostics});
}

const SILK_PROFILE=Object.freeze({effect:'silk-stream',createPainter:createSilkPainter,capacity:SILK_CAPACITY,budgets:SILK_BUDGETS,tailSeconds:SILK_TAIL_SECONDS,previewSeconds:.9,metricKind:'particles'});

return {SILK_PROFILE};})();
const {INK_BREATH_PROFILE,SAND_DRIFT_PROFILE}=(()=>{/* Approved03/06 · independent analytic Canvas2D contact materials.
 * The host owns canvas clearing, DPR, timing, visibility and scheduling.
 * No RAF, audio, storage, DOM lookup or per-frame canvas allocation here.
 * Source records use paintStart/paintEnd SECONDS. Future release and Infinity
 * give the same held sample; emission ends only when release is reached.
 */
const MAX_KEYS=8,MAX_RECORDS=128,SOURCES=4,TAIL=2.05;
const HAND_NAMES=Object.freeze(['left','right','unknown']);
const QUALITIES=Object.freeze({soft:{inkRate:3,dustRate:30,grains:256,gain:.72},radiant:{inkRate:4,dustRate:45,grains:416,gain:1},bloom:{inkRate:5,dustRate:62,grains:576,gain:1.13}});
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
function hash(v){v=Math.imul(v^(v>>>16),0x45d9f3b);v=Math.imul(v^(v>>>16),0x45d9f3b);return ((v^(v>>>16))>>>0)/4294967296;}
function color(v){if(typeof v!=='string'||!/^#[\da-f]{6}$/i.test(v))throw TypeError('Colours must be #rrggbb');return v.toLowerCase();}
function mix(a,b,t){const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);let out=0;for(let s=0;s<24;s+=8)out|=Math.round(((x>>>s)&255)*(1-t)+((y>>>s)&255)*t)<<s;return '#'+out.toString(16).padStart(6,'0');}
function rgba(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>>16},${n>>>8&255},${n&255},${a})`;}
function valid(r,t){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(r.paintEnd===Infinity||Number.isFinite(r.paintEnd))&&r.paintEnd>=r.paintStart&&t>=r.paintStart&&t-r.paintEnd<TAIL;}
function better(a,b,t){return (t<a.paintEnd)!==(t<b.paintEnd)?t<a.paintEnd:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}
function createMaterialPainter({createCanvas,kind}){
  if(!['ink','sand'].includes(kind))throw TypeError('Unknown material');
  if(kind==='ink'&&typeof createCanvas!=='function')throw TypeError('A private sprite canvas factory is required');
  let disposed=false,ready=false,failed=false,failureReason='',intensity='radiant',tone='light',paintCalls=0,builds=0;
  let colors=kind==='ink'?{left:'#353b38',right:'#a05b43',unknown:'#7b647e'}:{left:'#3e6c68',right:'#ad762f',unknown:'#7e6883'};
  const body=new Array(3),edge=new Array(3),highlights=new Array(3),contactColors=new Array(3),blots=new Array(6),order=new Uint16Array(MAX_RECORDS),selected=new Uint16Array(MAX_KEYS*SOURCES),pitches=new Int16Array(MAX_KEYS),counts=new Uint8Array(MAX_KEYS),serials=new Float64Array(MAX_RECORDS),lastBirth=new Int32Array(MAX_RECORDS),bounds=new Float64Array(4);
  let keys=0,selectedCount=0,omitted=0;
  const detail={fields:0,sourceWindows:0,inkVeils:0,inkFilaments:0,rippleRings:0,inkDroplets:0,dustGrains:0,windThreads:0,omittedRecords:0,drawCalls:0};
  const detailKeys=Object.freeze(Object.keys(detail));
  const result={available:true,active:0,contacts:0,plumes:0,sourceWindows:0,omittedRecords:0,drawCalls:0,mist:0,newEmissions:0,omittedBirths:0,bounds};
  lastBirth.fill(-1);
  function wipe(){result.available=!disposed&&!failed;result.active=result.contacts=result.plumes=result.sourceWindows=result.omittedRecords=result.drawCalls=result.mist=result.newEmissions=result.omittedBirths=0;bounds.fill(0);for(const k of detailKeys)detail[k]=0;}
  function reset(){wipe();serials.fill(0);lastBirth.fill(-1);}
  function releaseSprites(list=blots){for(let i=0;i<list.length;i++){const canvas=list[i];list[i]=null;if(!canvas)continue;try{canvas.width=0;}catch{}try{canvas.height=0;}catch{}}}
  function bakeBlot(ink,variant,pending){
    const canvas=createCanvas(96,96);pending.push(canvas);
    const ctx=canvas?.getContext?.('2d');if(!ctx)throw Error('Ink sprite context unavailable');canvas.width=canvas.height=96;
    for(let i=0;i<9;i++){
      const seed=i*91+variant*251,angle=hash(seed+3)*Math.PI*2,spread=hash(seed+17)*21;
      const x=48+Math.cos(angle)*spread,y=48+Math.sin(angle)*spread,r=15+hash(seed+63)*14;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(ink,.62));g.addColorStop(.32,rgba(ink,.36));g.addColorStop(.71,rgba(ink,.10));g.addColorStop(1,rgba(ink,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    builds++;return canvas;
  }
  function configure(patch={}){
    if(disposed)throw Error('Painter disposed');
    const q=patch.intensity??intensity,light=patch.tone??tone,next={...colors};if(!Object.hasOwn(QUALITIES,q))throw TypeError('Unknown intensity');if(!['light','dark'].includes(light))throw TypeError('Unknown tone');
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Colours must be an object');for(const h of HAND_NAMES)if(Object.hasOwn(patch.colors,h))next[h]=color(patch.colors[h]);}
    const changed=!ready||failed||light!==tone||HAND_NAMES.some(k=>next[k]!==colors[k]),qualityChanged=q!==intensity;
    // Input errors above are programmer errors and still throw. All fallible
    // resource work below is prepared before committing the new appearance.
    if(changed){
      const pending=[],nextBody=new Array(3),nextEdge=new Array(3),nextHighlights=new Array(3),nextContacts=new Array(3);
      try{
        for(let h=0;h<3;h++){
          const c=next[HAND_NAMES[h]];
          nextBody[h]=light==='light'?mix(c,'#20282b',kind==='ink'?.12:.07):mix(c,'#e3e5d8',.55);
          nextEdge[h]=light==='light'?mix(c,'#3c3227',.23):mix(c,'#f8e6bb',.65);
          nextHighlights[h]=mix(c,'#f6d88d',.63);
          nextContacts[h]=light==='light'?mix(c,'#fff0c9',.58):nextEdge[h];
          if(kind==='ink')for(let v=0;v<2;v++)bakeBlot(nextBody[h],v,pending);
        }
      }catch(error){
        releaseSprites(pending);releaseSprites();ready=false;failed=true;
        failureReason=(kind==='ink'?'ink-sprite-unavailable: ':'material-prepare-unavailable: ')+String(error?.message??error);
        reset();return false;
      }
      releaseSprites();
      for(let h=0;h<3;h++){body[h]=nextBody[h];edge[h]=nextEdge[h];highlights[h]=nextHighlights[h];contactColors[h]=nextContacts[h];}
      if(kind==='ink')for(let i=0;i<blots.length;i++)blots[i]=pending[i];
    }
    intensity=q;tone=light;colors=next;ready=true;failed=false;failureReason='';
    if(changed||qualityChanged)reset();return changed||qualityChanged;
  }
  function hand(r,side=0){const h=r.hand;return h===0||h===1||h===2?h:h===3?(side<0?0:1):2;}
  function include(x0,y0,x1,y1,view){bounds[0]=Math.min(bounds[0],Math.max(0,x0));bounds[1]=Math.min(bounds[1],Math.max(0,y0));bounds[2]=Math.max(bounds[2],Math.min(view.width,x1));bounds[3]=Math.max(bounds[3],Math.min(view.height,y1));}
  function collect(records,indices,count,time){
    let n=0;keys=selectedCount=omitted=0;counts.fill(0);pitches.fill(-1);
    for(let i=0;i<Math.min(MAX_RECORDS,count);i++){const slot=indices[i];if(slot>=MAX_RECORDS||!valid(records[slot],time))continue;let at=n;while(at&&better(records[slot],records[order[at-1]],time)){order[at]=order[at-1];at--;}order[at]=slot;n++;}
    for(let i=0;i<n;i++){const slot=order[i],pitch=records[slot].pitch;let k=0;while(k<keys&&pitches[k]!==pitch)k++;if(k===keys){if(keys===MAX_KEYS){omitted++;continue;}pitches[keys++]=pitch;}if(counts[k]===SOURCES){omitted++;continue;}selected[k*SOURCES+counts[k]++]=slot;selectedCount++;}
  }
  function ring(ctx,x,y,rx,ry,alpha,c,splitX){
    if(alpha<.003)return;ctx.globalAlpha=alpha;ctx.lineWidth=.8;
    if(Number.isFinite(splitX)){
      const angle=Math.acos(Math.max(-1,Math.min(1,(splitX-x)/rx)));
      ctx.strokeStyle=body[0];ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,angle,Math.PI*2-angle);ctx.stroke();
      ctx.strokeStyle=body[1];ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,-angle,angle);ctx.stroke();result.drawCalls+=2;
    }else{ctx.strokeStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.stroke();result.drawCalls++;}
    detail.rippleRings++;
  }
  function inkSheetPath(ctx,span,rise,bend,curl,root){
    ctx.beginPath();ctx.moveTo(-root,-.3);
    ctx.bezierCurveTo(-span*.17,-rise*.07,-span*.32,-rise*.10,-span*.43,-rise*.13);
    ctx.bezierCurveTo(-span*.23,-rise*.16,-span*.21,-rise*.25,-span*.02,-rise*.22);
    ctx.bezierCurveTo(span*.20+bend*.25,-rise*.23,span*.31+bend*.5,-rise*(.45+curl*.09),span*.65+bend,-rise*.56);
    ctx.bezierCurveTo(span*.84+bend,-rise*.62,span*1.14+bend,-rise*.90,span*1.45+bend,-rise*.85);
    ctx.bezierCurveTo(span*1.31+bend,-rise*.77,span*1.38+bend,-rise*.77,span*1.61+bend,-rise*.80);
    ctx.bezierCurveTo(span*1.50+bend,-rise*.73,span*1.37+bend,-rise*.63,span*1.48+bend,-rise*.65);
    ctx.bezierCurveTo(span*1.30+bend,-rise*.51,span*1.16+bend,-rise*.51,span*1.20+bend,-rise*.45);
    ctx.bezierCurveTo(span*1.05+bend,-rise*.43,span*.96+bend,-rise*.43,span*.91+bend,-rise*.40);
    ctx.bezierCurveTo(span*.75+bend,-rise*.32,span*.63+bend,-rise*.42,span*.50+bend*.5,-rise*.28);
    ctx.bezierCurveTo(span*.28,-rise*.14,span*.20,-rise*.12,root,0);
    ctx.bezierCurveTo(root*.5,1,-root*.5,1,-root,-.3);ctx.closePath();
    // Broken dry-brush seams follow the lateral throw, never a vertical vein.
    ctx.moveTo(span*.16+bend*.2,-rise*.18);
    ctx.bezierCurveTo(span*.43+bend*.5,-rise*.29,span*.60+bend,-rise*.42,span*.87+bend,-rise*.48);
    ctx.bezierCurveTo(span*.58+bend,-rise*.36,span*.36+bend*.5,-rise*.22,span*.16+bend*.2,-rise*.18);ctx.closePath();
    ctx.moveTo(span*.91+bend,-rise*.55);
    ctx.bezierCurveTo(span*1.05+bend,-rise*.64,span*1.19+bend,-rise*.70,span*1.32+bend,-rise*.73);
    ctx.bezierCurveTo(span*1.15+bend,-rise*.65,span*1.04+bend,-rise*.60,span*.91+bend,-rise*.55);ctx.closePath();
    ctx.moveTo(-span*.24,-rise*.14);
    ctx.bezierCurveTo(-span*.12,-rise*.16,-span*.04,-rise*.17,span*.06,-rise*.18);
    ctx.bezierCurveTo(-span*.06,-rise*.14,-span*.15,-rise*.13,-span*.24,-rise*.14);ctx.closePath();
  }
  function inkSource(ctx,r,slot,t,view,q){
    const w=Math.min(96,r.width),age=t-r.paintStart,held=t<r.paintEnd,release=held?1:1-smooth((t-r.paintEnd)/TAIL),seed=(r.serial*73856093^r.pitch*19349663)>>>0;
    const h=hand(r),c=body[h],contact=held?(.32+.10*Math.exp(-age*8)):.32*(1-smooth((t-r.paintEnd)/.7));
    if(contact>.004){
      for(let part=0,parts=r.hand===3?2:1;part<parts;part++){
        if(parts===2){ctx.save();ctx.beginPath();ctx.rect(part===0?r.x-w:r.x,r.y-8,w,16);ctx.clip();}
        ctx.fillStyle=parts===2?body[part]:c;ctx.globalAlpha=contact*q.gain;ctx.beginPath();ctx.ellipse(r.x,r.y-1.2,w*.22,1.65,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=contactColors[parts===2?part:h];ctx.globalAlpha=contact*1.15;ctx.beginPath();ctx.ellipse(r.x,r.y-1.5,.95,1.25,0,0,Math.PI*2);ctx.fill();result.drawCalls+=2;
        if(parts===2)ctx.restore();
      }
      result.contacts++;
    }
    const dir=hash(seed+41)<.5?-1:1,phase=hash(seed+19)*Math.PI*2,grow=.16+.84*smooth(age/.31),flow=Math.sin(age*.88+phase),curl=hash(seed+73),span=Math.max(34,w*(1.05+hash(seed+11)*.75))*(1+flow*.045),rise=(54+hash(seed+59)*40)*(w/36)**.08*grow,bend=span*((hash(seed+93)-.5)*.27+Math.sin(age*1.14+phase*.7)*.075),lift=held?0:Math.min(TAIL,t-r.paintEnd)*4,fade=release*(.84+.16*Math.exp(-age*3));
    if(fade>.005){
      for(let part=0,parts=r.hand===3?2:1;part<parts;part++){
        const hh=parts===2?part:h,ink=body[hh];
        ctx.save();
        if(parts===2){ctx.beginPath();ctx.rect(part===0?r.x-span*2:r.x,r.y-rise*2-14,span*2,rise*3+28);ctx.clip();}
        ctx.translate(r.x,r.y-2-lift);ctx.scale(dir,1);
        // One continuous, torn-edged lateral throw carries the splash. Its seams
        // are holes in the fill, rather than opaque white painted on the score.
        inkSheetPath(ctx,span,rise,bend,curl,w*.24);
        const wash=ctx.createLinearGradient(0,-rise,0,0);wash.addColorStop(0,rgba(ink,.28));wash.addColorStop(.35,rgba(ink,.48));wash.addColorStop(.72,rgba(ink,.74));wash.addColorStop(1,rgba(ink,.38));
        ctx.fillStyle=wash;ctx.globalAlpha=(tone==='light'?.29:.34)*fade*q.gain;ctx.fill('evenodd');result.drawCalls++;detail.inkVeils++;
        ctx.clip('evenodd');
        // The fixed sprite only mottles the connected surface; it never emits
        // separate smoke circles or allocates another canvas during paint.
        ctx.globalAlpha=.18*fade*q.gain;ctx.drawImage(blots[hh*2+(seed&1)],-span*.55+bend,-rise*1.04,span*2.4,rise*1.10);result.drawCalls++;detail.inkVeils++;
        const fold=ctx.createLinearGradient(-span*.10,-rise*.10,span*1.25,-rise*.68);fold.addColorStop(0,rgba(ink,.68));fold.addColorStop(.48,rgba(ink,.88));fold.addColorStop(1,rgba(ink,.04));
        ctx.fillStyle=fold;ctx.globalAlpha=.21*fade*q.gain;ctx.beginPath();ctx.moveTo(-span*.17,-rise*.11);ctx.bezierCurveTo(span*.14,-rise*.12,span*.40+bend*.5,-rise*.35,span*.67+bend,-rise*.44);ctx.bezierCurveTo(span*.85+bend,-rise*.49,span*1.06+bend,-rise*.64,span*1.35+bend,-rise*.70);ctx.bezierCurveTo(span*1.08+bend,-rise*.59,span*.91+bend,-rise*.42,span*.70+bend,-rise*.37);ctx.bezierCurveTo(span*.43+bend*.5,-rise*.23,span*.18,-rise*.10,-span*.17,-rise*.11);ctx.closePath();ctx.fill();result.drawCalls++;detail.inkVeils++;
        ctx.restore();
      }
      // Two fine, attached tails are subordinate to the broad moving surface.
      for(let j=0;j<2;j++){
        const side=j===0?dir:-dir,s=hash(seed+j*81+23),x=r.x+side*span*(j===0?1.30:.25)+(j===0?dir*bend:0),y=r.y-2-lift-rise*(j===0?.59:.16),length=j===0?.38:.18;
        ctx.strokeStyle=body[hand(r,side)];ctx.globalAlpha=fade*(.12+s*.065)*q.gain;ctx.lineWidth=.42+s*.20;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+side*span*length*.3,y-rise*.035,x+side*span*length*.7,y-rise*(.10+curl*.05),x+side*span*length,y-rise*(.075+flow*.025));ctx.stroke();result.drawCalls++;detail.inkFilaments++;
      }
    }
    if(age<1.4){for(let j=0;j<2;j++){const a=age-j*.11;if(a>=0){const u=a/1.4;ring(ctx,r.x+w*.06,r.y-2,w*(.38+u*1.55),2+u*6.5,(1-smooth(u))*.15*q.gain,c,r.hand===3?r.x:undefined);}}}
    const rate=q.inkRate,cutoff=Math.min(t,r.paintEnd),high=Math.floor((cutoff-r.paintStart)*rate),low=Math.max(0,high-9);let newest=-1;
    for(let birth=low;birth<=high;birth++){
      const bs=seed^(birth*83492791),born=r.paintStart+(birth+.12+hash(bs+7)*.58)/rate,a=t-born,life=1.22+hash(bs+37)*.5;
      if(born>cutoff||born>=r.paintEnd||a<0||a>=life)continue;newest=Math.max(newest,birth);if(birth>lastBirth[slot])result.newEmissions++;
    }
    if(newest>=0)lastBirth[slot]=Math.max(lastBirth[slot],newest);
    // A restrained handful of matte flecks belongs to the finite attack.
    if(age<1.05){for(let j=0;j<3;j++){const s=hash(seed+j*67+9),a=age-.035*j;if(a<0)continue;const x=r.x+(s-.5)*w*1.65*a,y=r.y-(28+hash(seed+j*29)*47)*a+34*a*a,alpha=(1-smooth(a/1.05))*(.25+hash(seed+j*43)*.18)*q.gain;if(alpha<.01)continue;ctx.globalAlpha=alpha;ctx.fillStyle=body[hand(r,s-.5)];ctx.beginPath();ctx.ellipse(x,y,.5+hash(seed+j*113)*.8,.65+hash(seed+j*23)*.7,s,0,Math.PI*2);ctx.fill();result.drawCalls++;detail.inkDroplets++;}}
    include(r.x-span*2.3,r.y-rise*1.3-18,r.x+span*2.3,r.y+18,view);
  }
  function sandSource(ctx,r,slot,t,view,q,quota){
    const w=Math.min(96,r.width),age=t-r.paintStart,held=t<r.paintEnd,release=held?1:1-smooth((t-r.paintEnd)/TAIL),seed=(r.serial*73856093^r.pitch*19349663)>>>0,h=hand(r),dir=r.hand===0?-1:r.hand===1?1:hash(seed+17)<.5?-1:1;
    const contact=(held?.58:.58*(1-smooth((t-r.paintEnd)/.45)))*( .65+.35*Math.exp(-age*10));
    if(contact>.003){ctx.globalAlpha=contact*q.gain;if(r.hand===3){ctx.fillStyle=contactColors[0];ctx.fillRect(r.x-w*.37,r.y-1,w*.37,1.8);ctx.fillStyle=contactColors[1];ctx.fillRect(r.x,r.y-1,w*.37,1.8);result.drawCalls+=2;}else{ctx.fillStyle=contactColors[h];ctx.fillRect(r.x-w*.37,r.y-1,w*.74,1.8);result.drawCalls++;}result.contacts++;}
    // Wind contour remains low and sideways. No vertical plume or fire shape.
    for(let j=0;j<3&&release>.008;j++){
      const s=hash(seed+j*71),length=w*(1.1+s*1.6),wave=7+j*5,alpha=(held?.21:.21*release)*q.gain;
      ctx.globalAlpha=alpha;ctx.strokeStyle=body[hand(r,dir)];ctx.lineWidth=.6+j*.12;ctx.beginPath();ctx.moveTo(r.x,r.y-2-j*1.3);ctx.bezierCurveTo(r.x+dir*length*.28,r.y-wave,r.x+dir*length*.72,r.y-wave*.3+Math.sin(t*1.1+s*7)*2,r.x+dir*length,r.y-3-j*1.5);ctx.stroke();result.drawCalls++;detail.windThreads++;
    }
    const rate=q.dustRate,cutoff=Math.min(t,r.paintEnd),high=Math.floor((cutoff-r.paintStart)*rate),low=Math.max(0,high-62);let used=0,newest=-1;
    for(let birth=high;birth>=low&&used<quota;birth--){
      const bs=seed^(birth*83492791),born=r.paintStart+(birth+.1+hash(bs+7)*.65)/rate,a=t-born,life=1.22+hash(bs+37)*.65;
      if(born>cutoff||born>=r.paintEnd||a<0||a>=life)continue;newest=Math.max(newest,birth);if(birth>lastBirth[slot])result.newEmissions++;
      const u=a/life,side=r.hand===3?(birth&1?-1:1):dir,s=hash(bs+61),x=r.x+side*(w*.05+a*(28+s*91)),y=r.y-2-Math.sin(Math.PI*u)*(.8+hash(bs+19)*38)-hash(bs+43)*8,alpha=Math.sin(Math.PI*u)**.5*(.42+hash(bs+21)*.44)*q.gain,size=.58+hash(bs+53)*1.55,hh=hand(r,side);
      ctx.globalAlpha=alpha;ctx.fillStyle=body[hh];
      if(birth%13===0){ctx.fillRect(x,y,size*(2.6+s*1.6),.7);}else{ctx.beginPath();ctx.ellipse(x,y,size,size*(.55+hash(bs+31)*.55),s*.8,0,Math.PI*2);ctx.fill();}
      if(birth%7===0){ctx.globalAlpha=Math.min(.86,alpha*1.1);ctx.fillStyle=highlights[hh];ctx.fillRect(x-.2,y-.3,Math.max(.7,size*.65),Math.max(.55,size*.4));result.drawCalls++;}
      result.drawCalls++;detail.dustGrains++;used++;
    }
    if(newest>=0)lastBirth[slot]=Math.max(lastBirth[slot],newest);
    include(r.x-250,r.y-60,r.x+250,r.y+6,view);return used;
  }
  function paint(ctx,time,records,indices,count,view){
    wipe();paintCalls++;if(disposed||failed||!ready||!ctx||!Number.isFinite(time)||!view||!Number.isFinite(view.width)||!Number.isFinite(view.height)){result.available=false;return result;}
    collect(records,indices,count,time);if(!keys)return result;
    bounds[0]=view.width;bounds[1]=view.height;const q=QUALITIES[intensity],perKey=Math.floor(q.grains/Math.max(1,keys));
    ctx.save();ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.rect(0,0,view.width,view.height);ctx.clip();
    for(let k=0;k<keys;k++){
      let keyDraws=0;const perSource=Math.max(1,Math.floor(perKey/counts[k]));
      for(let j=0;j<counts[k];j++){
        const slot=selected[k*SOURCES+j],r=records[slot];if(serials[slot]!==r.serial){serials[slot]=r.serial;lastBirth[slot]=-1;}
        const before=result.drawCalls;if(kind==='ink')inkSource(ctx,r,slot,time,view,q);else sandSource(ctx,r,slot,time,view,q,perSource);keyDraws+=result.drawCalls-before;
      }
      if(keyDraws)result.active++;
    }
    ctx.restore();
    if(!result.active)bounds.fill(0);result.sourceWindows=selectedCount;result.omittedRecords=omitted;result.mist=kind==='ink'?detail.inkVeils:0;detail.fields=result.active;detail.sourceWindows=selectedCount;detail.omittedRecords=omitted;detail.drawCalls=result.drawCalls;return result;
  }
  function dispose(){if(disposed)return;reset();releaseSprites();disposed=true;ready=false;result.available=false;}
  function getDiagnostics(){return {revision:'v2.1',available:!disposed&&!failed,configured:ready,failed,reason:disposed?'disposed':failed?failureReason:ready?'ready':'not-configured',backend:'canvas2d',material:kind==='ink'?'thin matte ink breath with finite wash, bends and quiet water rings':'low lateral mineral drift with finite grains and wind contours',effect:kind==='ink'?'ink-breath':'sand-drift',disposed,intensity,tone,colors:{...colors,both:'spatial left/right; not an averaged third hand'},paintCalls,resourceBuilds:builds,spriteCanvases:blots.filter(Boolean).length,limits:{keys:MAX_KEYS,records:MAX_RECORDS,sourcesPerKey:SOURCES,tailSeconds:TAIL,maxDustGrains:QUALITIES[intensity].grains},counts:{...detail},resources:{spriteCanvases:blots.filter(Boolean).length},noAudioOrOwnedRaf:true,futureReleaseInvariant:true,perFrameCanvasCreation:0};}
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>!disposed&&!failed,getDiagnostics});
}
const INK_BREATH_PROFILE=Object.freeze({createPainter:options=>createMaterialPainter({...options,kind:'ink'}),effect:'ink-breath',capacity:MAX_KEYS,budgets:Object.freeze({soft:MAX_KEYS,radiant:MAX_KEYS,bloom:MAX_KEYS}),tailSeconds:TAIL,previewSeconds:.85,directCanvas:false,metricKind:'fields'});
const SAND_DRIFT_PROFILE=Object.freeze({createPainter:options=>createMaterialPainter({...options,kind:'sand'}),effect:'sand-drift',capacity:MAX_KEYS,budgets:Object.freeze({soft:MAX_KEYS,radiant:MAX_KEYS,bloom:MAX_KEYS}),tailSeconds:TAIL,previewSeconds:.85,directCanvas:false,metricKind:'fields'});

return {INK_BREATH_PROFILE,SAND_DRIFT_PROFILE};})();
const {TOPOLOGY_WAVE_PROFILE,GRAVITY_LENS_PROFILE}=(()=>{/** Approved 07 water surfaces /09 original gravity material; no particle spray.
 * The bounded source-selection/lifecycle shell is adapted from Q1.
 * Each instance owns 2 programs, 4 shaders and 1 VAO; no texture/FBO/buffer.
 * No audio, RAF, storage, layout reads or per-frame GPU allocations.
 */
const SPECTRAL_MERCURY_LIMITS=Object.freeze({records:128,keys:8,sourcesPerKey:4,maxDpr:2,maxKeyWidth:96});
const FLOW_DUST_LIMITS=Object.freeze({...SPECTRAL_MERCURY_LIMITS,tailSeconds:2.4});
const STYLE_PROFILES=Object.freeze({
  topology:Object.freeze({soft:{lines:3,segments:56,gain:.74},radiant:{lines:4,segments:72,gain:.91},bloom:{lines:5,segments:80,gain:1.05}}),
  gravity:Object.freeze({soft:{lines:8,segments:40,gain:.78},radiant:{lines:12,segments:48,gain:.94},bloom:{lines:18,segments:56,gain:1.03}})
});
const PROFILES=STYLE_PROFILES.topology;
const DEFAULTS=Object.freeze({left:'#55d4e6',right:'#aa89ed',unknown:'#d18bdb'});
const HAND_NAMES = Object.freeze(['left','right','unknown']);
const clamp = value => Math.max(0, Math.min(1, value));
function hash32(value) {
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d);
  value = Math.imul(value ^ (value >>> 15), 0x846ca68b);
  return (value ^ (value >>> 16)) >>> 0;
}
const random24 = value => (hash32(value) & 0xffffff) / 16777216;
function normalizedColor(value) {
  if (typeof value !== 'string' || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    throw TypeError('Approved contour colours must be #rgb or #rrggbb');
  }
  return (value.length === 4 ? '#' + value.slice(1).split('').map(c => c+c).join('') : value).toLowerCase();
}
const handRole = value => value === 0 || value === 1 || value === 3 ? value : 2;
function validRecord(record, time) {
  return record && Number.isInteger(record.pitch) && record.pitch >= 21 && record.pitch <= 108 &&
    Number.isFinite(record.x) && Number.isFinite(record.y) && Number.isFinite(record.width) && record.width > 0 &&
    Number.isFinite(record.paintStart) && (record.paintEnd === Infinity || Number.isFinite(record.paintEnd)) &&
    record.paintEnd >= record.paintStart && time >= record.paintStart && time-record.paintEnd < FLOW_DUST_LIMITS.tailSeconds;
}
function newer(a, b, time) {
  const aHeld = time < a.paintEnd, bHeld = time < b.paintEnd;
  if (aHeld !== bHeld) return aHeld;
  if (a.paintStart !== b.paintStart) return a.paintStart > b.paintStart;
  return (Number.isFinite(a.serial) ? a.serial : 0) > (Number.isFinite(b.serial) ? b.serial : 0);
}

const SOURCE_UNIFORMS=`
uniform vec2 u_view;
uniform vec4 u_geometry[32];
uniform vec4 u_timing[32];
uniform vec3 u_colors[3];
uniform float u_clock;
uniform float u_gain;
uniform float u_light;
uniform int u_style;
vec3 handColor(int role,float side){if(role==3)return side<0.?u_colors[0]:u_colors[1];return u_colors[clamp(role,0,2)];}
float hash11(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
`;
const APPROVED_CONTOUR_VERTEX_SHADER=`#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform int u_lines;
uniform int u_segments;
out float v_edge;
out float v_path;
out vec3 v_color;
out float v_alpha;
flat out float v_age;
flat out float v_stop;
const vec2 CORNERS[6]=vec2[6](vec2(0.,-1.),vec2(1.,-1.),vec2(0.,1.),vec2(0.,1.),vec2(1.,-1.),vec2(1.,1.));
void main(){
  int source=gl_InstanceID/u_lines;
  int line=gl_InstanceID-source*u_lines;
  int seg=gl_VertexID/6;
  vec2 corner=CORNERS[gl_VertexID-seg*6];
  float t=(float(seg)+corner.x)/float(u_segments);
  float j=float(line),total=float(u_lines),f=(j+.5)/total;
  vec4 g=u_geometry[source],s=u_timing[source];
  float seed=hash11(g.w*1.13+j*.71),phase=hash11(g.w*.79)*6.283185;
  float x,h,dx,dh,opacity,radius;
  if(u_style==0){
    float q=t*2.-1.,a=abs(q),signQ=q<0.?-1.:1.;
    float span=170.+g.z*1.6+54.*f;
    float rise=1.-exp(-a*4.7),dRise=4.7*exp(-a*4.7)*signQ;
    float wavePhase=a*6.2-u_clock*.72+phase+f*1.65;
    float amp=10.+15.*a;
    float spread=14.+116.*f;
    x=q*span;
    h=j*.40+spread*rise+sin(wavePhase)*amp*rise;
    dx=span;
    dh=spread*dRise+cos(wavePhase)*6.2*signQ*amp*rise+sin(wavePhase)*(15.*signQ*rise+amp*dRise);
    vec2 tangent=normalize(vec2(dx,-dh));
    radius=.86+.27*seed;
    vec2 normal=vec2(-tangent.y,tangent.x);
    vec2 css=vec2(g.x+x,g.y-h)+normal*corner.y*radius;
    gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
    float release=max(0.,s.x-s.y);
    float front=1.-smoothstep(s.x/1.02,s.x/1.02+.10,a);
    float departed=release>.00001?smoothstep(release/1.2-.10,release/1.2+.04,a):1.;
    float pulse=.63+.37*pow(.5+.5*sin(a*18.-s.x*4.2+f*4.),5.);
    opacity=front*departed*(1.-smoothstep(.77,1.,a))*pulse*exp(-release*.60);
    v_color=mix(handColor(int(s.w),x),vec3(.84,.97,1.),.34+.23*seed);
    v_path=a;
  }else{
    float released=max(0.,s.x-s.y),grow=1.-exp(-s.x/.045);
    float group=floor(j/3.),layer=mod(j,3.);
    // g.w already contains the source serial/onset seed. All shape choices
    // below are fixed for this event; the clock only supplies slow breathing.
    float eventSide=hash11(g.w*.619+1.7)<.5?-1.:1.;
    float eventLean=(hash11(g.w*.277+4.1)-.5)*.68;
    float eventSpan=mix(45.,84.,hash11(g.w*.391+7.3));
    float eventRise=mix(58.,106.,hash11(g.w*.733+2.9));
    float availableGroups=floor((float(u_lines)+2.)/3.);
    float visibleGroups=2.+floor(hash11(g.w*.927+2.113)*max(1.,availableGroups-1.));
    if(group>=visibleGroups){
      gl_Position=vec4(2.,2.,0.,1.);v_color=vec3(0.);v_path=0.;
      v_edge=0.;v_age=s.x;v_stop=s.y;v_alpha=0.;return;
    }
    float aSeed=hash11(g.w*.31+group*8.73),bSeed=hash11(g.w*.53+group*3.11);
    float cSeed=hash11(g.w*.71+group*6.43),dSeed=hash11(g.w*.43+group*9.17);
    float eSeed=hash11(g.w*.89+group*4.37);
    float preferred=hash11(g.w*.811+5.6);
    float side=preferred<.34?(mod(group,2.)<.5?-1.:1.)*eventSide:
      preferred<.69?(aSeed<.19?-eventSide:eventSide):(aSeed<.5?-1.:1.);
    float span=eventSpan*mix(.66,1.,bSeed);
    float rise=eventRise*mix(.79,1.,dSeed);
    float bend=(cSeed-.5)*2.;
    vec2 p0=vec2((aSeed-.5)*10.+eventLean*2.,7.+eSeed*3.2);
    vec2 p1=vec2(side*span*(.22+.33*dSeed)+bend*span*.52+eventLean*span*.30,rise*(.10+.42*bSeed));
    vec2 p2=vec2(side*span*(.55+.42*eSeed)-bend*span*.35+eventLean*span*.24,rise*(.30+.77*aSeed));
    vec2 p3=vec2(side*span*(.48+.52*cSeed)+eventLean*span*.18,rise*(.76+.28*eSeed));
    // Bound the actual control hull, including gentle breathing/release and
    // the existing thin silver layers, inside the original108x130 envelope.
    p1=clamp(p1,vec2(-92.,2.),vec2(92.,108.));
    p2=clamp(p2,vec2(-92.,5.),vec2(92.,108.));
    p3=clamp(p3,vec2(-90.,25.),vec2(90.,106.));
    float breathe=sin(u_clock*.35+phase+aSeed*4.1+group*1.31);
    p1.x+=breathe*3.2;p2.x+=breathe*2.4;
    p2.y+=sin(u_clock*.29+phase+bSeed*3.7)*2.4;
    float u=1.-t;
    vec2 path=u*u*u*p0+3.*u*u*t*p1+3.*u*t*t*p2+t*t*t*p3;
    vec2 tangent=3.*u*u*(p1-p0)+6.*u*t*(p2-p1)+3.*t*t*(p3-p2);
    float drift=min(released,1.60);
    path.x+=(layer-1.)*.48+sign(p3.x)*drift*3.*t;
    path.y+=drift*8.*t;
    vec2 normal=vec2(tangent.y,tangent.x)/max(.001,length(tangent));
    float taper=pow(max(.001,sin(3.141593*t)),.30);
    radius=(layer<.5?1.15+.40*bSeed:layer<1.5?1.52:3.15)*taper;
    vec2 css=vec2(g.x+path.x,g.y-path.y)+normal*corner.y*radius;
    gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
    float firstEnd=mix(.32,.53,cSeed),secondStart=firstEnd+mix(.07,.19,dSeed),secondEnd=mix(.86,1.,eSeed);
    float first=smoothstep(.02,.075,t)*(1.-smoothstep(firstEnd-.07,firstEnd,t));
    float second=smoothstep(secondStart,secondStart+.065,t)*(1.-smoothstep(secondEnd-.07,secondEnd,t));
    float segments=max(first,second);
    if(hash11(g.w*.87+group*2.31)<.28)segments=smoothstep(.025,.09,t)*(1.-smoothstep(.91,.99,t));
    float front=1.-smoothstep(s.x/.80,s.x/.80+.09,t);
    float departed=released>.00001?smoothstep(released/.80-.09,released/.80+.035,t):1.;
    float glint=.72+.28*pow(.5+.5*sin(t*5.4-s.x*.70+group*1.9+aSeed*4.),5.);
    float layerGain=layer<.5?segments:layer<1.5?segments*.38:.064;
    opacity=grow*front*departed*glint*layerGain*exp(-released/.48)*(1.-smoothstep(1.20,1.60,released));
    vec3 hand=handColor(int(s.w),path.x);
    v_color=mix(hand,vec3(.965,.98,1.),layer<.5?.95:layer<1.5?.60:.77);
    v_path=t;
  }
  v_edge=corner.y;v_age=s.x;v_stop=s.y;
  v_alpha=opacity*s.z*u_gain*(1.-.28*u_light);
}
`;
const APPROVED_CONTOUR_FRAGMENT_SHADER=`#version 300 es
precision highp float;
in float v_edge;
in float v_path;
in vec3 v_color;
in float v_alpha;
flat in float v_age;
flat in float v_stop;
out vec4 outColor;
void main(){
  float q=abs(v_edge),aa=max(.035,fwidth(v_edge)*.56);
  float core=1.-smoothstep(.09,.27+aa,q);
  float halo=exp(-q*q*4.6)*(1.-smoothstep(.70,1.,q));
  float alpha=min(.92,(core*.83+halo*.18)*v_alpha);
  if(alpha<.001)discard;
  outColor=vec4(v_color*alpha,alpha);
}
`;
const APPROVED_ROOT_VERTEX_SHADER=`#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform ivec2 u_ranges[8];
out vec2 v_local;
flat out int v_start;
flat out int v_count;
const vec2 CORNERS[6]=vec2[6](vec2(0.,0.),vec2(1.,0.),vec2(0.,1.),vec2(0.,1.),vec2(1.,0.),vec2(1.,1.));
void main(){
  ivec2 range=u_ranges[gl_InstanceID];vec4 g=u_geometry[range.x];
  vec2 c=CORNERS[gl_VertexID];float radius=u_style==0?g.z*.70+8.:52.;
  v_local=vec2((c.x*2.-1.)*radius,mix(-42.,42.,c.y));
  vec2 css=vec2(g.x+v_local.x,g.y-v_local.y);
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  v_start=range.x;v_count=range.y;
}
`;
const APPROVED_ROOT_FRAGMENT_SHADER=`#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
in vec2 v_local;
flat in int v_start;
flat in int v_count;
out vec4 outColor;
void main(){
  vec4 g=u_geometry[v_start];float root=0.;int hand=2;
  for(int i=0;i<4;i++){
    if(i>=v_count)break;vec4 s=u_timing[v_start+i];
    float release=max(0.,s.x-s.y),a=(1.-exp(-s.x/.018))*exp(-release/(u_style==0?.10:.075))*s.z;
    if(a>root){root=a;hand=int(s.w);}
  }
  float x=v_local.x,h=v_local.y;vec3 tint=handColor(hand,x);
  if(u_style==0){
    float heart=exp(-pow(x/max(2.,g.z*.18),2.)-pow((h-3.)/4.3,2.));
    float glow=exp(-pow(x/max(4.,g.z*.43),2.)-pow((h-5.)/10.,2.));
    float foot=exp(-pow(x/max(2.,g.z*.25),2.)-pow(h/2.2,2.));
    float reflection=exp(-pow(x/max(2.,g.z*.22),2.)+min(-.1,h/15.))*smoothstep(-42.,-32.,h)*(1.-smoothstep(-1.,1.,h));
    float alpha=min(.99,(heart*.97+glow*.22+foot*.55+reflection*.30)*root*u_gain);
    vec3 c=mix(tint,vec3(.97,.995,1.),min(.98,heart*.85+foot*.43));c=mix(c,c*.65,u_light);
    outColor=vec4(c*alpha,alpha);
  }else{
    // A tiny optical absence surrounded by grazing slivers, not a solid ball.
    float q=length(vec2((x+(h-8.)*.30)/7.2,(h-8.)/3.2));
    float dark=(1.-smoothstep(.62,.99,q))*.91;
    float angle=atan((h-8.)/3.2,(x+(h-8.)*.30)/7.2);
    float glance=pow(max(0.,sin(angle*2.3+.41)),6.);
    float rim=exp(-pow((q-1.06)/.16,2.))*(.16+.84*glance)*(.22+.78*smoothstep(-7.,8.,x));
    float cusp=exp(-pow((x-1.8)/3.8,2.)-pow((h-1.)/2.2,2.));
    float tick=.98+.02*sin(u_clock*.7+g.w);
    float silver=(rim*.43+cusp*.49)*root*u_gain*tick;
    float alpha=clamp(dark*root+silver,0.,.97);
    vec3 c=mix(tint,vec3(.96,.98,1.),.87);
    outColor=vec4(c*silver*(1.-.25*u_light),alpha);
  }
}
`;

/* 07 water-flow v1: continuous folded surfaces with sparse optical highlights.
 * Separate shader sources keep09's original four compiled strings intact.
 * All fields are analytic overlays; no scene sampling/texture/FBO is used. */
const TOPOLOGY_WATER_VERTEX_SHADER=`#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform int u_lines;
uniform int u_segments;
out vec2 v_uv;
out vec3 v_color;
out float v_alpha;
out float v_width;
out float v_fold;
flat out float v_seed;
const vec2 CORNERS[6]=vec2[6](vec2(0.,-1.),vec2(1.,-1.),vec2(0.,1.),vec2(0.,1.),vec2(1.,-1.),vec2(1.,1.));
vec2 flowCubic(vec2 a,vec2 b,vec2 c,vec2 d,float t){float u=1.-t;return u*u*u*a+3.*u*u*t*b+3.*u*t*t*c+t*t*t*d;}
vec2 flowTangent(vec2 a,vec2 b,vec2 c,vec2 d,float t){float u=1.-t;return 3.*u*u*(b-a)+6.*u*t*(c-b)+3.*t*t*(d-c);}
void main(){
  int source=gl_InstanceID/u_lines;
  int line=gl_InstanceID-source*u_lines;
  int seg=gl_VertexID/6;
  vec2 corner=CORNERS[gl_VertexID-seg*6];
  float t=(float(seg)+corner.x)/float(u_segments),j=float(line),group=mod(j,3.);
  vec4 g=u_geometry[source],s=u_timing[source];
  float seed=hash11(g.w*.43+j*7.17),phase=hash11(g.w*.73+j*1.91)*6.283185;
  float flip=hash11(g.w*.27)<.5?-1.:1.;
  float direction=(group<.5?-1.:group<1.5?1.:-.72)*flip;
  float reach=61.+g.z*.55+14.*seed+7.*group;
  float rise=76.+16.*seed+8.*group;
  float breathe=sin(u_clock*.42+phase)*1.6;
  vec2 a=vec2((j-1.5)*.72,1.);
  vec2 b,c,d;
  if(group<.5){
    b=vec2(direction*-14.,rise*.44);
    c=vec2(direction*reach*.12,rise*1.03+breathe);
    d=vec2(direction*reach*.69,rise*.73);
  }else if(group<1.5){
    b=vec2(direction*12.,rise*.40);
    c=vec2(direction*reach*.56,rise*.80+breathe);
    d=vec2(direction*reach*.92,rise*.35);
  }else{
    b=vec2(direction*-16.,rise*.35);
    c=vec2(direction*reach*.63,rise*.74+breathe);
    d=vec2(direction*reach*.48,rise*.94);
  }
  vec2 position,tangent;
  const float split=.64;
  if(t<split){float u=t/split;position=flowCubic(a,b,c,d,u);tangent=flowTangent(a,b,c,d,u)/split;}
  else{
    vec2 e,f,end;
    if(group<.5){e=vec2(direction*reach*1.07,rise*.72);f=vec2(direction*reach*1.15,rise*1.22);end=vec2(direction*reach*.80,rise*1.07);}
    else if(group<1.5){e=vec2(direction*reach*1.10,rise*.16);f=vec2(direction*reach*1.21,rise*.13);end=vec2(direction*reach*1.27,rise*.21);}
    else{e=vec2(direction*reach*.40,rise*1.22);f=vec2(direction*reach*.15,rise*1.15);end=vec2(direction*reach*.26,rise*.99);}
    // Match first derivatives across the two time-scaled cubic pieces.
    e=d+(d-c)*((1.-split)/split);
    float u=(t-split)/(1.-split);position=flowCubic(d,e,f,end,u);tangent=flowTangent(d,e,f,end,u)/(1.-split);
  }
  float released=max(0.,s.x-s.y),secondary=j>2.5?1.:0.;
  position+=vec2(direction*released*3.0*t,released*6.0*(.3+.7*t));
  position.x+=secondary*(seed-.5)*7.*sin(3.141593*t);
  float fold=sin(t*5.9+phase*.37+u_clock*.34);
  float belly=pow(max(.001,sin(3.141593*t)),.72);
  float halfWidth=(8.+g.z*.15+7.*seed)*(group<.5?1.42:group<1.5?1.:.73);
  halfWidth*=mix(1.,.55,secondary);
  float radius=.68+halfWidth*belly*(.40+.60*abs(fold));
  vec2 normal=normalize(vec2(tangent.y,tangent.x)+vec2(.00001));
  vec2 css=vec2(g.x+position.x,g.y-position.y)+normal*corner.y*radius;
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  float front=1.-smoothstep(s.x/.65,s.x/.65+.09,t);
  float departed=released>.00001?smoothstep(released/1.30-.09,released/1.30+.04,t):1.;
  float ends=smoothstep(0.,.035,t)*(1.-smoothstep(.93,1.,t));
  float life=(1.-exp(-s.x/.030))*front*departed*exp(-released/.82);
  v_alpha=life*ends*s.z*u_gain*mix(1.,.43,secondary)*(1.-.14*u_light)*(u_style==0?1.:0.);
  v_color=handColor(int(s.w),position.x);
  v_uv=vec2(t,corner.y);v_width=radius;v_fold=fold;v_seed=seed;
}
`;
const TOPOLOGY_WATER_FRAGMENT_SHADER=`#version 300 es
precision highp float;
precision highp int;
uniform float u_clock;
uniform float u_light;
in vec2 v_uv;
in vec3 v_color;
in float v_alpha;
in float v_width;
in float v_fold;
flat in float v_seed;
out vec4 outColor;
void main(){
  float t=v_uv.x,s=v_uv.y,q=abs(s),aa=max(.012,fwidth(s)*.65);
  float coverage=1.-smoothstep(1.-aa,1.+aa,q);
  float bulge=sqrt(max(.006,1.-s*s));
  float normalZ=bulge*(.48+.42*abs(v_fold));
  float fresnel=pow(1.-clamp(normalZ,0.,1.),2.7);
  float phase=t*14.7+s*(2.5+v_seed*1.7)+v_seed*13.1-u_clock*.63;
  float filmWave=.5+.5*sin(phase+.37*sin(t*8.3+s*2.7+u_clock*.29));
  vec3 spectral=mix(vec3(.025,.63,1.),vec3(.62,.11,.99),filmWave);
  spectral=mix(spectral,vec3(.04,.87,.98),(.5+.5*sin(phase*.43+1.7))*.19);
  vec3 liquid=mix(spectral,v_color,.46);
  vec3 faintBody=liquid*(.44+.35*normalZ);
  float thickness=.5+.5*sin(t*9.8-s*3.1+v_seed*6.4-u_clock*.48);
  float lengthGate=smoothstep(.08,.19,t)*(1.-smoothstep(.79,.94,t));
  float volume=smoothstep(.32,.67,thickness)*(1.-smoothstep(.48,.86,abs(s-.15*sin(t*6.4+v_seed*3.1))))*lengthGate;
  float clearWindow=exp(-pow(abs((t-(.46+.06*v_seed))/.13),4.)-pow(abs((s+.05)/.42),4.));
  volume*=1.-.90*clearWindow;

  // Saturated thickness lives on selected folds, not across the whole film.
  // One wider surface keeps a clear interior window between hard reflections.
  float edgeWidth=max(.026,aa*.8);
  float edge=exp(-pow((q-.91)/edgeWidth,2.));
  edge*=.10+.28*pow(.5+.5*sin(t*9.1+v_seed*7.2-u_clock*.51+s*.8),2.);
  float side=v_seed<.5?-1.:1.;
  float foldAt=side*(.66+.17*sin(t*5.8+v_seed*5.1-u_clock*.34));
  float ridgeFocus=pow(.5+.5*sin(t*5.6+v_seed*4.3-u_clock*.43),2.);
  float ridgeWidth=max(aa*.9,min(.46,(1.05+1.08*ridgeFocus)/max(2.,v_width)));
  float ridgeShape=exp(-pow((s-foldAt)/ridgeWidth,2.));
  float ridge=ridgeShape*(.50+.50*ridgeFocus)*smoothstep(.035,.12,t)*(1.-smoothstep(.87,.99,t));

  float a=(t-(.25+.11*v_seed))/.095;
  float b=(s-(.10+.22*sin(v_seed*5.7)))/.35+a*.24;
  float lensA=1.-smoothstep(.74,1.,max(abs(a),abs(b)));
  a=(t-(.62+.10*v_seed))/.105;
  b=(s+.24+.10*cos(v_seed*4.2))/.31-a*.31;
  float lensB=1.-smoothstep(.72,1.,max(abs(a),abs(b)));
  float lenses=max(lensA,lensB*.86);
  float thread=.43*sin(t*8.1+v_seed*4.6-u_clock*.78)+.12*sin(t*19.2+v_seed*7.1+u_clock*.31);
  float lineWidth=max(aa*.72,.46/max(2.,v_width));
  float caustic=exp(-pow((s-thread)/lineWidth,2.))*(.18+.82*pow(.5+.5*sin(t*17.4+v_seed*5.-u_clock*.93),4.));
  float facets=caustic*smoothstep(.06,.18,t)*(1.-smoothstep(.80,.96,t));
  float alpha=(.035+.035*thickness+fresnel*.035+volume*.17+edge*.08+ridge*.82+lenses*.27+facets*.16)*coverage*v_alpha;
  alpha=min(.90,alpha);
  if(alpha<.001)discard;

  float saturated=max(volume*.96,lenses);
  vec3 material=mix(faintBody,liquid,clamp(saturated,0.,1.));
  float along=fract(t*1.08+v_seed*.34-u_clock*.025);
  float violet=smoothstep(.18,.31,along)*(1.-smoothstep(.55,.66,along));
  vec3 blueFold=mix(vec3(.035,.55,1.),v_color,.28);
  vec3 violetFold=mix(vec3(.63,.12,1.),v_color,.28);
  vec3 foldColor=mix(blueFold,violetFold,violet);
  float pearl=smoothstep(.65,.73,along)*(1.-smoothstep(.82,.88,along));
  float gold=smoothstep(.865,.90,along)*(1.-smoothstep(.955,.985,along));
  foldColor=mix(foldColor,vec3(.88,.97,1.),pearl*.74);
  foldColor=mix(foldColor,vec3(1.,.71,.27),gold*.88);
  float hardCore=exp(-pow((s-foldAt)/max(aa*.72,ridgeWidth*.24),2.));
  foldColor=mix(foldColor,vec3(.94,.99,1.),hardCore*.20*(.25+.75*pearl));
  material=mix(material,foldColor,clamp(ridge*.99+facets*.48,0.,1.));
  vec3 reflected=mix(liquid,vec3(.47,.81,1.),.25);
  reflected=mix(reflected,vec3(.71,.34,1.),lensB*.32);
  material=mix(material,reflected,lenses*.46*(1.-ridge));
  material=mix(material,material*.49,u_light);
  outColor=vec4(material*alpha,alpha);
}
`;
const TOPOLOGY_WATER_ROOT_FRAGMENT_SHADER=`#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
in vec2 v_local;
flat in int v_start;
flat in int v_count;
out vec4 outColor;
void main(){
  vec4 g=u_geometry[v_start];float root=0.;int hand=2;
  for(int i=0;i<4;i++){
    if(i>=v_count)break;vec4 s=u_timing[v_start+i];
    float released=max(0.,s.x-s.y),a=(1.-exp(-s.x/.018))*exp(-released/.10)*s.z;
    if(a>root){root=a;hand=int(s.w);}
  }
  float x=v_local.x,h=v_local.y;
  // A very small bright water root joins two narrow optical stems. The
  // broad foot is weaker, so this adds connection instead of a white patch.
  float heart=exp(-pow(x/max(1.8,g.z*.115),2.)-pow((h-1.8)/2.2,2.));
  float stemWidth=max(1.,g.z*.047);
  float stemA=exp(-pow((x-h*.25)/stemWidth,2.)-pow((h-5.4)/4.3,2.));
  float stemB=exp(-pow((x+h*.29)/(stemWidth*.83),2.)-pow((h-5.1)/3.9,2.));
  float stems=(stemA+stemB*.68)*smoothstep(-.5,1.3,h);
  float foot=exp(-pow(x/max(3.,g.z*.36),2.)-pow((h-1.)/5.0,2.));
  float reflection=exp(-pow(x/max(2.,g.z*.19),2.)+min(-.1,h/13.))*smoothstep(-35.,-25.,h)*(1.-smoothstep(-1.,1.,h));
  float tick=.92+.08*sin(u_clock*.64+g.w*.013);
  float alpha=min(.90,(heart*.80+stems*.34+foot*.07+reflection*.09)*root*u_gain*tick);
  if(alpha<.001)discard;
  vec3 tint=handColor(hand,x),c=mix(tint,vec3(.86,.97,1.),min(.90,heart*.83+stems*.40));
  c=mix(c,c*.52,u_light);
  outColor=vec4(c*alpha,alpha);
}
`;

function createApprovedPainter({canvas,onUnavailable}={},kind='topology') {
  if (!canvas || typeof canvas.getContext !== 'function') throw TypeError('A dedicated transparent WebGL2 canvas is required');
  if (onUnavailable !== undefined && typeof onUnavailable !== 'function') throw TypeError('onUnavailable must be a function');
  let gl=null, vao=null, pointProgram=null, fieldProgram=null;
  let pointVertex=null, pointFragment=null, fieldVertex=null, fieldFragment=null;
  let pointUniforms=null, fieldUniforms=null, available=false, disposed=false, contextLost=false;
  let reason='initializing', lastNotice='', tone='dark', intensity='radiant', configured=false;
  let colors={...DEFAULTS}, pixelRatio=1, drawWidth=0, drawHeight=0, maxPointSize=1;
  let paintCalls=0, resourceBuilds=0, clearCalls=0;
  const geometry=new Float32Array(32*4), timing=new Float32Array(32*4), rgb=new Float32Array(9);
  const ranges=new Int32Array(8*2), order=new Uint16Array(128), seen=new Uint8Array(128);
  const selected=new Int8Array(88), pitches=new Uint8Array(8), sourceCounts=new Uint8Array(8), slots=new Uint16Array(32);
  const bounds=new Float64Array(4);
  const result={available:false,active:0,particles:0,contacts:0,plumes:0,fields:0,sourceWindows:0,drawCalls:0,omittedRecords:0,submittedVertices:0,contours:0,mist:0,newEmissions:0,omittedBirths:0,bounds};
  const compileLog={pointVertex:{status:null,log:''},pointFragment:{status:null,log:''},pointLink:{status:null,log:''},fieldVertex:{status:null,log:''},fieldFragment:{status:null,log:''},fieldLink:{status:null,log:''}};

  function clearCounts() {
    result.available=available;
    result.active=result.particles=result.contacts=result.plumes=result.fields=result.sourceWindows=result.drawCalls=result.omittedRecords=result.submittedVertices=result.contours=0;
    bounds.fill(0);
  }
  function clearCanvas() {
    if (!gl || gl.isContextLost()) return;
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); clearCalls++;
  }
  function notify() {
    if (disposed || !onUnavailable || lastNotice===reason) return;
    lastNotice=reason;
    try { onUnavailable(reason); } catch { /* Host notification cannot corrupt renderer cleanup. */ }
  }
  function releaseResources() {
    if (gl) {
      if (pointProgram) gl.deleteProgram(pointProgram);
      if (fieldProgram) gl.deleteProgram(fieldProgram);
      if (pointVertex) gl.deleteShader(pointVertex);
      if (pointFragment) gl.deleteShader(pointFragment);
      if (fieldVertex) gl.deleteShader(fieldVertex);
      if (fieldFragment) gl.deleteShader(fieldFragment);
      if (vao) gl.deleteVertexArray(vao);
    }
    pointProgram=fieldProgram=pointVertex=pointFragment=fieldVertex=fieldFragment=vao=null;
    pointUniforms=fieldUniforms=null;
  }
  function unavailable(message) {
    available=false; reason=message; clearCounts(); notify();
  }
  function lostHandler(event) {
    if (disposed) return;
    event.preventDefault?.(); contextLost=true;
    unavailable('WebGL2 context lost; approved contour is unavailable');
  }
  function restoredHandler() {
    if (disposed) return;
    contextLost=false;
    releaseResources();
    unavailable('WebGL2 context restored; create a new approved contour painter to rebuild its private resources');
  }
  canvas.addEventListener?.('webglcontextlost',lostHandler,false);
  canvas.addEventListener?.('webglcontextrestored',restoredHandler,false);
  function compile(type,source,label) {
    const shader=gl.createShader(type);
    if (!shader) throw Error('WebGL2 shader allocation failed: '+label);
    gl.shaderSource(shader,source); gl.compileShader(shader);
    const log=compileLog[label]; log.status=Boolean(gl.getShaderParameter(shader,gl.COMPILE_STATUS));
    log.log=gl.getShaderInfoLog(shader)||'';
    if (!log.status) {gl.deleteShader(shader); throw Error(label+': '+(log.log||'shader compilation failed'));}
    return shader;
  }
  function link(vertex,fragment,label) {
    const program=gl.createProgram();
    if (!program) throw Error('WebGL2 program allocation failed: '+label);
    gl.attachShader(program,vertex); gl.attachShader(program,fragment); gl.linkProgram(program);
    const log=compileLog[label]; log.status=Boolean(gl.getProgramParameter(program,gl.LINK_STATUS));
    log.log=gl.getProgramInfoLog(program)||'';
    if (!log.status) {gl.deleteProgram(program); throw Error(label+': '+(log.log||'program link failed'));}
    return program;
  }
  function uniforms(program,points) {
    const out={view:gl.getUniformLocation(program,'u_view'),geometry:gl.getUniformLocation(program,'u_geometry[0]'),timing:gl.getUniformLocation(program,'u_timing[0]'),colors:gl.getUniformLocation(program,'u_colors[0]'),clock:gl.getUniformLocation(program,'u_clock'),gain:gl.getUniformLocation(program,'u_gain'),light:gl.getUniformLocation(program,'u_light'),style:gl.getUniformLocation(program,'u_style')};
    if (points) {
      out.count=gl.getUniformLocation(program,'u_lines');out.segments=gl.getUniformLocation(program,'u_segments');
    } else out.ranges=gl.getUniformLocation(program,'u_ranges[0]');
    if (Object.values(out).some(value=>value===null)) throw Error('A required approved contour WebGL2 uniform is unavailable');
    return out;
  }
  try {
    gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});
    if (!gl) throw Error('WebGL2 is unavailable or this canvas already owns another context');
    if (gl.isContextLost()) throw Error('WebGL2 context is already lost');
    const attributes=gl.getContextAttributes();
    if (!attributes?.alpha || !attributes?.premultipliedAlpha) throw Error('A transparent premultiplied WebGL2 buffer is required');
    pointVertex=compile(gl.VERTEX_SHADER,kind==='topology'?TOPOLOGY_WATER_VERTEX_SHADER:APPROVED_CONTOUR_VERTEX_SHADER,'pointVertex');
    pointFragment=compile(gl.FRAGMENT_SHADER,kind==='topology'?TOPOLOGY_WATER_FRAGMENT_SHADER:APPROVED_CONTOUR_FRAGMENT_SHADER,'pointFragment');
    pointProgram=link(pointVertex,pointFragment,'pointLink');
    fieldVertex=compile(gl.VERTEX_SHADER,APPROVED_ROOT_VERTEX_SHADER,'fieldVertex');
    fieldFragment=compile(gl.FRAGMENT_SHADER,kind==='topology'?TOPOLOGY_WATER_ROOT_FRAGMENT_SHADER:APPROVED_ROOT_FRAGMENT_SHADER,'fieldFragment');
    fieldProgram=link(fieldVertex,fieldFragment,'fieldLink');
    pointUniforms=uniforms(pointProgram,true); fieldUniforms=uniforms(fieldProgram,false);
    vao=gl.createVertexArray(); if (!vao) throw Error('WebGL2 vertex array allocation failed');
    const pointRange=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    maxPointSize=pointRange && Number.isFinite(pointRange[1]) ? Math.max(1,pointRange[1]) : 1;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0,0,0,0);
    if (gl.isContextLost()) throw Error('WebGL2 context lost during initialization');
    resourceBuilds=1; available=true; reason='ready';
  } catch (error) {
    available=false; reason=String(error?.message??error); contextLost=Boolean(gl?.isContextLost?.());
    try {clearCanvas(); releaseResources();} catch {releaseResources();}
    // Defer initial failure so a host can finish assigning its painter first.
    if (typeof globalThis.queueMicrotask==='function') globalThis.queueMicrotask(notify);
    else Promise.resolve().then(notify);
  }

  function configure(patch={}) {
    if (disposed) return false;
    const nextTone=patch.tone??tone, nextIntensity=patch.intensity??intensity, next={...colors};
    if (nextTone!=='dark' && nextTone!=='light') throw TypeError('Unknown approved contour tone');
    if (!Object.hasOwn(PROFILES,nextIntensity)) throw TypeError('Unknown approved contour intensity');
    if (patch.colors!==undefined) {
      if (!patch.colors || typeof patch.colors!=='object') throw TypeError('Approved contour colours must be an object');
      for (let i=0;i<3;i++) if (Object.hasOwn(patch.colors,HAND_NAMES[i])) next[HAND_NAMES[i]]=normalizedColor(patch.colors[HAND_NAMES[i]]);
    }
    const changed=!configured || tone!==nextTone || intensity!==nextIntensity || HAND_NAMES.some(hand=>next[hand]!==colors[hand]);
    colors=next; tone=nextTone; intensity=nextIntensity;
    for (let i=0;i<3;i++) {
      const packed=parseInt(colors[HAND_NAMES[i]].slice(1),16), at=i*3;
      rgb[at]=((packed>>>16)&255)/255; rgb[at+1]=((packed>>>8)&255)/255; rgb[at+2]=(packed&255)/255;
    }
    configured=true; return changed;
  }
  function upload(program,uniform,width,height,time,profile) {
    gl.useProgram(program);
    gl.uniform2f(uniform.view,width,height); gl.uniform4fv(uniform.geometry,geometry);
    gl.uniform4fv(uniform.timing,timing); gl.uniform3fv(uniform.colors,rgb);
    gl.uniform1f(uniform.clock,time); gl.uniform1f(uniform.gain,profile.gain); gl.uniform1f(uniform.light,tone==='light'?1:0);gl.uniform1i(uniform.style,kind==='topology'?0:1);
  }
  function include(x0,y0,x1,y1,width,height) {
    x0=Math.max(0,x0); y0=Math.max(0,y0); x1=Math.min(width,x1); y1=Math.min(height,y1);
    if (x1<=x0 || y1<=y0) return;
    bounds[0]=Math.min(bounds[0],x0); bounds[1]=Math.min(bounds[1],y0);
    bounds[2]=Math.max(bounds[2],x1); bounds[3]=Math.max(bounds[3],y1);
  }
  function paint(_context,time,records,indices,count,viewport) {
    clearCounts();
    if (!available || disposed) return result;
    if (gl.isContextLost()) {contextLost=true; unavailable('WebGL2 context lost before approved contour paint'); return result;}
    if (!configured) configure();
    if (!Number.isFinite(time) || !Number.isFinite(viewport?.width) || !Number.isFinite(viewport?.height) || viewport.width<=0 || viewport.height<=0) {
      clearCanvas(); return result;
    }
    paintCalls++;
    pixelRatio=Math.min(2,Math.max(.5,Number.isFinite(viewport.dpr)&&viewport.dpr>0?viewport.dpr:1));
    const width=viewport.width, height=viewport.height, w=Math.max(1,Math.round(width*pixelRatio)), h=Math.max(1,Math.round(height*pixelRatio));
    if (canvas.width!==w) canvas.width=w; if (canvas.height!==h) canvas.height=h;
    drawWidth=w; drawHeight=h; gl.viewport(0,0,w,h); clearCanvas();
    selected.fill(-1); sourceCounts.fill(0); seen.fill(0);
    let ordered=0, pitchCount=0;
    const inputCount=Math.min(128,Math.max(0,Number.isFinite(count)?Math.floor(count):0));
    for (let i=0;i<inputCount;i++) {
      const slot=indices?.[i];
      if (!Number.isInteger(slot) || slot<0 || slot>=128 || seen[slot]) continue;
      seen[slot]=1; const record=records?.[slot]; if (!validRecord(record,time)) continue;
      let at=ordered;
      while (at>0 && newer(record,records[order[at-1]],time)) {order[at]=order[at-1];at--;}
      order[at]=slot; ordered++;
    }
    for (let i=0;i<ordered && pitchCount<8;i++) {
      const pitch=records[order[i]].pitch-21;
      if (selected[pitch]<0) {selected[pitch]=pitchCount; pitches[pitchCount++]=pitch;}
    }
    for (let i=0;i<ordered;i++) {
      const slot=order[i], key=selected[records[slot].pitch-21];
      if (key<0 || sourceCounts[key]>=4) {result.omittedRecords++;continue;}
      slots[key*4+sourceCounts[key]++]=slot;
    }
    if (!pitchCount) return result;
    geometry.fill(0); timing.fill(0); ranges.fill(0);
    const profile=STYLE_PROFILES[kind][intensity];
    bounds[0]=bounds[1]=Infinity; bounds[2]=bounds[3]=-Infinity;
    let sourceCount=0;
    for (let key=0;key<pitchCount;key++) {
      const n=sourceCounts[key]; ranges[key*2]=sourceCount; ranges[key*2+1]=n;
      let contact=0;
      for (let s=0;s<n;s++) {
        const record=records[slots[key*4+s]], at=sourceCount*4, age=time-record.paintStart;
        const releaseKnown=Number.isFinite(record.paintEnd) && time>=record.paintEnd;
        const stop=releaseKnown?record.paintEnd-record.paintStart:age;
        const widthCss=Math.min(FLOW_DUST_LIMITS.maxKeyWidth,Math.max(2,record.width));
        const serial=Number.isFinite(record.serial)?Math.floor(record.serial):Math.floor(record.paintStart*1000);
        geometry[at]=record.x; geometry[at+1]=record.y; geometry[at+2]=widthCss;
        geometry[at+3]=1+(hash32((serial^Math.imul(record.pitch,73856093))>>>0)&65535);
        timing[at]=age; timing[at+1]=stop;
        const raw=Number.isFinite(record.velocity)?record.velocity:.72;
        timing[at+2]=.53+.47*Math.sqrt(clamp(raw>1?raw/127:raw));
        timing[at+3]=handRole(record.hand);
        const released=Math.max(0,age-stop);
        contact=Math.max(contact,(1-Math.exp(-age/.018))*Math.exp(-released/(kind==='topology'?.10:.075))*timing[at+2]);

        const radius=kind==='topology'?170+widthCss*1.6+54+3:108;
        include(record.x-radius,record.y-(kind==='topology'?190:130),record.x+radius,record.y+42,width,height);
        sourceCount++;
      }
      if (contact>.006) result.contacts++;
    }
    gl.bindVertexArray(vao);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
    upload(pointProgram,pointUniforms,width,height,time,profile);
    gl.uniform1i(pointUniforms.count,profile.lines);gl.uniform1i(pointUniforms.segments,profile.segments);
    result.contours=sourceCount*profile.lines;result.submittedVertices=result.contours*profile.segments*6;
    gl.drawArraysInstanced(gl.TRIANGLES,0,profile.segments*6,result.contours);result.drawCalls++;
    upload(fieldProgram,fieldUniforms,width,height,time,profile);
    gl.uniform2iv(fieldUniforms.ranges,ranges);gl.drawArraysInstanced(gl.TRIANGLES,0,6,pitchCount);result.drawCalls++;
    gl.bindVertexArray(null);
    result.active=pitchCount; result.sourceWindows=sourceCount;
    result.plumes=0; result.fields=pitchCount;
    if (!Number.isFinite(bounds[0])) bounds.fill(0);
    return result;
  }
  function reset() {
    if (disposed) return;
    clearCanvas(); geometry.fill(0); timing.fill(0); ranges.fill(0); clearCounts();
  }
  function dispose() {
    if (disposed) return;
    clearCanvas(); disposed=true; available=false; reason='disposed';
    canvas.removeEventListener?.('webglcontextlost',lostHandler,false);
    canvas.removeEventListener?.('webglcontextrestored',restoredHandler,false);
    releaseResources(); geometry.fill(0); timing.fill(0); ranges.fill(0); clearCounts();
  }
  function getDiagnostics() {
    return {
      available,reason,disposed,contextLost,configured,backend:'webgl2',directCanvas:true,
      metricKind:'fields',style:kind,
      counts:{active:result.active,particles:0,contacts:result.contacts,fields:result.fields,sourceWindows:result.sourceWindows,contours:result.contours,submittedVertices:result.submittedVertices,drawCalls:result.drawCalls,omittedRecords:result.omittedRecords},
      compileLog:JSON.parse(JSON.stringify(compileLog)),
      shaderLog:Object.entries(compileLog).map(([label,value])=>label+': '+(value.status===null?'not compiled':value.status?'OK':'FAILED')+(value.log?'\n'+value.log:'')).join('\n'),
      resources:{programs:(pointProgram?1:0)+(fieldProgram?1:0),shaders:(pointVertex?1:0)+(pointFragment?1:0)+(fieldVertex?1:0)+(fieldFragment?1:0),vertexArrays:vao?1:0,buffers:0,textures:0,framebuffers:0},
      resourceBuilds,paintCalls,clearCalls,perFrameResourceCreation:0,
      privateSourceBytes:geometry.byteLength+timing.byteLength+ranges.byteLength+slots.byteLength,
      limits:FLOW_DUST_LIMITS,budget:8,capacity:8,tone,intensity,colors:{...colors,both:'left on the left, right on the right; no averaged third colour'},
      contoursPerSource:STYLE_PROFILES[kind][intensity].lines,segmentsPerContour:STYLE_PROFILES[kind][intensity].segments,pixelRatio,drawingBuffer:[drawWidth,drawHeight],
      drawingBufferRgbaBytesEstimate:drawWidth*drawHeight*4,
      submittedGeometryMayIncludeViewportClippedContours:true,conservativeBounds:true,
      alpha:'premultiplied output; ONE / ONE_MINUS_SRC_ALPHA',
      sourceTiming:'birth cutoff is min(current age, known release age); a future end and Infinity are identical before release',
      noAudioOrOwnedRaf:true,noAutomaticRestore:true,
      material:kind==='topology'?'07 water-flow v3: local saturated cyan/blue/violet liquid thickness, hard reflection patches, blue-to-violet/pearl/gold main folds and clear interior windows; 3-5 bounded continuous surfaces, analytic transparency without scene refraction':'09 v3 event-seeded silver filaments: 2-to-budget visible procedural Bezier/S groups, varied lean/span/rise/crossing and broken-core lengths, stable per source serial with gentle breathing; original negative root and thin silver layers, no particle spray',
      acceptance:'Approved source images inspected; first implementation requires actual GL, image and real-song validation by root',
    };
  }
  clearCounts();
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>available,getDiagnostics});
}

const TOPOLOGY_WAVE_PROFILE=Object.freeze({createPainter:options=>createApprovedPainter(options,'topology'),effect:'topology-wave',capacity:8,budgets:Object.freeze({soft:8,radiant:8,bloom:8}),tailSeconds:2.4,previewSeconds:1.15,directCanvas:true,metricKind:'fields'});
const GRAVITY_LENS_PROFILE=Object.freeze({createPainter:options=>createApprovedPainter(options,'gravity'),effect:'gravity-lens',capacity:8,budgets:Object.freeze({soft:8,radiant:8,bloom:8}),tailSeconds:2.4,previewSeconds:1.15,directCanvas:true,metricKind:'fields'});

return {TOPOLOGY_WAVE_PROFILE,GRAVITY_LENS_PROFILE};})();
const {ANALOG_AFTERIMAGE_PROFILE}=(()=>{/** 10 磁带余像 v2: bounded, analytic near-key scans with light-ground contrast.
 * The host owns RAF, clear/resize, visibility and reduced motion. This painter
 * owns no canvas, audio, layout, storage, timers or animation loop.
 */
const ANALOG_LIMITS=Object.freeze({keys:8,records:128,sourcesPerKey:3,tailSeconds:.9,previewSeconds:.42,maxRise:60});
const KEYS=8,RECORDS=128,SOURCES=3,TAIL=.9,TAU=Math.PI*2;
const DEFAULT_COLORS=Object.freeze({left:'#286d70',right:'#c35b3e',unknown:'#806382'});
const LEVELS=Object.freeze({soft:Object.freeze({lines:4,gain:.68,width:.82}),radiant:Object.freeze({lines:6,gain:1,width:1}),bloom:Object.freeze({lines:8,gain:1.14,width:1.13})});
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
function color(value){if(typeof value!=='string'||!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value))throw TypeError('Analog colours must be hex');return value.length===4?'#'+value.slice(1).split('').map(c=>c+c).join(''):value;}
function valid(r,time){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(r.paintEnd===Infinity||Number.isFinite(r.paintEnd))&&r.paintEnd>=r.paintStart&&time>=r.paintStart&&time-r.paintEnd<TAIL;}

function createAnalogPainter(){
  let intensity='radiant',tone='light',disposed=false,configured=false,paintCalls=0,totalDrawCalls=0,reason='ready';
  let colors={...DEFAULT_COLORS};
  const bounds=new Float64Array(4),latest=new Float64Array(88),held=new Uint8Array(88),chosen=new Uint8Array(88),pitches=new Int16Array(KEYS);
  const validSlots=new Uint16Array(RECORDS),seenInput=new Uint8Array(RECORDS),sourceSlots=new Int16Array(SOURCES),sourceStarts=new Float64Array(SOURCES);
  const result={available:true,active:0,contacts:0,plumes:0,sourceWindows:0,omittedRecords:0,drawCalls:0,mist:0,newEmissions:0,omittedBirths:0,bounds};
  const counts={fields:0,sourceWindows:0,scanLines:0,keyEchoes:0,rootMarks:0,omittedRecords:0,drawCalls:0};
  function clearResult(available=!disposed){result.available=available;result.active=result.contacts=result.plumes=result.sourceWindows=result.omittedRecords=result.drawCalls=result.mist=result.newEmissions=result.omittedBirths=0;bounds.fill(0);counts.fields=counts.sourceWindows=counts.scanLines=counts.keyEchoes=counts.rootMarks=counts.omittedRecords=counts.drawCalls=0;}
  function configure(patch={}){
    if(disposed)return false;
    const nextIntensity=patch.intensity??intensity,nextTone=patch.tone??tone;
    if(!Object.hasOwn(LEVELS,nextIntensity))throw TypeError('Unknown analog intensity');
    if(nextTone!=='light'&&nextTone!=='dark')throw TypeError('Unknown analog tone');
    const next={...colors};if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Analog colours must be an object');for(const hand of ['left','right','unknown'])if(Object.hasOwn(patch.colors,hand))next[hand]=color(patch.colors[hand]);}
    intensity=nextIntensity;tone=nextTone;colors=next;configured=true;return true;
  }
  function line(ctx,x1,y1,x2,y2,style,alpha,width=1){if(alpha<.002)return;ctx.globalAlpha=clamp(alpha);ctx.strokeStyle=style;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();result.drawCalls++;}
  function rectangle(ctx,x,y,w,h,style,alpha){if(alpha<.002)return;ctx.globalAlpha=clamp(alpha);ctx.fillStyle=style;ctx.fillRect(x,y,w,h);result.drawCalls++;}
  function oval(ctx,x,y,rx,ry,style,alpha){if(alpha<.002)return;ctx.globalAlpha=clamp(alpha);ctx.fillStyle=style;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fill();result.drawCalls++;}
  function sampleSource(ctx,r,time,hand,drawRoot){
    const level=LEVELS[intensity],age=time-r.paintStart,ended=time>=r.paintEnd;
    const release=ended?time-r.paintEnd:0,relax=ended?clamp(1-release/TAIL)*Math.exp(-release/.3):1;
    if(relax<=.001)return false;
    const width=clamp(r.width,8,78),x=r.x,y=r.y,seed=(r.serial??r.pitch)*73+r.pitch*911;
    const ink=hand===0?colors.left:hand===1?colors.right:colors.unknown;
    const light=tone==='light'?'#fffce9':'#fff5df';
    const rise=clamp(width*1.4,28,57),rate=16,cutoff=Math.min(age,r.paintEnd-r.paintStart);
    const newest=Math.floor((cutoff+1e-8)*rate),first=Math.max(0,newest-level.lines+1);
    let any=false;
    // A scan is born only at or before the real release. Existing scans travel
    // through their remaining short lives; a future release changes nothing.
    for(let birth=first;birth<=newest;birth++){
      const scanAge=age-birth/rate,noise=hash(seed+birth*17),life=.29+noise*.15;
      if(scanAge<0||scanAge>=life)continue;
      const progress=scanAge/life,fade=Math.pow(1-progress,1.15),sy=y-3-progress*rise;
      const offset=(hash(seed+birth*31)-.5)*width*.45+Math.sin(progress*TAU+noise*TAU)*1.6;
      const span=width*(.85+hash(seed+birth*47)*1.9)*level.width*(1+progress*.19);
      const alpha=fade*(.7+noise*.22)*level.gain;
      // The coloured under-stroke supplies contrast on cream; a shorter white
      // filament sits off-register above it instead of washing out the field.
      line(ctx,x+offset-span*.5,sy+.65,x+offset+span*.5,sy+.65,ink,alpha*.83,1.25+noise*.35);
      line(ctx,x+offset-span*.43+1,sy-.45,x+offset+span*.43+1,sy-.45,light,alpha*.95,.9+noise*.35);
      if(birth%3===0)line(ctx,x+offset-span*.25-2,sy+2.1,x+offset+span*.33-2,sy+2.1,ink,alpha*.43,.75);
      counts.scanLines++;any=true;
    }
    if(drawRoot){
      const attack=Math.exp(-age/.1),pulse=.9+.07*Math.sin(age*12),root=clamp((.7+attack*.35)*pulse*relax*level.gain);
      const jitter=Math.sin(age*17+hash(seed)*TAU)*.7;
      // Three tiny nested colour ovals create a local light envelope without
      // blur filters, sprites, a broad curtain or any new resource ownership.
      oval(ctx,x,y-1,width*.88,7.5,ink,root*.075);
      oval(ctx,x,y-1,width*.67,4.7,ink,root*.12);
      oval(ctx,x,y-1,width*.43,2.8,light,root*.34);
      line(ctx,x-width*.7+jitter,y+.55,x+width*.7+jitter,y+.55,ink,root*.9,4.2);
      line(ctx,x-width*.53,y-1.15,x+width*.53,y-1.15,light,root,2.05);
      line(ctx,x-width*.33-1.4,y+2.3,x+width*.39-1.4,y+2.3,light,root*.82,.95);
      rectangle(ctx,x-width*.17,y-3.8,width*.34,4.1,light,root);
      counts.rootMarks++;result.contacts++;any=true;
      // Small offset strokes on the key face read as a print/exposure echo,
      // rather than a vertical beam or a large translucent rectangle.
      for(let echo=0;echo<3;echo++){
        const ey=y+5+echo*7.2,offset=(echo%2?1:-1)*(1.1+attack*1.2);
        line(ctx,x-width*.36+offset,ey,x+width*.36+offset,ey,ink,root*(.28-echo*.06),1);
        line(ctx,x-width*.22-offset,ey+1,x+width*.28-offset,ey+1,light,root*(.44-echo*.095),.9);counts.keyEchoes++;
      }
      line(ctx,x-width*.08+jitter,y+2,x-width*.08+jitter,y+25,light,root*.38,1.1);
    }
    return any;
  }
  function paint(ctx,time,records,indices,count,viewport){
    clearResult();paintCalls++;
    if(disposed)return result;
    if(!ctx||typeof ctx.save!=='function'){reason='Canvas2D context unavailable';result.available=false;return result;}
    if(!Number.isFinite(time)||!records||!indices||!Number.isFinite(count))return result;
    if(!configured)configure();latest.fill(-Infinity);held.fill(0);chosen.fill(0);pitches.fill(-1);seenInput.fill(0);
    let validCount=0;
    for(let i=0;i<Math.min(RECORDS,Math.max(0,Math.floor(count)));i++){
      const slot=indices[i],r=records[slot];if(!Number.isInteger(slot)||slot<0||slot>=RECORDS||seenInput[slot]||!valid(r,time))continue;seenInput[slot]=1;
      validSlots[validCount++]=slot;const p=r.pitch-21;latest[p]=Math.max(latest[p],r.paintStart);if(time<r.paintEnd)held[p]=1;
    }
    let keyCount=0;
    for(let n=0;n<KEYS;n++){
      let best=-1;for(let p=0;p<88;p++)if(!chosen[p]&&latest[p]>-Infinity&&(best<0||held[p]>held[best]||held[p]===held[best]&&latest[p]>latest[best]))best=p;
      if(best<0)break;chosen[best]=1;pitches[keyCount++]=best+21;
    }
    let haveBounds=false;
    ctx.save();ctx.globalCompositeOperation='source-over';ctx.lineCap='butt';
    for(let key=0;key<keyCount;key++){
      const pitch=pitches[key];sourceSlots.fill(-1);sourceStarts.fill(-Infinity);
      for(let i=0;i<validCount;i++){
        const slot=validSlots[i],r=records[slot];if(r.pitch!==pitch)continue;
        for(let source=0;source<SOURCES;source++)if(r.paintStart>sourceStarts[source]||r.paintStart===sourceStarts[source]&&slot>sourceSlots[source]){
          for(let move=SOURCES-1;move>source;move--){sourceSlots[move]=sourceSlots[move-1];sourceStarts[move]=sourceStarts[move-1];}
          sourceSlots[source]=slot;sourceStarts[source]=r.paintStart;break;
        }
      }
      let fieldDrawn=false;
      for(let source=0;source<SOURCES&&sourceSlots[source]>=0;source++){
        const r=records[sourceSlots[source]],before=result.drawCalls;
        if(r.hand===3){
          const reach=clamp(r.width,8,78)*2.4;
          ctx.save();ctx.beginPath();ctx.rect(r.x-reach,r.y-64,reach,95);ctx.clip();sampleSource(ctx,r,time,0,source===0);ctx.restore();
          ctx.save();ctx.beginPath();ctx.rect(r.x,r.y-64,reach,95);ctx.clip();sampleSource(ctx,r,time,1,source===0);ctx.restore();
          if(source===0)result.contacts=Math.max(0,result.contacts-1);
        }else sampleSource(ctx,r,time,r.hand===0||r.hand===1?r.hand:2,source===0);
        result.sourceWindows++;
        if(result.drawCalls>before){
          fieldDrawn=true;const reach=clamp(r.width,8,78)*2.4,x0=r.x-reach,x1=r.x+reach,y0=r.y-64,y1=r.y+31;
          if(!haveBounds){bounds[0]=x0;bounds[1]=y0;bounds[2]=x1;bounds[3]=y1;haveBounds=true;}
          else{bounds[0]=Math.min(bounds[0],x0);bounds[1]=Math.min(bounds[1],y0);bounds[2]=Math.max(bounds[2],x1);bounds[3]=Math.max(bounds[3],y1);}
        }
      }
      if(fieldDrawn)result.active++;
    }
    ctx.restore();
    result.omittedRecords=Math.max(0,validCount-result.sourceWindows);counts.fields=result.active;counts.sourceWindows=result.sourceWindows;counts.omittedRecords=result.omittedRecords;counts.drawCalls=result.drawCalls;totalDrawCalls+=result.drawCalls;
    return result;
  }
  function reset(){clearResult();reason=disposed?'disposed':'ready';}
  function dispose(){if(disposed)return;disposed=true;clearResult(false);reason='disposed';}
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>!disposed,getDiagnostics:()=>({available:!disposed,reason,backend:'canvas2d',effect:'scan-afterimage',disposed,configured,intensity,tone,colors:{...colors,both:'left/right split; never averaged'},limits:ANALOG_LIMITS,counts:{...counts},paintCalls,totalDrawCalls,spriteCanvases:0,perFrameResourceCreation:0,noAudioOrOwnedRaf:true,resources:{programs:0,shaders:0,buffers:0,textures:0,framebuffers:0,vertexArrays:0},sourceTiming:'birth cutoff=min(age,known release age); after release existing short scan matter relaxes; no future-release look change'})});
}
const ANALOG_AFTERIMAGE_PROFILE=Object.freeze({createPainter:createAnalogPainter,effect:'scan-afterimage',capacity:8,budgets:Object.freeze({soft:8,radiant:8,bloom:8}),tailSeconds:TAIL,previewSeconds:.42,directCanvas:false,metricKind:'fields'});

return {ANALOG_AFTERIMAGE_PROFILE};})();
const {MOONTIDE_B3_PROFILE}=(()=>{/** B3.2 · 月潮流光. Separated streams / short fold edges / off-stream glints.
 * Three GPU batches: open folded ribbons, bounded glints/droplet rims and roots.
 * The borrowed Q1 shell supplies only bounded source selection and lifecycle.
 * No textures, simulation buffers, audio, geometry reads or owned RAF.
 */
const FLOW_DUST_LIMITS = Object.freeze({
  records: 128, keys: 8, sourcesPerKey: 4, particlesPerSource: 64, strandsPerSource: 18, segmentsPerStrand: 48,
  maxDpr: 2, maxKeyWidth: 96, tailSeconds: 2.8, previewSeconds: 1.65,
});
const FLOW_DUST_BUDGETS = Object.freeze({soft:32,radiant:48,bloom:64});
const MOONTIDE_B3_REVISION = 'b3.2-separated-streams';
const DEFAULTS = Object.freeze({left:'#71d3e1', right:'#e0b477', unknown:'#b39ae0'});
const PROFILES = Object.freeze({
  soft: Object.freeze({particles:FLOW_DUST_BUDGETS.soft, strands:12, gain:.82, size:.94}),
  radiant: Object.freeze({particles:FLOW_DUST_BUDGETS.radiant, strands:16, gain:1, size:1}),
  bloom: Object.freeze({particles:FLOW_DUST_BUDGETS.bloom, strands:18, gain:1.10, size:1.04}),
});
const HAND_NAMES = Object.freeze(['left','right','unknown']);
const clamp = value => Math.max(0, Math.min(1, value));
function hash32(value) {
  value = Math.imul(value ^ (value >>> 16), 0x7feb352d);
  value = Math.imul(value ^ (value >>> 15), 0x846ca68b);
  return (value ^ (value >>> 16)) >>> 0;
}
const random24 = value => (hash32(value) & 0xffffff) / 16777216;
function normalizedColor(value) {
  if (typeof value !== 'string' || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    throw TypeError('Flow dust colours must be #rgb or #rrggbb');
  }
  return (value.length === 4 ? '#' + value.slice(1).split('').map(c => c+c).join('') : value).toLowerCase();
}
const handRole = value => value === 0 || value === 1 || value === 3 ? value : 2;
function validRecord(record, time) {
  return record && Number.isInteger(record.pitch) && record.pitch >= 21 && record.pitch <= 108 &&
    Number.isFinite(record.x) && Number.isFinite(record.y) && Number.isFinite(record.width) && record.width > 0 &&
    Number.isFinite(record.paintStart) && (record.paintEnd === Infinity || Number.isFinite(record.paintEnd)) &&
    record.paintEnd >= record.paintStart && time >= record.paintStart && time-record.paintEnd < FLOW_DUST_LIMITS.tailSeconds;
}
function newer(a, b, time) {
  const aHeld = time < a.paintEnd, bHeld = time < b.paintEnd;
  if (aHeld !== bHeld) return aHeld;
  if (a.paintStart !== b.paintStart) return a.paintStart > b.paintStart;
  return (Number.isFinite(a.serial) ? a.serial : 0) > (Number.isFinite(b.serial) ? b.serial : 0);
}

const SOURCE_UNIFORMS = `
uniform vec2 u_view;
uniform vec4 u_geometry[32]; // CSS centre x, strike y, physical width, exact integer seed
uniform vec4 u_timing[32];   // age, last permitted birth age, velocity envelope, hand
uniform vec3 u_colors[3];
uniform float u_clock;
uniform float u_gain;
uniform float u_light;
vec3 handColor(int role, float side) {
  if (role == 3) return side < 0. ? u_colors[0] : u_colors[1];
  return u_colors[clamp(role, 0, 2)];
}

uint hash32(uint n) {
  n=(n^(n>>16u))*0x7feb352du;n=(n^(n>>15u))*0x846ca68bu;return n^(n>>16u);
}
float rnd(uint n){return float(hash32(n)&0xffffffu)/16777216.;}
// All above-key marks share this scale: a 230px main flow on a full stage,
// reduced as a whole when a preview has less headroom. The 248px envelope
// includes the strip normal offsets and the largest supporting droplet rim.
float moonScale(vec4 geo){return min(1.,max(0.,geo.y-10.)/248.);}
vec2 streamWindow(int lane,vec4 geo){
  uint seed=uint(geo.w);
  if(lane==2)return vec2(.065+.055*rnd(seed+211u),.61+.075*rnd(seed+213u));
  if(lane==3)return vec2(.30+.085*rnd(seed+217u),.955+.035*rnd(seed+219u));
  return vec2(0.,1.);
}
vec2 foldMarks(vec4 geo){return vec2(.235+.065*rnd(uint(geo.w)+227u),.445+.075*rnd(uint(geo.w)+229u));}
// One main S with seeded turning heights. A low, inward-breaking flow ends
// separately; the upper companion opens later on the opposite side. Their
// windows are not copies of a whole S, and adjacent keys do not share a waist.
vec3 moonCurve(float u,vec4 geo,uint strand){
  int lane=int(strand%4u);
  float bundle=lane%2==0?-1.:1.;
  float phase=rnd(uint(geo.w)+193u)*6.283185;
  float direction=rnd(uint(geo.w)+117u)<.5?-1.:1.;
  float wobble=.075*sin(u_clock*.30+phase);
  float frequency=5.65+.95*rnd(uint(geo.w)+109u);
  float skew=(rnd(uint(geo.w)+131u)-.5)*.18;
  float warped=u+skew*sin(3.141593*u),dWarp=1.+skew*3.141593*cos(3.141593*u);
  float a=frequency*warped+wobble,grow=sqrt(max(u,.00001));
  float amplitude=54.+geo.z*.42,lean=(rnd(uint(geo.w)+137u)-.5)*12.;
  float core=direction*amplitude*grow*(sin(a)-sin(wobble))+lean*u;
  float dCore=direction*amplitude*(.5/max(grow,.003)*(sin(a)-sin(wobble))+grow*frequency*dWarp*cos(a))+lean;
  float braidPhase=u*4.1+phase+u_clock*.18;
  float envelope=max(0.,sin(3.141593*u)),side=(geo.z*.085+1.2)*bundle;
  float braid=side*envelope*cos(braidPhase);
  float dBraid=side*(3.141593*cos(3.141593*u)*cos(braidPhase)-envelope*4.1*sin(braidPhase));
  float branch=0.,dBranch=0.;
  if(lane>=2){
    vec2 window=streamWindow(lane,geo);
    float t=clamp((u-window.x)/(window.y-window.x),0.,1.),s=max(0.,sin(3.141593*t));
    float signBranch=lane==2?-direction:direction;
    float amplitudeBranch=lane==2?32.+8.*rnd(uint(geo.w)+233u):34.+8.*rnd(uint(geo.w)+239u);
    branch=signBranch*(amplitudeBranch*pow(s,1.1)+2.*sin(t*15.707965)*s*s);
    if(u>window.x&&u<window.y){
      dBranch=signBranch*(amplitudeBranch*1.1*3.141593*pow(max(s,.0001),.1)*cos(3.141593*t)+2.*(15.707965*cos(t*15.707965)*s*s+sin(t*15.707965)*2.*s*3.141593*cos(3.141593*t)))/(window.y-window.x);
    }
  }
  float scale=moonScale(geo);
  // Keep a cluster on its own key on small touch screens. Larger
  // preview keys retain the full arch. The tangent follows the same scale.
  float span = mix(.38,1.,max(smoothstep(430.,970.,u_view.x),smoothstep(13.,30.,geo.z)));
  return vec3((core+braid+branch)*scale*span,230.*scale,(dCore+dBraid+dBranch)*scale*span);
}
`;


const MOONTIDE_THREAD_VERTEX_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform int u_strandsPerSource;
uniform int u_segments;
uniform int u_sourceCount;
uniform float u_size;
out float v_across;
out float v_u;
out vec3 v_hand;
out vec3 v_normal;
out float v_strength;
flat out vec4 v_source;
flat out float v_travel;
flat out float v_phase;
flat out int v_kind;
flat out int v_lane;
flat out vec2 v_window;
flat out vec2 v_marks;
const vec2 CORNERS[6]=vec2[6](vec2(0.,-1.),vec2(1.,-1.),vec2(0.,1.),vec2(0.,1.),vec2(1.,-1.),vec2(1.,1.));
void main(){
  // Layer-major ordering renders all secondary silk before folds and cores.
  int layer=gl_InstanceID/u_sourceCount;
  int source=gl_InstanceID-layer*u_sourceCount;
  int veils=u_strandsPerSource==12?3:4;
  int cores=u_strandsPerSource==18?6:u_strandsPerSource==16?5:4;
  int folds=u_strandsPerSource-veils-cores;
  int kind=layer<veils?2:layer<veils+folds?1:0;
  int localLayer=kind==2?layer:kind==1?layer-veils:layer-veils-folds;
  int segment=gl_VertexID/6;
  vec2 corner=CORNERS[gl_VertexID-segment*6];
  float u=(float(segment)+corner.x)/float(u_segments);
  vec4 geo=u_geometry[source],timing=u_timing[source];
  uint seed=uint(geo.w)*747796405u+uint(layer)*2891336453u;
  int mainFolds=folds-(folds>=7?4:2);
  int lane;
  float ordinal=0.;
  if(kind==2){lane=localLayer<veils-2?localLayer%2:2+localLayer-(veils-2);}
  else if(kind==1){
    lane=localLayer<mainFolds?localLayer%2:2+(localLayer-mainFolds)%2;
    ordinal=localLayer<mainFolds?float(localLayer/2)-float((mainFolds-1)/2)*.5:float((localLayer-mainFolds)/2)-(folds>=7?.5:0.);
  }else{lane=localLayer<2?localLayer:2+(localLayer-2)%2;ordinal=localLayer<2?0.:float((localLayer-2)/2)-.5;}
  int bundle=lane%2;
  vec3 curve=moonCurve(u,geo,uint(lane));
  vec2 normal=normalize(vec2(max(curve.y,.001),curve.z));
  float phase=rnd(uint(geo.w)+193u)*6.283185;
  float twist=phase+u*4.9+u_clock*.22+float(bundle)*1.12;
  float widthGrow=.16+.84*smoothstep(0.,.16,u);
  float width,offset;
  if(kind==0){
    width=.88+.48*rnd(seed+20u);
    offset=ordinal*(3.8+1.4*cos(twist))*sin(3.141593*u);
  }else if(kind==1){
    width=(lane<2?4.6+4.0*rnd(seed+20u):2.2+1.9*rnd(seed+20u))*widthGrow;
    offset=ordinal*(lane<2?3.8:2.4)*sin(3.141593*u);
    twist+=ordinal*.47;
  }else{
    width=(lane<2?9.0+4.5*rnd(seed+20u):4.0+2.3*rnd(seed+20u))*widthGrow;
    offset=0.;
    twist+=float(localLayer)*.28-.35;
  }
  float projection=kind==0?1.:.34+.66*abs(cos(twist));
  float lengthScale=kind==2?.97+.025*rnd(seed+29u):kind==1?.98+.018*rnd(seed+29u):1.;
  float fit=moonScale(geo);
  vec2 css=vec2(geo.x+curve.x,geo.y-curve.y*u*lengthScale)+normal*((offset+corner.y*width*projection*u_size)*fit);
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  float section=twist+corner.y*.29;
  v_normal=vec3(-normal*sin(section),cos(section));
  v_across=corner.y;v_u=u;v_source=timing;v_kind=kind;
  v_lane=lane;v_window=streamWindow(lane,geo);v_marks=foldMarks(geo);
  v_travel=kind==0?.74+.11*rnd(seed+21u):kind==1?.84+.11*rnd(seed+21u):.96+.12*rnd(seed+21u);
  v_phase=rnd(seed+22u)*6.283185;
  v_strength=(.87+.13*rnd(seed+23u))*timing.z*u_gain;
  v_hand=handColor(int(timing.w),curve.x+normal.x*offset);
  v_hand=mix(v_hand,v_hand*.48,u_light);
}
`;
const MOONTIDE_THREAD_FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;
in float v_across;
in float v_u;
in vec3 v_hand;
in vec3 v_normal;
in float v_strength;
flat in vec4 v_source;
flat in float v_travel;
flat in float v_phase;
flat in int v_kind;
flat in int v_lane;
flat in vec2 v_window;
flat in vec2 v_marks;
out vec4 outColor;
void main(){
  float u=v_u,q=abs(v_across),age=v_source.x,released=max(0.,age-v_source.y);
  float frontWidth=v_kind==0?.09:.14;
  float leading=1.-smoothstep(age/v_travel,age/v_travel+frontWidth,u);
  float shift=v_kind==2?.07:v_kind==1?.025:0.;
  float lower=released>0.00001?smoothstep((released+shift)/v_travel-.035,(released+shift)/v_travel+.035,u):1.;
  float tipStart=.76+.055*sin(v_phase);
  float tip=1.-smoothstep(tipStart,.98,u);
  float flow=.5+.5*sin(u*13.-age*3.+v_phase);
  float marks=max(exp(-pow((u-v_marks.x)/.016,2.)),.83*exp(-pow((u-v_marks.y)/.018,2.)));
  float separated=v_lane<2?1.:smoothstep(v_window.x-.035,v_window.x+.025,u)*(1.-smoothstep(v_window.y-.09,v_window.y,u));
  float aa=max(.018,fwidth(v_across)*.55),coverage;
  vec3 colour;
  if(v_kind==0){
    float core=1.-smoothstep(.12,.48+aa,q);
    float foldEdge=v_lane<2?marks:marks*.12;
    float bright=.18+.22*pow(flow,4.)+foldEdge*.92;
    colour=mix(v_hand,vec3(.995,.998,1.),.13+.84*foldEdge);
    coverage=(core*.95+exp(-q*q*4.)*.045)*bright;
  }else{
    vec3 N=normalize(v_normal),L=normalize(vec3(-.22,.38,.90));
    float facing=abs(N.z),lighting=.38+.62*abs(dot(N,L));
    float grazing=pow(1.-facing,1.8);
    // The ridge lies inside the fold, not on a closed leaf-shaped outline.
    float ridge=exp(-pow((q-.67)/.17,2.))*(.25+.75*grazing);
    float softEdge=1.-smoothstep(.73,1.,q);
    float body=pow(max(0.,1.-q*q),1.45);
    float pore=.84+.16*sin(u*47.+v_across*7.+v_phase);
    float opening=.48+.52*smoothstep(-.65,.14,sin(u*9.+v_phase)+.38*sin(v_across*4.-u*5.));
    float bend=marks;
    float spec=pow(abs(dot(N,normalize(vec3(-.28,.21,.937)))),16.);
    spec*=.09+.91*bend;
    if(v_kind==1){
      colour=v_hand*(.88+.12*lighting);
      colour=mix(colour,vec3(.99,.997,1.),min(.82,spec*.78+ridge*.14));
      coverage=(body*(.20+.20*facing)*pore*opening+ridge*.25+body*spec*.20)*softEdge;
    }else{
      float weave=.86+.14*sin(u*62.-age*1.8+v_across*1.2);
      colour=mix(v_hand,vec3(.93,.97,1.),.08+spec*.28);
      coverage=body*(.067+.095*lighting)*weave*opening*softEdge;
    }
  }
  float attack=smoothstep(0.,.018,age);
  float branchStrength=v_lane<2?1.:.76;
  float alpha=min(.91,coverage*leading*lower*tip*attack*v_strength*separated*branchStrength);
  if(alpha<.0008)discard;
  outColor=vec4(colour*alpha,alpha);
}
`;

const FLOW_DUST_POINT_VERTEX_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform int u_particlesPerSource;
uniform float u_dpr;
uniform float u_size;
uniform float u_maxPointSize;
out vec3 v_color;
out vec3 v_tint;
out float v_alpha;
flat out float v_droplet;
void main(){
  int source=gl_VertexID/u_particlesPerSource;
  int p=gl_VertexID-source*u_particlesPerSource;
  vec4 geo=u_geometry[source],timing=u_timing[source];
  uint seed=uint(geo.w)*747796405u+uint(p)*2891336453u;
  int dropCount=u_particlesPerSource>=64?3:u_particlesPerSource>=48?2:1;
  bool droplet=p<dropCount;
  float life=droplet?1.35+.60*rnd(seed+1u):1.10+1.10*rnd(seed+1u);
  float period=droplet?life+.35:life+.12+.22*rnd(seed+2u);
  float phase=droplet?.045+.24*rnd(seed+3u):.002+period*rnd(seed+3u);
  float birth=phase+floor((timing.y-phase)/period)*period;
  float age=timing.x-birth;
  v_alpha=0.;v_color=vec3(0.);v_tint=vec3(0.);v_droplet=droplet?1.:0.;gl_PointSize=1.;gl_Position=vec4(-3.,-3.,0.,1.);
  if(timing.y<phase||age<=0.||age>=life)return;
  float u=age/life;
  int lane=droplet?(p==0?2:p==1?3:0):p%4==0?2+(p/4)%2:p%2;
  vec3 curve=moonCurve(u,geo,uint(lane));
  float fit=moonScale(geo);
  vec2 normal=normalize(vec2(max(curve.y,.001),curve.z));
  float direction=rnd(uint(geo.w)+117u)<.5?-1.:1.;
  float side=lane==2?-direction:lane==3?direction:rnd(seed+31u)<.5?-1.:1.;
  bool outside=droplet||p%3!=0;
  float gap=droplet?(lane>=2?12.+10.*rnd(seed+9u):25.+12.*rnd(seed+9u)):outside?14.+28.*rnd(seed+9u):3.*rnd(seed+9u);
  float drift=gap*pow(max(0.,sin(3.141593*u)),.75)*side*fit;
  vec2 css=vec2(geo.x+curve.x,geo.y-curve.y*u)+normal*drift;
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  float diameter=droplet?3.8+1.2*rnd(seed+10u):1.5+1.8*pow(rnd(seed+10u),8.);
  gl_PointSize=clamp(diameter*fit*u_size*u_dpr,.65,u_maxPointSize);
  float appear=smoothstep(0.,.025,age),fade=1.-smoothstep(.67,1.,u);
  v_alpha=appear*fade*(.64+.30*rnd(seed+11u))*timing.z*u_gain;
  vec3 tint=handColor(int(timing.w),curve.x);
  v_tint=mix(tint,tint*.40,u_light);
  v_color=mix(tint,vec3(.995),.74);
  v_color=mix(v_color,v_color*.57,u_light);
}`;
const FLOW_DUST_POINT_FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec3 v_color;
in vec3 v_tint;
in float v_alpha;
flat in float v_droplet;
out vec4 outColor;
void main(){
  vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);
  if(r>1.||v_alpha<=0.)discard;
  if(v_droplet>.5){
    float radial=sqrt(r),rim=exp(-pow((radial-.68)/.12,2.));
    float glint=exp(-dot(p-vec2(-.25,-.40),p-vec2(-.25,-.40))*34.);
    float crescent=.32+.68*max(0.,dot(normalize(p+vec2(.0001)),normalize(vec2(-.48,-.73))));
    float a=min(.91,(rim*crescent*.82+glint*.63)*v_alpha);
    outColor=vec4(mix(v_tint,v_color,clamp(glint+rim*crescent*.66,0.,1.))*a,a);return;
  }
  float core=1.-smoothstep(.015,.24,r),halo=exp(-r*3.)*(1.-smoothstep(.55,1.,r));
  float a=min(.91,(core*.83+halo*.20)*v_alpha);
  outColor=vec4(mix(v_tint,v_color,core)*a,a);
}`;

const FLOW_DUST_FIELD_VERTEX_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
uniform ivec2 u_ranges[8];
out vec2 v_local;
flat out int v_start;
flat out int v_count;
const vec2 CORNERS[6]=vec2[6](vec2(0.,0.),vec2(1.,0.),vec2(0.,1.),vec2(0.,1.),vec2(1.,0.),vec2(1.,1.));
void main() {
  ivec2 range=u_ranges[gl_InstanceID];
  vec4 geo=u_geometry[range.x];
  vec2 corner=CORNERS[gl_VertexID];
  float halfWidth=geo.z*.80+14.;
  v_local=vec2((corner.x*2.-1.)*halfWidth,mix(-70.,34.,corner.y));
  vec2 css=vec2(geo.x+v_local.x,geo.y-v_local.y);
  gl_Position=vec4(css/u_view*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  v_start=range.x; v_count=range.y;
}`;

const FLOW_DUST_FIELD_FRAGMENT_SHADER = `#version 300 es
precision highp float;
precision highp int;
${SOURCE_UNIFORMS}
in vec2 v_local;
flat in int v_start;
flat in int v_count;
out vec4 outColor;
float hash21(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
void main() {
  vec4 geo=u_geometry[v_start];
  float root=0.; int rootHand=2;
  for (int i=0;i<4;i++) {
    if (i>=v_count) break;
    vec4 source=u_timing[v_start+i];
    float release=max(0.,source.x-source.y);
    float attack=1.-exp(-source.x/.018);
    float contact=attack*exp(-release/.10)*source.z;
    if (contact>root) {root=contact; rootHand=int(source.w);}
  }
  float x=v_local.x, h=v_local.y, w=geo.z;
  float bias=(hash21(vec2(geo.w*.17,9.1))-.5)*w*.11;
  float headWidth=.205+.030*hash21(vec2(geo.w*.31,7.3));
  float headHeight=6.7+1.5*hash21(vec2(geo.w*.23,2.7));
  float headCenter=8.4+1.3*hash21(vec2(geo.w*.19,6.2));
  float core=exp(-pow((x-bias)/max(2.6,w*headWidth),2.)-pow((h-headCenter)/headHeight,2.));
  float heart=exp(-pow((x-bias*.6)/max(1.7,w*.13),2.)-pow((h-headCenter-.4)/3.5,2.));
  float foot=exp(-pow(x/max(3.,w*.25),2.)-pow((h-1.5)/3.3,2.));
  float halo=exp(-pow(x/max(4.,w*.58),2.)-pow((h-8.)/13.2,2.));
  float breathe=1.+.025*sin(u_clock*1.2+geo.w*.071);
  // Soft saturation avoids a clipped, square-looking white plateau.
  float rootEnergy=(core*1.08+heart*.73+foot*.85+halo*.35)*root*u_gain*breathe;
  float rootAlpha=1.-exp(-rootEnergy*1.65);
  vec3 tint=handColor(rootHand,x);
  vec3 rootColor=mix(tint,vec3(.982,.993,1.),clamp(core*.88+heart*.57+foot*.71,0.,.99));
  rootColor=mix(rootColor,mix(rootColor,vec3(.10,.23,.29),.42)*(1.-core*.08),u_light*(1.-heart));
  // Only the white strike, its local hand-colour halo and key reflection.
  // Upper volume comes from the separate open folded material batch.
  float edgeX=1.-smoothstep(w*.63+5.,w*.80+13.,abs(x));
  float edgeY=1.-smoothstep(27.,33.,h);
  float reflection=exp(-pow(x/max(2.,w*.32),2.))*exp(h/25.)*smoothstep(-70.,-58.,h)*(1.-smoothstep(-1.5,1.,h))*root*.52;
  float halfWidth=w*.80+14.;
  // Every edge of the actual drawing quad reaches exactly zero alpha,
  // including reflection tails; no opaque rectangle may mask the keyboard.
  float quadFade=(1.-smoothstep(halfWidth-6.,halfWidth,abs(x)))*smoothstep(-70.,-59.,h)*(1.-smoothstep(27.,34.,h));
  float rawAlpha=rootAlpha*edgeX*edgeY+reflection;
  float alpha=min(.985,rawAlpha)*quadFade;
  outColor=vec4(mix(rootColor,tint,reflection/max(.001,rawAlpha)*.25)*alpha,alpha);
}`;

function createFlowDustPainter({canvas,onUnavailable}={}) {
  if (!canvas || typeof canvas.getContext !== 'function') throw TypeError('A dedicated transparent WebGL2 canvas is required');
  if (onUnavailable !== undefined && typeof onUnavailable !== 'function') throw TypeError('onUnavailable must be a function');
  let gl=null, vao=null, pointProgram=null, fieldProgram=null, threadProgram=null;
  let pointVertex=null, pointFragment=null, fieldVertex=null, fieldFragment=null, threadVertex=null, threadFragment=null;
  let pointUniforms=null, fieldUniforms=null, threadUniforms=null, available=false, disposed=false, contextLost=false;
  let reason='initializing', lastNotice='', tone='dark', intensity='radiant', configured=false;
  let colors={...DEFAULTS}, pixelRatio=1, drawWidth=0, drawHeight=0, maxPointSize=1;
  let paintCalls=0, resourceBuilds=0, clearCalls=0;
  const geometry=new Float32Array(32*4), timing=new Float32Array(32*4), rgb=new Float32Array(9);
  const ranges=new Int32Array(8*2), order=new Uint16Array(128), seen=new Uint8Array(128);
  const selected=new Int8Array(88), pitches=new Uint8Array(8), sourceCounts=new Uint8Array(8), slots=new Uint16Array(32);
  const bounds=new Float64Array(4);
  const result={available:false,active:0,particles:0,filaments:0,contacts:0,plumes:0,mist:0,fields:0,sourceWindows:0,drawCalls:0,omittedRecords:0,newEmissions:0,omittedBirths:0,birthCountsTracked:false,submittedPointVertices:0,submittedThreadVertices:0,bounds};
  const compileLog={pointVertex:{status:null,log:''},pointFragment:{status:null,log:''},pointLink:{status:null,log:''},fieldVertex:{status:null,log:''},fieldFragment:{status:null,log:''},fieldLink:{status:null,log:''},threadVertex:{status:null,log:''},threadFragment:{status:null,log:''},threadLink:{status:null,log:''}};

  function clearCounts() {
    result.available=available;
    result.active=result.particles=result.filaments=result.contacts=result.plumes=result.mist=result.fields=result.sourceWindows=result.drawCalls=result.omittedRecords=result.newEmissions=result.omittedBirths=result.submittedPointVertices=result.submittedThreadVertices=0;
    result.birthCountsTracked=false;
    bounds.fill(0);
  }
  function clearCanvas() {
    if (!gl || gl.isContextLost()) return;
    gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); clearCalls++;
  }
  function notify() {
    if (disposed || !onUnavailable || lastNotice===reason) return;
    lastNotice=reason;
    try { onUnavailable(reason); } catch { /* Host notification cannot corrupt renderer cleanup. */ }
  }
  function releaseResources() {
    if (gl) {
      if (pointProgram) gl.deleteProgram(pointProgram);
      if (fieldProgram) gl.deleteProgram(fieldProgram);
      if (threadProgram) gl.deleteProgram(threadProgram);
      if (pointVertex) gl.deleteShader(pointVertex);
      if (pointFragment) gl.deleteShader(pointFragment);
      if (fieldVertex) gl.deleteShader(fieldVertex);
      if (fieldFragment) gl.deleteShader(fieldFragment);
      if (threadVertex) gl.deleteShader(threadVertex);
      if (threadFragment) gl.deleteShader(threadFragment);
      if (vao) gl.deleteVertexArray(vao);
    }
    pointProgram=fieldProgram=threadProgram=pointVertex=pointFragment=fieldVertex=fieldFragment=threadVertex=threadFragment=vao=null;
    pointUniforms=fieldUniforms=threadUniforms=null;
  }
  function unavailable(message) {
    available=false; reason=message; clearCounts(); notify();
  }
  function lostHandler(event) {
    if (disposed) return;
    event.preventDefault?.(); contextLost=true;
    unavailable('WebGL2 context lost; flow dust is unavailable');
  }
  function restoredHandler() {
    if (disposed) return;
    contextLost=false;
    releaseResources();
    unavailable('WebGL2 context restored; create a new flow dust painter to rebuild its private resources');
  }
  canvas.addEventListener?.('webglcontextlost',lostHandler,false);
  canvas.addEventListener?.('webglcontextrestored',restoredHandler,false);
  function compile(type,source,label) {
    const shader=gl.createShader(type);
    if (!shader) throw Error('WebGL2 shader allocation failed: '+label);
    gl.shaderSource(shader,source); gl.compileShader(shader);
    const log=compileLog[label]; log.status=Boolean(gl.getShaderParameter(shader,gl.COMPILE_STATUS));
    log.log=gl.getShaderInfoLog(shader)||'';
    if (!log.status) {gl.deleteShader(shader); throw Error(label+': '+(log.log||'shader compilation failed'));}
    return shader;
  }
  function link(vertex,fragment,label) {
    const program=gl.createProgram();
    if (!program) throw Error('WebGL2 program allocation failed: '+label);
    gl.attachShader(program,vertex); gl.attachShader(program,fragment); gl.linkProgram(program);
    const log=compileLog[label]; log.status=Boolean(gl.getProgramParameter(program,gl.LINK_STATUS));
    log.log=gl.getProgramInfoLog(program)||'';
    if (!log.status) {gl.deleteProgram(program); throw Error(label+': '+(log.log||'program link failed'));}
    return program;
  }
  function uniforms(program,kind) {
    const out={view:gl.getUniformLocation(program,'u_view'),geometry:gl.getUniformLocation(program,'u_geometry[0]'),timing:gl.getUniformLocation(program,'u_timing[0]'),colors:gl.getUniformLocation(program,'u_colors[0]'),clock:gl.getUniformLocation(program,'u_clock'),gain:gl.getUniformLocation(program,'u_gain'),light:gl.getUniformLocation(program,'u_light')};
    if (kind==='points') {
      out.count=gl.getUniformLocation(program,'u_particlesPerSource');
      out.dpr=gl.getUniformLocation(program,'u_dpr'); out.size=gl.getUniformLocation(program,'u_size');
      out.maxSize=gl.getUniformLocation(program,'u_maxPointSize');
    } else if(kind==='threads'){
      out.strands=gl.getUniformLocation(program,'u_strandsPerSource');out.segments=gl.getUniformLocation(program,'u_segments');out.sources=gl.getUniformLocation(program,'u_sourceCount');out.size=gl.getUniformLocation(program,'u_size');
    } else out.ranges=gl.getUniformLocation(program,'u_ranges[0]');
    if (Object.values(out).some(value=>value===null)) throw Error('A required flow dust WebGL2 uniform is unavailable');
    return out;
  }
  try {
    gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false});
    if (!gl) throw Error('WebGL2 is unavailable or this canvas already owns another context');
    if (gl.isContextLost()) throw Error('WebGL2 context is already lost');
    const attributes=gl.getContextAttributes();
    if (!attributes?.alpha || !attributes?.premultipliedAlpha) throw Error('A transparent premultiplied WebGL2 buffer is required');
    pointVertex=compile(gl.VERTEX_SHADER,FLOW_DUST_POINT_VERTEX_SHADER,'pointVertex');
    pointFragment=compile(gl.FRAGMENT_SHADER,FLOW_DUST_POINT_FRAGMENT_SHADER,'pointFragment');
    pointProgram=link(pointVertex,pointFragment,'pointLink');
    fieldVertex=compile(gl.VERTEX_SHADER,FLOW_DUST_FIELD_VERTEX_SHADER,'fieldVertex');
    fieldFragment=compile(gl.FRAGMENT_SHADER,FLOW_DUST_FIELD_FRAGMENT_SHADER,'fieldFragment');
    fieldProgram=link(fieldVertex,fieldFragment,'fieldLink');
    pointUniforms=uniforms(pointProgram,'points'); fieldUniforms=uniforms(fieldProgram,'fields');
    threadVertex=compile(gl.VERTEX_SHADER,MOONTIDE_THREAD_VERTEX_SHADER,'threadVertex');
    threadFragment=compile(gl.FRAGMENT_SHADER,MOONTIDE_THREAD_FRAGMENT_SHADER,'threadFragment');
    threadProgram=link(threadVertex,threadFragment,'threadLink');
    threadUniforms=uniforms(threadProgram,'threads');
    vao=gl.createVertexArray(); if (!vao) throw Error('WebGL2 vertex array allocation failed');
    const pointRange=gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE);
    maxPointSize=pointRange && Number.isFinite(pointRange[1]) ? Math.max(1,pointRange[1]) : 1;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0,0,0,0);
    if (gl.isContextLost()) throw Error('WebGL2 context lost during initialization');
    resourceBuilds=1; available=true; reason='ready';
  } catch (error) {
    available=false; reason=String(error?.message??error); contextLost=Boolean(gl?.isContextLost?.());
    try {clearCanvas(); releaseResources();} catch {releaseResources();}
    // Defer initial failure so a host can finish assigning its painter first.
    if (typeof globalThis.queueMicrotask==='function') globalThis.queueMicrotask(notify);
    else Promise.resolve().then(notify);
  }

  function configure(patch={}) {
    if (disposed) return false;
    const nextTone=patch.tone??tone, nextIntensity=patch.intensity??intensity, next={...colors};
    if (nextTone!=='dark' && nextTone!=='light') throw TypeError('Unknown flow dust tone');
    if (!Object.hasOwn(PROFILES,nextIntensity)) throw TypeError('Unknown flow dust intensity');
    if (patch.colors!==undefined) {
      if (!patch.colors || typeof patch.colors!=='object') throw TypeError('Flow dust colours must be an object');
      for (let i=0;i<3;i++) if (Object.hasOwn(patch.colors,HAND_NAMES[i])) next[HAND_NAMES[i]]=normalizedColor(patch.colors[HAND_NAMES[i]]);
    }
    const changed=!configured || tone!==nextTone || intensity!==nextIntensity || HAND_NAMES.some(hand=>next[hand]!==colors[hand]);
    colors=next; tone=nextTone; intensity=nextIntensity;
    for (let i=0;i<3;i++) {
      const packed=parseInt(colors[HAND_NAMES[i]].slice(1),16), at=i*3;
      rgb[at]=((packed>>>16)&255)/255; rgb[at+1]=((packed>>>8)&255)/255; rgb[at+2]=(packed&255)/255;
    }
    configured=true; return changed;
  }
  function upload(program,uniform,width,height,time,profile) {
    gl.useProgram(program);
    gl.uniform2f(uniform.view,width,height); gl.uniform4fv(uniform.geometry,geometry);
    gl.uniform4fv(uniform.timing,timing); gl.uniform3fv(uniform.colors,rgb);
    gl.uniform1f(uniform.clock,time); gl.uniform1f(uniform.gain,profile.gain); gl.uniform1f(uniform.light,tone==='light'?1:0);
  }
  function include(x0,y0,x1,y1,width,height) {
    x0=Math.max(0,x0); y0=Math.max(0,y0); x1=Math.min(width,x1); y1=Math.min(height,y1);
    if (x1<=x0 || y1<=y0) return;
    bounds[0]=Math.min(bounds[0],x0); bounds[1]=Math.min(bounds[1],y0);
    bounds[2]=Math.max(bounds[2],x1); bounds[3]=Math.max(bounds[3],y1);
  }
  function countLivePoints(source,amount) {
    const at=source*4,age=timing[at],stop=timing[at+1],base=Math.imul(geometry[at+3],747796405);
    let live=0;
    const dropCount=amount>=64?3:amount>=48?2:1;
    for(let p=0;p<amount;p++){
      const seed=(base+Math.imul(p,2891336453))>>>0;
      const droplet=p<dropCount;
      const life=droplet?1.35+.60*random24(seed+1):1.10+1.10*random24(seed+1);
      const period=droplet?life+.35:life+.12+.22*random24(seed+2);
      const phase=droplet?.045+.24*random24(seed+3):.002+period*random24(seed+3);
      if(stop<phase)continue;
      const birth=phase+Math.floor((stop-phase)/period)*period,elapsed=age-birth;
      if(elapsed>0&&elapsed<life)live++;
    }
    return live;
  }
  function paint(_context,time,records,indices,count,viewport) {
    clearCounts();
    if (!available || disposed) return result;
    if (gl.isContextLost()) {contextLost=true; unavailable('WebGL2 context lost before flow dust paint'); return result;}
    if (!configured) configure();
    if (!Number.isFinite(time) || !Number.isFinite(viewport?.width) || !Number.isFinite(viewport?.height) || viewport.width<=0 || viewport.height<=0) {
      clearCanvas(); return result;
    }
    paintCalls++;
    pixelRatio=Math.min(2,Math.max(.5,Number.isFinite(viewport.dpr)&&viewport.dpr>0?viewport.dpr:1));
    const width=viewport.width, height=viewport.height, w=Math.max(1,Math.round(width*pixelRatio)), h=Math.max(1,Math.round(height*pixelRatio));
    if (canvas.width!==w) canvas.width=w; if (canvas.height!==h) canvas.height=h;
    drawWidth=w; drawHeight=h; gl.viewport(0,0,w,h); clearCanvas();
    selected.fill(-1); sourceCounts.fill(0); seen.fill(0);
    let ordered=0, pitchCount=0;
    const inputCount=Math.min(128,Math.max(0,Number.isFinite(count)?Math.floor(count):0));
    for (let i=0;i<inputCount;i++) {
      const slot=indices?.[i];
      if (!Number.isInteger(slot) || slot<0 || slot>=128 || seen[slot]) continue;
      seen[slot]=1; const record=records?.[slot]; if (!validRecord(record,time)) continue;
      let at=ordered;
      while (at>0 && newer(record,records[order[at-1]],time)) {order[at]=order[at-1];at--;}
      order[at]=slot; ordered++;
    }
    for (let i=0;i<ordered && pitchCount<8;i++) {
      const pitch=records[order[i]].pitch-21;
      if (selected[pitch]<0) {selected[pitch]=pitchCount; pitches[pitchCount++]=pitch;}
    }
    for (let i=0;i<ordered;i++) {
      const slot=order[i], key=selected[records[slot].pitch-21];
      if (key<0 || sourceCounts[key]>=4) {result.omittedRecords++;continue;}
      slots[key*4+sourceCounts[key]++]=slot;
    }
    if (!pitchCount) return result;
    geometry.fill(0); timing.fill(0); ranges.fill(0);
    const profile=PROFILES[intensity];
    bounds[0]=bounds[1]=Infinity; bounds[2]=bounds[3]=-Infinity;
    let sourceCount=0;
    for (let key=0;key<pitchCount;key++) {
      const n=sourceCounts[key]; ranges[key*2]=sourceCount; ranges[key*2+1]=n;
      let contact=0;
      for (let s=0;s<n;s++) {
        const record=records[slots[key*4+s]], at=sourceCount*4, age=time-record.paintStart;
        const releaseKnown=Number.isFinite(record.paintEnd) && time>=record.paintEnd;
        const stop=releaseKnown?record.paintEnd-record.paintStart:age;
        const widthCss=Math.min(FLOW_DUST_LIMITS.maxKeyWidth,Math.max(2,record.width));
        const serial=Number.isFinite(record.serial)?Math.floor(record.serial):Math.floor(record.paintStart*1000);
        geometry[at]=record.x; geometry[at+1]=record.y; geometry[at+2]=widthCss;
        geometry[at+3]=1+(hash32((serial^Math.imul(record.pitch,73856093))>>>0)&65535);
        timing[at]=age; timing[at+1]=stop;
        const raw=Number.isFinite(record.velocity)?record.velocity:.72;
        timing[at+2]=.53+.47*Math.sqrt(clamp(raw>1?raw/127:raw));
        timing[at+3]=handRole(record.hand);
        const released=Math.max(0,age-stop);
        contact=Math.max(contact,(1-Math.exp(-age/.018))*Math.exp(-released/.10)*timing[at+2]);
        result.particles+=countLivePoints(sourceCount,profile.particles);
        const fit=Math.min(1,Math.max(0,record.y-10)/248);
        // Cover the S displacement, braid/companion currents, every strip
        // normal offset and glint radius, plus the separate reflection quad.
        const flowRadius=(1.075*(54+widthCss*.42)+6+(widthCss*.085+1.2)+44+45)*fit+.7;
        const radius=Math.max(widthCss*.80+14,flowRadius);
        include(record.x-radius,record.y-Math.max(34,256*fit),record.x+radius,record.y+70,width,height);
        sourceCount++;
      }
      if (contact>.006) result.contacts++;
    }
    gl.bindVertexArray(vao);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.SCISSOR_TEST);
    upload(threadProgram,threadUniforms,width,height,time,profile);
    gl.uniform1i(threadUniforms.strands,profile.strands);gl.uniform1i(threadUniforms.segments,FLOW_DUST_LIMITS.segmentsPerStrand);gl.uniform1i(threadUniforms.sources,sourceCount);gl.uniform1f(threadUniforms.size,profile.size);
    result.filaments=sourceCount*profile.strands;
    result.submittedThreadVertices=result.filaments*FLOW_DUST_LIMITS.segmentsPerStrand*6;
    gl.drawArraysInstanced(gl.TRIANGLES,0,FLOW_DUST_LIMITS.segmentsPerStrand*6,result.filaments);result.drawCalls++;
    upload(pointProgram,pointUniforms,width,height,time,profile);
    gl.uniform1i(pointUniforms.count,profile.particles); gl.uniform1f(pointUniforms.dpr,pixelRatio);
    gl.uniform1f(pointUniforms.size,profile.size); gl.uniform1f(pointUniforms.maxSize,maxPointSize);
    result.submittedPointVertices=sourceCount*profile.particles;
    gl.drawArrays(gl.POINTS,0,result.submittedPointVertices); result.drawCalls++;
    upload(fieldProgram,fieldUniforms,width,height,time,profile);
    gl.uniform2iv(fieldUniforms.ranges,ranges);
    gl.drawArraysInstanced(gl.TRIANGLES,0,6,pitchCount); result.drawCalls++;
    gl.bindVertexArray(null);
    result.active=pitchCount; result.sourceWindows=sourceCount;
    result.plumes=0; result.fields=pitchCount;
    if (!Number.isFinite(bounds[0])) bounds.fill(0);
    return result;
  }
  function reset() {
    if (disposed) return;
    clearCanvas(); geometry.fill(0); timing.fill(0); ranges.fill(0); clearCounts();
  }
  function dispose() {
    if (disposed) return;
    clearCanvas(); disposed=true; available=false; reason='disposed';
    canvas.removeEventListener?.('webglcontextlost',lostHandler,false);
    canvas.removeEventListener?.('webglcontextrestored',restoredHandler,false);
    releaseResources(); geometry.fill(0); timing.fill(0); ranges.fill(0); clearCounts();
  }
  function getDiagnostics() {
    return {
      available,reason,disposed,contextLost,configured,backend:'webgl2',directCanvas:true,revision:MOONTIDE_B3_REVISION,
      metricKind:'fields; main current plus two height-separated companion flows, local fold edges and off-stream glints/rims',
      counts:{active:result.active,particles:result.particles,filaments:result.filaments,contacts:result.contacts,mist:result.mist,fields:result.fields,sourceWindows:result.sourceWindows,submittedPointVertices:result.submittedPointVertices,submittedThreadVertices:result.submittedThreadVertices,drawCalls:result.drawCalls,omittedRecords:result.omittedRecords,newEmissions:result.newEmissions,omittedBirths:result.omittedBirths,birthCountsTracked:result.birthCountsTracked},
      birthCountsTracked:false,
      compileLog:JSON.parse(JSON.stringify(compileLog)),
      shaderLog:Object.entries(compileLog).map(([label,value])=>label+': '+(value.status===null?'not compiled':value.status?'OK':'FAILED')+(value.log?'\n'+value.log:'')).join('\n'),
      resources:{programs:(pointProgram?1:0)+(fieldProgram?1:0)+(threadProgram?1:0),shaders:(pointVertex?1:0)+(pointFragment?1:0)+(fieldVertex?1:0)+(fieldFragment?1:0)+(threadVertex?1:0)+(threadFragment?1:0),vertexArrays:vao?1:0,buffers:0,textures:0,framebuffers:0},
      resourceBuilds,paintCalls,clearCalls,perFrameResourceCreation:0,
      privateSourceBytes:geometry.byteLength+timing.byteLength+ranges.byteLength+slots.byteLength,
      limits:FLOW_DUST_LIMITS,budget:8,capacity:8,tone,intensity,colors:{...colors,both:'left on the left, right on the right; no averaged third colour'},
      candidatePointsPerSource:PROFILES[intensity].particles,filamentsPerSource:PROFILES[intensity].strands,segmentsPerFilament:FLOW_DUST_LIMITS.segmentsPerStrand,pixelRatio,maxPointSize,drawingBuffer:[drawWidth,drawHeight],
      candidateDropletRimsPerSource:PROFILES[intensity].particles>=64?3:PROFILES[intensity].particles>=48?2:1,
      mainFlowHeightCss:230,previewFit:'min(1,max(0,source.y-10)/248) applied to all above-key geometry and sizes',referenceVelocity:.72,
      drawingBufferRgbaBytesEstimate:drawWidth*drawHeight*4,
      lifetimeCountMayIncludeViewportClippedPoints:true,conservativeBounds:true,
      alpha:'premultiplied output; ONE / ONE_MINUS_SRC_ALPHA',
      sourceTiming:'birth cutoff is min(current age, known release age); a future end and Infinity are identical before release',
      noAudioOrOwnedRaf:true,noAutomaticRestore:true,
      material:'B3.2 月潮流光: same 12/16/18 layers redistributed into main current, low split that ends early, and upper split with a later opening; seeded turn heights avoid a shared chord waist; two short lower/mid fold marks replace continuous white cores; unchanged 32/48/64 point candidates redistributed into dark gaps and companion ends, at most 1/2/3 small droplet rims per source; no texture/FBO',
      acceptance:'B3.2 implementation candidate after actual B3.1 image review; JS/CPU protocol checks only, actual shader compile, pixels, motion and real playing remain Root browser checks.',
    };
  }
  clearCounts();
  return Object.freeze({configure,paint,reset,dispose,isAvailable:()=>available,getDiagnostics});
}

const MOONTIDE_B3_PROFILE=Object.freeze({createPainter:createFlowDustPainter,effect:'moontide-flow',capacity:8,budgets:Object.freeze({soft:8,radiant:8,bloom:8}),tailSeconds:FLOW_DUST_LIMITS.tailSeconds,previewSeconds:FLOW_DUST_LIMITS.previewSeconds,directCanvas:true,metricKind:'fields'});

return {MOONTIDE_B3_PROFILE};})();
const {createEnergyRenderer}=(()=>{
const {createEnergyPainter,ENERGY_CAPACITY,ENERGY_TAIL_SECONDS,ENERGY_BUDGETS,DEFAULT_ENERGY_COLORS,normalizeEnergyColor}=(()=>{/** A2 · 星尘涡流, external near-key light-body revision.
 * Original A dust trajectories/rates/lifetimes remain the supporting material.
 * Four private soft-body phases form a substantial near-white local subject.
 */
const ENERGY_CAPACITY=512;
const ENERGY_TAIL_SECONDS=1.62;
const ENERGY_BUDGETS=Object.freeze({soft:240,radiant:384,bloom:512});
const DEFAULT_ENERGY_COLORS=Object.freeze({left:'#7bc9a0',right:'#e0ba78',unknown:'#b49ad9'});
const HANDS=Object.freeze(['left','right','unknown','both']);
const LAYERS=Object.freeze({
  soft:Object.freeze({body:.68,shoulder:.72,width:.88,height:.88}),
  radiant:Object.freeze({body:1,shoulder:1,width:1,height:1}),
  bloom:Object.freeze({body:1.15,shoulder:1.12,width:1.08,height:1.10})
});
const VELOCITY=.78,RATE=73*(.65+VELOCITY*.43),BURST=18+Math.floor(VELOCITY*7);
const MAX_RECORDS=128,MAX_KEYS=8,PHASES=4,TAU=6.283185307179586;
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const role=h=>h===0||h===1||h===3?h:2;
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
function normalizeEnergyColor(value){
  if(typeof value!=='string'||!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value))throw TypeError('Energy colours must be #rgb or #rrggbb');
  return value.length===4?'#'+value.slice(1).split('').map(x=>x+x).join('').toLowerCase():value.toLowerCase();
}
function mixEnergyColors(a,b,t=.5){a=parseInt(a.slice(1),16);b=parseInt(b.slice(1),16);let out=0;for(let s=0;s<=16;s+=8)out|=Math.round(((a>>>s)&255)*(1-t)+((b>>>s)&255)*t)<<s;return '#'+out.toString(16).padStart(6,'0');}
// Unchanged A1 analytic point transport, including the sparse fine-tail path.
function pointAt(age,seed,width,out){
  const r1=hash(seed+11),r2=hash(seed+73),r3=hash(seed+191),r4=hash(seed+547),spread=width/32;
  const radius=(1.7+age*(8+r2*9))*Math.min(1,age/.26+.15)*spread;
  out[0]=(r1-.5)*width*.16+Math.sin(r3*6.283+age*(3.8+r4*3.2))*radius+(r2-.5)*age*12*spread;
  out[1]=-age*(42+r4*66)-age*age*(15+r2*17);
}
function valid(r,t){return r&&Number.isInteger(r.pitch)&&r.pitch>=21&&r.pitch<=108&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&Number.isFinite(r.width)&&r.width>0&&Number.isFinite(r.paintStart)&&(r.paintEnd===Infinity||Number.isFinite(r.paintEnd))&&r.paintEnd>=r.paintStart&&t>=r.paintStart&&t-r.paintEnd<ENERGY_TAIL_SECONDS;}
function newer(a,b,t){return (t<a.paintEnd)!==(t<b.paintEnd)?t<a.paintEnd:a.paintStart!==b.paintStart?a.paintStart>b.paintStart:a.serial>b.serial;}

function createEnergyPainter({createCanvas}={}){
  if(typeof createCanvas!=='function')throw TypeError('An offscreen canvas factory is required');
  let colors={...DEFAULT_ENERGY_COLORS,both:mixEnergyColors(DEFAULT_ENERGY_COLORS.left,DEFAULT_ENERGY_COLORS.right)},tone='dark',intensity='radiant',ready=false,disposed=false,bakeCount=0,paintCalls=0;
  const sprites=new Array(8),point=new Float64Array(2),tail1=new Float64Array(2),tail2=new Float64Array(2),bounds=new Float64Array(4);
  const px=new Float32Array(ENERGY_CAPACITY),py=new Float32Array(ENERGY_CAPACITY),psize=new Float32Array(ENERGY_CAPACITY),palpha=new Float32Array(ENERGY_CAPACITY),pglow=new Float32Array(ENERGY_CAPACITY),phand=new Uint8Array(ENERGY_CAPACITY),pline=new Uint8Array(ENERGY_CAPACITY);
  const tx=new Float32Array(ENERGY_CAPACITY),ty=new Float32Array(ENERGY_CAPACITY),cx=new Float32Array(ENERGY_CAPACITY),cy=new Float32Array(ENERGY_CAPACITY);
  const serials=new Float64Array(MAX_RECORDS),seenSerial=new Uint8Array(MAX_RECORDS),lastBirth=new Float64Array(MAX_RECORDS),burstSeen=new Uint32Array(MAX_RECORDS);
  const order=new Uint16Array(MAX_RECORDS),seenInput=new Uint8Array(MAX_RECORDS),selected=new Int8Array(88),pitches=new Uint8Array(MAX_KEYS);
  const contactCore=new Float32Array(88),contactHalo=new Float32Array(88),contactHand=new Uint8Array(88),contactX=new Float32Array(88),contactY=new Float32Array(88),contactWidth=new Float32Array(88);
  const bodyAlpha=new Float32Array(88),bodyAge=new Float64Array(88),bodyRelease=new Float64Array(88),bodyStart=new Float64Array(88),bodyHand=new Uint8Array(88),bodyX=new Float32Array(88),bodyY=new Float32Array(88),bodyWidth=new Float32Array(88),bodyAttack=new Uint8Array(88);
  const coreAlphaTemplates=new Array(PHASES),coreWhitenTemplates=new Array(PHASES);
  let shoulderAlphaTemplate,templatesReady=false;
  const result={active:0,particles:0,mist:0,contacts:0,filaments:0,energyBodies:0,bodyLayers:0,shoulders:0,lightLayerDrawCalls:0,newEmissions:0,omittedBirths:0,drawCalls:0,spriteCssPixels:0,omittedRecords:0,omittedBodyRecords:0,bounds};
  lastBirth.fill(-1);

  function canvas(w,h){const c=createCanvas(w,h);c.width=w;c.height=h;const ctx=c.getContext('2d');if(!ctx)throw Error('Energy sprite Canvas 2D is unavailable');bakeCount++;return [c,ctx];}
  function prepareGeometry(){
    if(templatesReady)return;
    // The same four shapes were formerly recomputed for every hand/tone.
    // Keep their exact quantised alpha and double-precision light-tone mix
    // factors private to this painter, then reuse them when colours change.
    for(let phase=0;phase<PHASES;phase++){
      const alpha=new Uint8Array(48*96),whiten=new Float64Array(48*96),theta=phase*TAU/PHASES;
      for(let y=0;y<96;y++){
        const u=y/95,center=23.5+Math.sin(u*4.6+theta)*3.8+Math.sin(u*9.1-theta)*1.2;
        const width=10.1+4.0*Math.sin(Math.PI*clamp((u-.12)/.83))+.9*Math.sin(u*7.2+theta);
        const vertical=Math.exp(-Math.pow((u-.61)/.285,2)),foot=smooth((1-u)/.045),tip=smooth(u/.09);
        for(let x=0;x<48;x++){
          const cross=(x-center)/width,softNoise=.84+.09*Math.sin(x*.18+y*.11+theta)+.07*Math.sin(y*.31-x*.24-theta*.5);
          const value=Math.exp(-cross*cross)*vertical*softNoise*foot*tip,at=y*48+x;
          alpha[at]=Math.round(clamp(value)*255);whiten[at]=Math.exp(-cross*cross*1.8)*.91;
        }
      }
      coreAlphaTemplates[phase]=alpha;coreWhitenTemplates[phase]=whiten;
    }
    shoulderAlphaTemplate=new Uint8Array(64*96);
    for(let y=0;y<96;y++)for(let x=0;x<64;x++){
      const u=y/95,v=(x-31.5)/31.5,center=Math.sin(u*4.0)*.055;
      const sideLobe=Math.exp(-Math.pow((v-center)/(.56+.11*Math.sin(u*Math.PI)),2));
      const shape=Math.exp(-Math.pow((u-.63)/.28,2))*sideLobe*smooth(u/.12)*smooth((1-u)/.035);
      shoulderAlphaTemplate[y*64+x]=Math.round(clamp(shape)*235);
    }
    templatesReady=true;
  }
  function coreSprite(colour,light,phase){
    const [core,ctx]=canvas(48,96),image=ctx.createImageData(48,96),data=image.data;
    const edge=parseInt(mixEnergyColors(colour,'#173744',.47).slice(1),16),white=parseInt(mixEnergyColors('#f7fcff',colour,.07).slice(1),16),alpha=coreAlphaTemplates[phase],whitenFactors=coreWhitenTemplates[phase];
    for(let pixel=0;pixel<48*96;pixel++){
      const whiten=light?whitenFactors[pixel]:1,at=pixel*4;
      data[at]=Math.round((edge>>>16)*(1-whiten)+(white>>>16)*whiten);
      data[at+1]=Math.round(((edge>>>8)&255)*(1-whiten)+((white>>>8)&255)*whiten);
      data[at+2]=Math.round((edge&255)*(1-whiten)+(white&255)*whiten);
      data[at+3]=alpha[pixel];
    }
    ctx.putImageData(image,0,0);return core;
  }
  function spriteSet(colour,light){
    const [grain,gc]=canvas(32,32),[halo,hc]=canvas(64,64),[mist,mc]=canvas(64,64),[shoulder,sc]=canvas(64,96);
    const body=light?mixEnergyColors(colour,'#183238',.24):mixEnergyColors(colour,'#e5f0f6',.56),cloud=light?mixEnergyColors(colour,'#394c4d',.27):mixEnergyColors(colour,'#b8c7ca',.5);
    let g=gc.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,light?body:'#ffffff');g.addColorStop(.18,light?body:'#f8fbff');g.addColorStop(.31,body+'c7');g.addColorStop(.68,body+'24');g.addColorStop(1,body+'00');gc.fillStyle=g;gc.fillRect(0,0,32,32);
    g=hc.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,colour+'cc');g.addColorStop(.23,colour+'75');g.addColorStop(.57,colour+'22');g.addColorStop(1,colour+'00');hc.fillStyle=g;hc.fillRect(0,0,64,64);
    g=mc.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,cloud+'a8');g.addColorStop(.3,cloud+'62');g.addColorStop(.67,cloud+'18');g.addColorStop(1,cloud+'00');mc.fillStyle=g;mc.fillRect(0,0,64,64);
    // A coloured near-key shoulder has its own bounded material and envelope.
    // Its side lobes stay visible beside a narrow opaque falling-note bar.
    const image=sc.createImageData(64,96),data=image.data,rgb=parseInt((light?mixEnergyColors(colour,'#1e3644',.39):colour).slice(1),16);
    for(let pixel=0;pixel<64*96;pixel++){
      const at=pixel*4;data[at]=rgb>>>16;data[at+1]=(rgb>>>8)&255;data[at+2]=rgb&255;data[at+3]=shoulderAlphaTemplate[pixel];
    }
    sc.putImageData(image,0,0);
    const cores=new Array(PHASES);for(let p=0;p<PHASES;p++)cores[p]=coreSprite(colour,light,p);
    return {grain,halo,mist,shoulder,cores,body,edge:light?mixEnergyColors(colour,'#1b343d',.25):mixEnergyColors(colour,'#eef7ff',.77)};
  }
  function clearResult(){result.active=result.particles=result.mist=result.contacts=result.filaments=result.energyBodies=result.bodyLayers=result.shoulders=result.lightLayerDrawCalls=result.newEmissions=result.omittedBirths=result.drawCalls=result.spriteCssPixels=result.omittedRecords=result.omittedBodyRecords=0;bounds.fill(0);}
  function reset(){seenSerial.fill(0);serials.fill(0);lastBirth.fill(-1);burstSeen.fill(0);clearResult();}
  function configure(patch={}){
    if(disposed)throw Error('Energy painter is disposed');
    const nextTone=patch.tone??tone,nextIntensity=patch.intensity??intensity;
    if(nextTone!=='dark'&&nextTone!=='light')throw TypeError('Unknown energy tone');
    if(!Object.hasOwn(ENERGY_BUDGETS,nextIntensity))throw TypeError('Unknown energy intensity');
    const next={...colors};
    if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Energy colours must be an object');for(let h=0;h<3;h++)if(Object.hasOwn(patch.colors,HANDS[h]))next[HANDS[h]]=normalizeEnergyColor(patch.colors[HANDS[h]]);}
    next.both=mixEnergyColors(next.left,next.right);
    const recolor=!ready||HANDS.some(h=>next[h]!==colors[h]),changed=recolor||nextTone!==tone||nextIntensity!==intensity;
    if(recolor){prepareGeometry();const warmed=new Array(8);for(let light=0;light<2;light++)for(let h=0;h<4;h++)warmed[light*4+h]=spriteSet(next[HANDS[h]],Boolean(light));for(let i=0;i<8;i++)sprites[i]=warmed[i];}
    colors=next;tone=nextTone;intensity=nextIntensity;ready=true;if(changed)reset();return changed;
  }
  function include(x,y,w,h,view){const x0=Math.max(0,x-w/2),y0=Math.max(0,y-h/2),x1=Math.min(view.width,x+w/2),y1=Math.min(view.height,y+h/2);if(x1>x0&&y1>y0){bounds[0]=Math.min(bounds[0],x0);bounds[1]=Math.min(bounds[1],y0);bounds[2]=Math.max(bounds[2],x1);bounds[3]=Math.max(bounds[3],y1);}}
  function sprite(ctx,image,x,y,w,h,alpha,view){if(alpha<=.001||w<=0||h<=0)return false;ctx.globalAlpha=Math.min(1,alpha);ctx.drawImage(image,x-w/2,y-h/2,w,h);include(x,y,w,h,view);result.spriteCssPixels+=w*h;result.drawCalls++;return true;}
  function paint(ctx,time,records,indices,count,viewport){
    clearResult();if(disposed)return result;if(!ready)throw Error('Configure energy resources before painting');
    if(!Number.isFinite(time)||!Number.isFinite(viewport?.width)||!Number.isFinite(viewport?.height)||viewport.width<=0||viewport.height<=0)return result;
    paintCalls++;bounds[0]=bounds[1]=Infinity;bounds[2]=bounds[3]=-Infinity;
    const light=tone==='light',offset=light?4:0,budget=ENERGY_BUDGETS[intensity],layer=LAYERS[intensity];
    contactCore.fill(0);contactHalo.fill(0);bodyAlpha.fill(0);seenInput.fill(0);selected.fill(-1);let particles=0,ordered=0,keyCount=0;
    for(let i=0;i<Math.min(MAX_RECORDS,Math.max(0,count));i++){
      const slot=indices[i];if(!Number.isInteger(slot)||slot<0||slot>=MAX_RECORDS||seenInput[slot])continue;seenInput[slot]=1;
      const event=records[slot];if(!valid(event,time))continue;
      let at=ordered;while(at>0&&newer(event,records[order[at-1]],time)){order[at]=order[at-1];at--;}order[at]=slot;ordered++;
    }
    for(let i=0;i<ordered&&keyCount<MAX_KEYS;i++){const pitch=records[order[i]].pitch-21;if(selected[pitch]<0){selected[pitch]=keyCount;pitches[keyCount++]=pitch;}}
    const baseQuota=Math.max(1,Math.floor(budget/Math.max(1,ordered))),extraQuota=budget%Math.max(1,ordered);
    ctx.save();ctx.beginPath();ctx.rect(0,0,viewport.width,viewport.height);ctx.clip();ctx.globalCompositeOperation='source-over';
    for(let index=0;index<ordered;index++){
      const slot=order[index],event=records[slot],pitch=event.pitch-21,key=selected[pitch];if(key<0)result.omittedBodyRecords++;
      // Preserve all A1 input records and all88 basic keyed contacts. Only
      // the newly added soft body/shoulder is limited to8 representative keys.
      const localQuota=baseQuota+(index<extraQuota?1:0),hand=role(event.hand),set=sprites[offset+hand],elapsed=time-event.paintStart,release=Math.max(0,time-event.paintEnd);
      const attack=1-Math.exp(-elapsed/.023),core=attack*Math.exp(-release/.072),halo=attack*Math.exp(-release/.23),body=attack*Math.exp(-release/.21);
      if(core>contactCore[pitch])contactCore[pitch]=core;
      if(halo>contactHalo[pitch]){contactHalo[pitch]=halo;contactHand[pitch]=hand;contactX[pitch]=event.x;contactY[pitch]=event.y;contactWidth[pitch]=event.width;}
      if(body>bodyAlpha[pitch]){bodyAlpha[pitch]=body;bodyAge[pitch]=elapsed;bodyRelease[pitch]=release;bodyStart[pitch]=event.paintStart;bodyHand[pitch]=hand;bodyX[pitch]=event.x;bodyY[pitch]=event.y;bodyWidth[pitch]=event.width;bodyAttack[pitch]=Boolean(event.attack);}
      const serial=Number.isFinite(event.serial)?event.serial:Math.floor(event.paintStart*1000000);
      if(!seenSerial[slot]||serials[slot]!==serial){seenSerial[slot]=1;serials[slot]=serial;lastBirth[slot]=-1;burstSeen[slot]=0;}
      // A1's original quiet mist: same 2.5 births/s, paths, gain and max36.
      const mistLast=Math.floor((Math.min(time,event.paintEnd-.00001)-event.paintStart)*2.5),mistFirst=Math.max(0,Math.ceil((time-ENERGY_TAIL_SECONDS-event.paintStart)*2.5));
      for(let birth=mistFirst;birth<=mistLast&&result.mist<36;birth++){
        const born=event.paintStart+birth/2.5,age=time-born,seed=(event.pitch*73856093)^(birth*19349663)^0x2f6e2b1,r=hash(seed+39),life=1+r*.45;
        if(age<0||age>=life)continue;pointAt(age,seed,event.width,point);
        const envelope=smooth(age/.22)*Math.pow(1-age/life,1.4),size=13+age*16;
        sprite(ctx,set.mist,event.x+point[0]*.65,event.y+point[1]*.75-3,size*(event.width/32)*1.08,size*1.5,envelope*.06,viewport);result.mist++;
      }
      const last=Math.floor((Math.min(time,event.paintEnd-.00001)-event.paintStart)*RATE),first=Math.max(0,Math.ceil((time-ENERGY_TAIL_SECONDS-event.paintStart)*RATE));
      const previousLast=lastBirth[slot],previousBurst=burstSeen[slot];let newBirths=Math.max(0,last-Math.max(first,previousLast+1)+1),newDrawn=0,local=0,nextMask=previousBurst;
      if(event.attack){
        const burstStride=Math.max(1,Math.ceil(BURST/Math.max(1,localQuota*.42)));
        for(let onset=0;onset<BURST;onset++){
          const seed=(event.pitch*73856093)^(onset*19349663)^Math.floor(event.paintStart*1000)^0x6a09e667,born=event.paintStart+.045*(onset+.25+hash(seed+73)*.5)/BURST;
          if(born>=event.paintEnd||born>time)continue;nextMask|=1<<onset;if(!(previousBurst&(1<<onset))&&time-born<ENERGY_TAIL_SECONDS)newBirths++;
        }
        for(let onset=0;onset<BURST&&local<localQuota&&particles<budget;onset+=burstStride){
          const seed=(event.pitch*73856093)^(onset*19349663)^Math.floor(event.paintStart*1000)^0x6a09e667,born=event.paintStart+.045*(onset+.25+hash(seed+73)*.5)/BURST;
          if(born>=event.paintEnd||born>time)continue;
          const age=time-born,r1=hash(seed+17),r2=hash(seed+151),r3=hash(seed+887),life=1+r1*.62;if(age>=life)continue;pointAt(age,seed,event.width,point);
          px[particles]=event.x+point[0];py[particles]=event.y+point[1]-1;psize[particles]=(.55+r3*.55)*(event.black?.91:1);palpha[particles]=smooth(age/.042)*Math.pow(1-age/life,.82)*(.42+r2*.57)*(light?.96:1);pglow[particles]=2.3+r3*2.2;phand[particles]=hand;pline[particles]=0;
          if(!(previousBurst&(1<<onset)))newDrawn++;local++;particles++;
        }
      }
      const stride=Math.max(1,Math.ceil((last-first+1)/Math.max(1,localQuota)));
      for(let birth=last;birth>=first&&local<localQuota&&particles<budget;birth-=stride){
        const born=event.paintStart+birth/RATE,age=time-born,seed=(event.pitch*73856093)^(birth*19349663)^0x2f6e2b1,r1=hash(seed+17),r2=hash(seed+151),r3=hash(seed+887),life=1+r1*.62;
        if(age<0||age>=life)continue;pointAt(age,seed,event.width,point);
        px[particles]=event.x+point[0];py[particles]=event.y+point[1]-1;psize[particles]=(.55+r3*.55)*(event.black?.91:1);palpha[particles]=smooth(age/.042)*Math.pow(1-age/life,.82)*(.42+r2*.57)*(light?.96:1);pglow[particles]=2.3+r3*2.2;phand[particles]=hand;pline[particles]=0;
        if(birth%37===0&&age>.12&&result.filaments<12){
          const tail=Math.min(age,.12+r3*.045);pointAt(age-tail,seed,event.width,tail1);pointAt(age-tail*.5,seed,event.width,tail2);
          tx[particles]=event.x+tail1[0];ty[particles]=event.y+tail1[1]-1;cx[particles]=event.x+tail2[0];cy[particles]=event.y+tail2[1]-1;pline[particles]=1;result.filaments++;
        }
        if(birth>previousLast)newDrawn++;local++;particles++;
      }
      lastBirth[slot]=Math.max(previousLast,last);burstSeen[slot]=nextMask;result.newEmissions+=newDrawn;result.omittedBirths+=Math.max(0,newBirths-newDrawn);
    }
    // The original fine dust remains quiet and physically unchanged.
    for(let index=0;index<particles;index++){
      const set=sprites[offset+phand[index]],x=px[index],y=py[index],s=psize[index],alpha=palpha[index],glow=pglow[index];
      sprite(ctx,set.halo,x,y,glow,glow,alpha*.16,viewport);ctx.globalAlpha=alpha;ctx.fillStyle=light?set.body:'#f5f9ff';ctx.fillRect(x-s/2,y-s/2,s,s);include(x,y,s+1,s+1,viewport);result.drawCalls++;
      if(pline[index]){ctx.beginPath();ctx.moveTo(tx[index],ty[index]);ctx.quadraticCurveTo(cx[index],cy[index],x,y);ctx.strokeStyle=set.edge;ctx.lineWidth=.42;ctx.lineCap='round';ctx.globalAlpha=alpha*(light?.6:.42);ctx.stroke();include(tx[index],ty[index],2,2,viewport);include(cx[index],cy[index],2,2,viewport);result.drawCalls++;}
    }
    const nearStart=result.drawCalls,vel=.58+VELOCITY*.42;
    for(let k=0;k<keyCount;k++){
      const pitch=pitches[k],alpha=bodyAlpha[pitch];if(alpha<.006)continue;
      const set=sprites[offset+bodyHand[pitch]],x=bodyX[pitch],y=bodyY[pitch],w=bodyWidth[pitch],age=bodyAge[pitch],release=bodyRelease[pitch];
      const onset=bodyAttack[pitch]?Math.exp(-Math.pow((age-.090)/.075,2)):0;
      const breath=.94+.06*Math.sin(Math.min(time,time-release)*3.7+pitch*.19);
      const shoulderGain=contactHalo[pitch]*layer.shoulder*breath;
      // Wide coloured shoulder, separate from the white body's material.
      ctx.globalCompositeOperation=light?'source-over':'lighter';
      if(sprite(ctx,set.shoulder,x+Math.sin(pitch*.71)*w*.055,y-w*.34-release*19,w*1.90,w*1.46,shoulderGain*(light?.32:.43),viewport))result.shoulders++;
      // A live finite body at native scale, not an added tall column or stamp.
      // Phase freezes when supply ends; the old body moves upward and fades.
      const phaseTime=time-release,phase=((phaseTime*1.45+bodyStart[pitch]*.37+pitch*.173)%PHASES+PHASES)%PHASES;
      const phaseFloor=Math.floor(phase),blend=smooth(phase-phaseFloor),a=phaseFloor%PHASES,b=(a+1)%PHASES;
      const bodyGain=alpha*layer.body*breath*(.76+onset*.38),height=w*(1.92+onset*.20)*layer.height,width=w*.95*layer.width;
      const lean=Math.sin(phaseTime*2.2+pitch*.37)*w*.022;
      const centerY=y-height*.40-release*46;
      ctx.globalCompositeOperation='source-over';
      if(sprite(ctx,set.cores[a],x+lean,centerY,width,height,bodyGain*(1-blend),viewport))result.bodyLayers++;
      if(sprite(ctx,set.cores[b],x+lean,centerY,width,height,bodyGain*blend,viewport))result.bodyLayers++;
      result.energyBodies++;
    }
    for(let pitch=0;pitch<88;pitch++){
      if(contactHalo[pitch]<.006)continue;
      const set=sprites[offset+contactHand[pitch]],x=contactX[pitch],y=contactY[pitch]-.8,w=contactWidth[pitch],core=contactCore[pitch]*vel,halo=contactHalo[pitch]*vel;
      // Original A1 two local halos remain available on all88 keyed contacts.
      ctx.globalCompositeOperation='source-over';
      if(sprite(ctx,set.halo,x,y-3,w*1.85,w*.95,halo*(light?.43:.46),viewport))result.shoulders++;
      if(sprite(ctx,set.halo,x,y-2,w*1.1,w*.50,halo*(light?.51:.70),viewport))result.shoulders++;
      ctx.globalCompositeOperation='source-over';
      if(core>.006){const cw=Math.max(4.2,w*.30),ch=Math.max(1.05,Math.min(1.7,w*.043));sprite(ctx,set.grain,x,y-1.3,cw*2.15,ch*7.2,core*(light?.81:1),viewport);ctx.globalAlpha=Math.min(1,core*(light?.94:1));ctx.fillStyle=light?set.edge:'#fffdf4';ctx.fillRect(x-cw/2,y-ch*.95,cw,ch);include(x,y-ch*.45,cw+1,ch+1,viewport);result.drawCalls++;if(light){ctx.globalAlpha=core*.38;ctx.fillStyle=set.body;ctx.fillRect(x-cw*.6,y+ch*.6,cw*1.2,.65);include(x,y+ch*.6,cw*1.2+1,2,viewport);result.drawCalls++;}}
      result.contacts++;
    }
    result.lightLayerDrawCalls=result.drawCalls-nearStart;
    ctx.restore();result.active=result.particles=particles;if(!Number.isFinite(bounds[0]))bounds.fill(0);return result;
  }
  function dispose(){if(disposed)return;disposed=true;ready=false;for(let i=0;i<sprites.length;i++)sprites[i]=undefined;for(let i=0;i<PHASES;i++){coreAlphaTemplates[i]=undefined;coreWhitenTemplates[i]=undefined;}shoulderAlphaTemplate=undefined;templatesReady=false;reset();}
  function getDiagnostics(){return {ready,disposed,tone,intensity,budget:ENERGY_BUDGETS[intensity],spriteSets:ready?8:0,spriteCanvases:ready?64:0,spriteDecodedRgbaBytes:ready?1081344:0,geometryTemplateBytes:templatesReady?172032:0,geometryTemplatesPrivate:true,geometryTemplatesReusedOnRecolour:true,spritePayloadEstimateExcludesDriverOverhead:true,capacity:ENERGY_CAPACITY,maxKeys:88,maxBodyKeys:MAX_KEYS,maxRecords:MAX_RECORDS,tailSeconds:ENERGY_TAIL_SECONDS,colors:{...colors},layers:LAYERS[intensity],resourceBakes:bakeCount,paintCalls,currentSpriteCssPixels:result.spriteCssPixels,drawCalls:result.drawCalls,lightLayerDrawCalls:result.lightLayerDrawCalls,energyBodies:result.energyBodies,bodyLayers:result.bodyLayers,shoulders:result.shoulders,omittedRecords:result.omittedRecords,omittedBodyRecords:result.omittedBodyRecords,activeMeaning:'active/particles counts A point particles only, within the original budget; all88 keyed base contacts remain; only added soft bodies/shoulders are limited to8 representative keys',material:'A2 original A fine dust plus four-phase asymmetric near-white soft body and a separate local hand-colour shoulder',acceptance:'external first candidate only; native short/long/triad/phrase observation and actual playback performance pending'};}
  return Object.freeze({configure,paint,reset,dispose,getDiagnostics});
}

return {createEnergyPainter,ENERGY_CAPACITY,ENERGY_TAIL_SECONDS,ENERGY_BUDGETS,DEFAULT_ENERGY_COLORS,normalizeEnergyColor};})();

const RECORDS=128,PITCHES=88,TOKENS=128;
const DEFAULT_PAINTER_PROFILE=Object.freeze({createPainter:createEnergyPainter,effect:'stellar-vortex',capacity:ENERGY_CAPACITY,budgets:ENERGY_BUDGETS,tailSeconds:ENERGY_TAIL_SECONDS,previewSeconds:.3});
const HANDS={left:0,right:1,unknown:2,both:3};
const isPitch=pitch=>Number.isInteger(pitch)&&pitch>=21&&pitch<=108;
const isToken=token=>typeof token==='string'?token.length<=256:typeof token==='number'&&Number.isFinite(token);
/** Optional visual-only sustained energy. x is the key centre, y the contact
 * line in viewport CSS pixels. syncFrame is a complete current held-key set.
 * playing:false releases; clear/disable/hide dispose immediately. There is no
 * MIDI/audio velocity input: the A study uses fixed visual .78.
 */
function createEnergyRenderer({canvas,clock=()=>performance.now(),requestFrame=globalThis.requestAnimationFrame?.bind(globalThis),cancelFrame=globalThis.cancelAnimationFrame?.bind(globalThis),painterProfile=DEFAULT_PAINTER_PROFILE,onUnavailable}={}){
  if(!canvas?.getContext)throw TypeError('An energy canvas is required');
  if(typeof clock!=='function'||typeof requestFrame!=='function'||typeof cancelFrame!=='function')throw TypeError('A visual clock and frame scheduler are required');
  if(onUnavailable!==undefined&&typeof onUnavailable!=='function')throw TypeError('onUnavailable must be a function');
  if(!painterProfile||typeof painterProfile.createPainter!=='function'||typeof painterProfile.effect!=='string'||!painterProfile.effect||!Number.isSafeInteger(painterProfile.capacity)||painterProfile.capacity<=0||!Number.isFinite(painterProfile.tailSeconds)||painterProfile.tailSeconds<=0||!Number.isFinite(painterProfile.tailSeconds*1000))throw TypeError('Invalid energy painter profile');
  const {createPainter,effect,capacity,tailSeconds,previewSeconds=.3,directCanvas=false,metricKind='particles'}=painterProfile,budgets={...painterProfile.budgets},tailMs=tailSeconds*1000;
  if(typeof directCanvas!=='boolean'||!['particles','fields'].includes(metricKind))throw TypeError('Invalid energy painter profile');
  if(!Number.isFinite(previewSeconds)||previewSeconds<=0||previewSeconds>2)throw TypeError('Invalid energy painter preview duration');
  for(const quality of ['soft','radiant','bloom'])if(!Number.isSafeInteger(budgets[quality])||budgets[quality]<=0||budgets[quality]>capacity)throw TypeError('Invalid energy painter budget');
  const context=directCanvas?null:canvas.getContext('2d',{alpha:true});if(!directCanvas&&!context)throw Error('Energy Canvas 2D is unavailable');
  const doc=canvas.ownerDocument;
  const createCanvas=(w,h)=>{let target;if(typeof OffscreenCanvas!=='undefined')target=new OffscreenCanvas(w,h);else target=doc?.createElement?.('canvas');if(!target?.getContext)throw Error('Energy offscreen Canvas 2D is unavailable');target.width=w;target.height=h;return target;};
  const records=Array.from({length:RECORDS},()=>({serial:0,pitch:0,x:0,y:0,width:32,hand:0,start:0,end:0,paintStart:0,paintEnd:0,onset:undefined,attack:false,black:false}));
  const normalized={pitch:0,x:0,y:0,width:32,hand:'left',onset:undefined,attack:false};
  const active=new Uint16Array(RECORDS),free=new Uint16Array(RECORDS),heldIndex=new Int16Array(PITCHES),seen=new Uint8Array(PITCHES),tokenPitches=new Int16Array(TOKENS),tokens=new Array(TOKENS),dirty=new Float64Array(4);
  heldIndex.fill(-1);tokenPitches.fill(-1);for(let i=0;i<RECORDS;i++)free[i]=i;
  let count=0,freeCount=RECORDS,held=0,serial=0,tokenCursor=0,previewSequence=0,frameId,disposed=false,ready=false,hasDirty=false,lastFrameTime;
  let enabled=false,reducedMotion=false,visible=true,intensity='radiant',tone='dark',colors={...DEFAULT_ENERGY_COLORS};
  const viewport={width:0,height:0,dpr:1};
  let frames=0,peak=0,activeParticles=0,emitted=0,omitted=0,eventsCreated=0,attacks=0,duplicateAttacks=0,released=0,evictedEvents=0,invalidKeys=0,longFrames=0,clearCalls=0,lastClearReason='initial',maxDrawMs=0,drawCalls=0,lastFrameDrawCalls=0,contacts=0,mist=0;
  let painter,available=true,unavailableReason='',plumes=0,sourceWindows=0,omittedRecords=0;
  function unavailable(reason){if(!available||disposed)return;available=false;unavailableReason=String(reason||'Visual context unavailable');if(painter)clear('unavailable');onUnavailable?.(unavailableReason);}
  painter=createPainter(directCanvas?{canvas,onUnavailable:unavailable}:{createCanvas});
  if(directCanvas&&painter.isAvailable?.()===false){available=false;unavailableReason=painter.getDiagnostics().reason||'Visual context unavailable';}
  const isAvailable=()=>!disposed&&available;
  const permitted=()=>isAvailable()&&enabled&&!reducedMotion&&visible&&!doc?.hidden&&viewport.width>0&&viewport.height>0&&ready;
  function erase(final=false){if(!hasDirty)return;if(directCanvas){if(final)painter.reset();}else{context.globalAlpha=1;context.globalCompositeOperation='source-over';context.clearRect(dirty[0],dirty[1],dirty[2]-dirty[0],dirty[3]-dirty[1]);drawCalls++;}hasDirty=false;}
  function forget(index){const slot=active[index],r=records[slot];if(heldIndex[r.pitch-21]===slot){heldIndex[r.pitch-21]=-1;held--;}r.onset=undefined;active[index]=active[--count];free[freeCount++]=slot;}
  function retire(now){for(let i=0;i<count;)if(Number.isFinite(records[active[i]].end)&&now-records[active[i]].end>=tailMs)forget(i);else i++;}
  function endHeld(pitchIndex,now){const slot=heldIndex[pitchIndex];if(slot<0)return;records[slot].end=now;heldIndex[pitchIndex]=-1;held--;released++;}
  function releaseAll(now){for(let i=0;i<PITCHES;i++)endHeld(i,now);}
  function known(pitch,token){for(let i=0;i<TOKENS;i++)if(tokenPitches[i]===pitch&&tokens[i]===token)return true;return false;}
  function remember(pitch,token){tokenPitches[tokenCursor]=pitch;tokens[tokenCursor]=token;tokenCursor=(tokenCursor+1)%TOKENS;}
  function allocate(now){
    retire(now);
    if(!freeCount){let oldest=-1,end=Infinity;for(let i=0;i<count;i++){const stop=records[active[i]].end;if(Number.isFinite(stop)&&stop<end){end=stop;oldest=i;}}if(oldest<0)return -1;forget(oldest);evictedEvents++;}
    const slot=free[--freeCount];active[count++]=slot;return slot;
  }
  function newEvent(hit,now,finite=false){
    const slot=allocate(now);if(slot<0){evictedEvents++;return -1;}
    const r=records[slot],duplicate=known(hit.pitch,hit.onset);if(duplicate&&hit.attack)duplicateAttacks++;
    serial=(serial+1)>>>0;if(!serial)serial=1;
    r.serial=serial;r.pitch=hit.pitch;r.x=hit.x;r.y=hit.y;r.width=hit.width;r.hand=HANDS[hit.hand];r.start=now;r.end=finite?now+previewSeconds*1000:Infinity;r.onset=hit.onset;r.attack=hit.attack&&!duplicate;r.black=[1,3,6,8,10].includes(hit.pitch%12);
    remember(hit.pitch,hit.onset);eventsCreated++;if(r.attack)attacks++;if(!finite){heldIndex[hit.pitch-21]=slot;held++;}return slot;
  }
  function clear(reason='manual'){
    if(disposed)return false;
    if(frameId!==undefined){cancelFrame(frameId);frameId=undefined;}
    erase();for(let i=0;i<count;i++)records[active[i]].onset=undefined;
    count=0;freeCount=RECORDS;held=0;heldIndex.fill(-1);seen.fill(0);tokens.fill(undefined);tokenPitches.fill(-1);tokenCursor=0;lastFrameTime=undefined;
    for(let i=0;i<RECORDS;i++)free[i]=i;painter.reset();activeParticles=0;contacts=0;mist=0;plumes=0;sourceWindows=0;omittedRecords=0;clearCalls++;lastClearReason=String(reason);return true;
  }
  function schedule(){if(frameId===undefined&&count&&permitted())frameId=requestFrame(frame);}
  function frame(){
    frameId=undefined;if(!permitted()){clear('unavailable');return;}
    const started=clock();if(lastFrameTime!==undefined&&started-lastFrameTime>250)longFrames++;lastFrameTime=started;
    retire(started);const before=drawCalls;erase(count===0);
    if(count){
      // Existing records store millisecond times; convert only the sampled
      // scalar once. The painter reads seconds through the two value fields.
      for(let i=0;i<count;i++){const r=records[active[i]];r.paintStart=r.start/1000;r.paintEnd=r.end/1000;}
      const painted=painter.paint(context,started/1000,records,active,count,viewport);
      if(painted.available===false){unavailable(painter.getDiagnostics().reason);return;}
      activeParticles=painted.active;contacts=painted.contacts;mist=painted.mist;emitted+=painted.newEmissions;omitted+=painted.omittedBirths;drawCalls+=painted.drawCalls;peak=Math.max(peak,activeParticles);
      plumes=painted.plumes??0;sourceWindows=painted.sourceWindows??0;omittedRecords=painted.omittedRecords??0;
      const b=painted.bounds;dirty[0]=Math.max(0,b[0]-1);dirty[1]=Math.max(0,b[1]-1);dirty[2]=Math.min(viewport.width,b[2]+1);dirty[3]=Math.min(viewport.height,b[3]+1);hasDirty=dirty[2]>dirty[0]&&dirty[3]>dirty[1];
    }else{activeParticles=0;contacts=0;mist=0;plumes=0;sourceWindows=0;omittedRecords=0;lastFrameTime=undefined;}
    frames++;lastFrameDrawCalls=drawCalls-before;maxDrawMs=Math.max(maxDrawMs,Math.max(0,clock()-started));schedule();
  }
  function configure(patch={}){
    if(disposed)return false;
    const next={enabled,intensity,reducedMotion,visible,tone,...patch};
    for(const field of ['enabled','reducedMotion','visible'])if(typeof next[field]!=='boolean')throw TypeError(field+' must be boolean');
    if(!Object.hasOwn(budgets,next.intensity))throw TypeError('Unknown energy intensity');if(next.tone!=='dark'&&next.tone!=='light')throw TypeError('Unknown energy tone');
    const nextColors={...colors};if(patch.colors!==undefined){if(!patch.colors||typeof patch.colors!=='object')throw TypeError('Energy colours must be an object');for(const hand of ['left','right','unknown'])if(Object.hasOwn(patch.colors,hand))nextColors[hand]=normalizeEnergyColor(patch.colors[hand]);}
    // Validate and prewarm before changing live state. Both is always derived
    // from the two hands, even if a caller supplied an unrelated both colour.
    painter.configure({intensity:next.intensity,tone:next.tone,colors:nextColors});
    const reason=enabled&&!next.enabled?'disabled':!reducedMotion&&next.reducedMotion?'reduced-motion':visible&&!next.visible?'hidden':undefined;
    enabled=next.enabled;intensity=next.intensity;reducedMotion=next.reducedMotion;visible=next.visible;tone=next.tone;colors=nextColors;ready=true;if(reason)clear(reason);return true;
  }
  function resize({width,height,dpr=1}={}){
    if(disposed)return false;if(!Number.isFinite(width)||!Number.isFinite(height)||width<0||height<0||!Number.isFinite(dpr)||dpr<=0)throw TypeError('Finite energy viewport and positive DPR required');
    const ratio=directCanvas?Math.max(.5,Math.min(2,dpr)):Math.min(2,dpr);if(width===viewport.width&&height===viewport.height&&ratio===viewport.dpr)return false;
    clear('resize');viewport.width=width;viewport.height=height;viewport.dpr=ratio;canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);context?.setTransform(ratio,0,0,ratio,0,0);return true;
  }
  function normalHit(hit,finite){
    const pitch=hit?.pitch??(finite?60:undefined),width=hit?.width??32,hand=hit?.hand??'left',onset=hit?.onset??hit?.token;
    if(!isPitch(pitch)||!Number.isFinite(hit?.x)||!Number.isFinite(hit?.y)||!Number.isFinite(width)||width<=0||!Object.hasOwn(HANDS,hand)||(!finite&&!isToken(onset))||(finite&&onset!==undefined&&!isToken(onset)))return undefined;
    normalized.pitch=pitch;normalized.x=hit.x;normalized.y=hit.y;normalized.width=width;normalized.hand=hand;normalized.onset=onset??'preview:'+(++previewSequence);normalized.attack=hit.attack!==false;return normalized;
  }
  function syncFrame({keys,playing}={}){
    if(disposed||!permitted())return 0;if(!Array.isArray(keys)||typeof playing!=='boolean')throw TypeError('syncFrame requires the complete keys array and playing boolean');
    const now=clock();retire(now);seen.fill(0);
    if(playing){
      for(const value of keys){
        const hit=normalHit(value,false);if(!hit){invalidKeys++;continue;}
        const pitch=hit.pitch-21;if(seen[pitch])continue;seen[pitch]=1;
        const slot=heldIndex[pitch];
        if(slot>=0&&records[slot].onset===hit.onset){const r=records[slot];r.x=hit.x;r.y=hit.y;r.width=hit.width;r.hand=HANDS[hit.hand];continue;}
        endHeld(pitch,now);newEvent(hit,now);
      }
      for(let pitch=0;pitch<PITCHES;pitch++)if(!seen[pitch])endHeld(pitch,now);
    }else releaseAll(now);
    schedule();return held;
  }
  function strike(value){
    if(disposed||!permitted())return 0;const hit=normalHit(value,true);if(!hit){invalidKeys++;return 0;}
    if(known(hit.pitch,hit.onset)){duplicateAttacks++;return 0;}
    const slot=newEvent(hit,clock(),true);if(slot<0)return 0;schedule();return 1;
  }
  const onVisibility=()=>{if(doc.hidden)clear('hidden');};doc?.addEventListener?.('visibilitychange',onVisibility);
  function dispose(){if(disposed)return;clear('dispose');doc?.removeEventListener?.('visibilitychange',onVisibility);disposed=true;painter.dispose?.();}
  function getDiagnostics(){const p=painter.getDiagnostics();return {...(directCanvas?p:{}),available:isAvailable(),reason:unavailableReason||p.reason,enabled,effect,intensity,tone,metricKind,reducedMotion,visible:visible&&!doc?.hidden,disposed,width:viewport.width,height:viewport.height,dpr:viewport.dpr,capacity,budget:budgets[intensity],active:activeParticles,peak,held,eventCount:count,eventCapacity:RECORDS,eventsCreated,attacks,duplicateAttacks,emitted,dropped:omitted,plumes,sourceWindows,omittedRecords,evictedEvents,invalidKeys,frames,rafPending:frameId!==undefined,maxDrawMs,drawCalls,lastFrameDrawCalls,contacts,mist,longFrames,clearCalls,lastClearReason,tokenCapacity:TOKENS,spriteCanvases:p.spriteCanvases,colors:p.colors,emissionMeaning:metricKind==='fields'?'fields and source windows; omittedRecords are decorative only':'first sampled births; dropped excludes historical dead windows'};}
  return Object.freeze({configure,resize,syncFrame,strike,clear,dispose,getDiagnostics,isAvailable});
}

return {createEnergyRenderer};})();
const {createImpactLayer}=(()=>{
const PAINTER_PROFILES=Object.freeze({...Object.fromEntries(Object.entries(ART20_PROFILES).map(([id,profile])=>["art20-"+id,profile])),calm0:LAKE_REFRACTION_PROFILE,calm1:STELLAR_VEIL_PROFILE,calm2:FOREST_BREATH_PROFILE,calm3:COURT_GLEAM_PROFILE,mist:MIST_PROFILE,plume:PLUME_PROFILE,crown:SPARK_CROWN_PROFILE,silk:SILK_PROFILE,ink:INK_BREATH_PROFILE,sand:SAND_DRIFT_PROFILE,topology:TOPOLOGY_WAVE_PROFILE,gravity:GRAVITY_LENS_PROFILE,analog:ANALOG_AFTERIMAGE_PROFILE,moontide:MOONTIDE_B3_PROFILE});
const FLASH_RENDERERS=Object.freeze({...Object.fromEntries(Object.entries(ART20_PROFILES).map(([id,profile])=>[profile.effect,"art20-"+id])),"lake-refraction":'calm0',"stellar-veil":'calm1',"forest-breath":'calm2',"court-gleam":'calm3','stellar-vortex':'energy','aurora-mist':'mist','silk-stream':'silk','breathing-plume':'plume','spark-crown':'crown','ink-breath':'ink','sand-drift':'sand','topology-wave':'topology','gravity-lens':'gravity','scan-afterimage':'analog','moontide-flow':'moontide'});
const CANVAS_STRIKES=new Set(['meteor-burst','petal-nebula','abyss-medusa','silk-resonance',...Object.keys(FLASH_RENDERERS)]);
const IMPACT_QUALITIES=new Set(['soft','radiant','bloom']);
/** Glue only: musical onsets remain owned by the existing score renderer.
 * Layout provides viewport coordinates. Theme events configure the optional
 * canvas, and the same renderer drives a separate, small settings preview. */
function createImpactLayer({document:doc,window:win,rendererFactory=createImpactRenderer,energyRendererFactory=createEnergyRenderer}={}){
  const canvas=doc.getElementById('impactCanvas'),previewCanvas=doc.getElementById('impactPreview');
  const plumeCanvas=doc.getElementById('impactPlumeCanvas'),plumePreview=doc.getElementById('impactPlumePreview');
  const effectStatus=doc.getElementById('themeEffectStatus'),effectRetry=doc.getElementById('themeEffectRetry');
  const dialog=doc.getElementById('themeDialog'),removers=[];
  let main,preview,rendererKind='legacy',disposed=false,viewport={width:0,height:0,dpr:1},previewSequence=0;
  let state={},lastAppearance,colors,tone='dark',mainEnabled=false;
  const failed={main:false,preview:false};
  const media=win.matchMedia?.('(prefers-reduced-motion: reduce)');
  const listen=(target,type,callback)=>{if(!target?.addEventListener)return;target.addEventListener(type,callback);removers.push(()=>target.removeEventListener(type,callback));};
  try{if(canvas?.getContext)main=rendererFactory({canvas});}catch{/* A disabled 2D context must not disable piano playback. */}
  try{if(previewCanvas?.getContext)preview=rendererFactory({canvas:previewCanvas});}catch{}
  doc.body.dataset.impactAvailable=String(Boolean(main));
  const settings=source=>({
    flash:typeof source?.flash==='string'?source.flash:'none',
    palette:typeof source?.palette==='string'?source.palette:'bamboo',
    background:typeof source?.background==='string'?source.background:'bamboo',
    fxIntensity:IMPACT_QUALITIES.has(source?.fxIntensity)?source.fxIntensity:'radiant',
    reducedMotion:source?.reducedMotion===true||source?.reducedMotion==='true',
  });
  const readColors=()=>{
    const appearance=state.palette+'|'+state.background;
    if(lastAppearance===appearance)return;
    lastAppearance=appearance;colors=undefined;tone='dark';
    const computed=win.getComputedStyle?.(doc.body);if(!computed)return;
    const next={};
    for(const hand of ['left','right','unknown']){
      const value=computed.getPropertyValue('--scene-'+hand).trim();
      if(/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value))next[hand]=value;
    }
    if(Object.keys(next).length)colors=next;
    // Background recipes own these ground colours. Read once on appearance
    // changes, so independently mixed bright paintings get a visible core.
    for(const property of ['--mm-under','--stage-ground','--collection-ground','--atelier-ground','--craft-ground','--expansion-ground','--art-scene-color','--scene-paper']){
      let value=computed.getPropertyValue(property).trim();
      if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value))continue;
      if(value.length===4)value='#'+value.slice(1).split('').map(v=>v+v).join('');
      const number=parseInt(value.slice(1),16);
      tone=(.2126*((number>>16)&255)+.7152*((number>>8)&255)+.0722*(number&255))/255>.55?'light':'dark';
      break;
    }
  };
  const isGl=()=>PAINTER_PROFILES[rendererKind]?.directCanvas===true;
  const activeCanvas=()=>isGl()?plumeCanvas:canvas;
  const activePreview=()=>isGl()?plumePreview:previewCanvas;
  const available=renderer=>Boolean(renderer)&&(renderer.isAvailable?renderer.isAvailable():renderer.getDiagnostics?.().available!==false);
  const updateStatus=()=>{
    const unavailable=isGl()&&(failed.main||failed.preview);
    if(effectStatus){effectStatus.textContent=unavailable?'当前设备暂时无法显示这个触击特效，可重试或更换搭配。':'';effectStatus.hidden=!unavailable;}
    if(effectRetry)effectRetry.hidden=!unavailable;
    doc.body.dataset.impactAvailable=String(available(dialog?.open?preview:main));
  };
  const hideSurfaces=()=>{for(const surface of [canvas,previewCanvas,plumeCanvas,plumePreview])if(surface){surface.hidden=true;surface.width=0;surface.height=0;}};
  const contextUnavailable=slot=>{
    if(disposed||!isGl())return;
    failed[slot]=true;
    const owner=slot==='main'?main:preview,surface=slot==='main'?plumeCanvas:plumePreview;
    owner?.clear('unavailable');owner?.resize({width:0,height:0,dpr:1});
    if(surface){surface.hidden=true;surface.width=0;surface.height=0;}
    if(slot==='main')mainEnabled=false;updateStatus();
  };
  const createPlume=slot=>{
    const surface=slot==='main'?plumeCanvas:plumePreview;if(failed[slot])return undefined;
    let owner;
    try{if(surface?.getContext)owner=energyRendererFactory({canvas:surface,painterProfile:PAINTER_PROFILES[rendererKind],onUnavailable:()=>contextUnavailable(slot)});}catch{}
    if(!available(owner))failed[slot]=true;
    return owner;
  };
  const selectRenderer=kind=>{
    if(rendererKind===kind)return;
    // Each canvas has one owner. Disposing before creating the other painter
    // prevents a hidden renderer from clearing a live bitmap or keeping a RAF.
    main?.dispose();preview?.dispose();main=preview=undefined;
    hideSurfaces();failed.main=failed.preview=false;
    rendererKind=kind;const factory=kind==='legacy'?rendererFactory:energyRendererFactory;
    // A 2D canvas cannot later become WebGL. GPU profiles use dedicated surfaces and
    // creates only the currently visible owner, after reduced-motion checks.
    if(PAINTER_PROFILES[kind]?.directCanvas)return;
    const profile=PAINTER_PROFILES[kind]?{painterProfile:PAINTER_PROFILES[kind]}:{};
    try{if(canvas?.getContext)main=factory({canvas,...profile});}catch{}
    try{if(previewCanvas?.getContext)preview=factory({canvas:previewCanvas,...profile});}catch{}
    doc.body.dataset.impactAvailable=String(Boolean(main));
  };
  const configure=()=>{
    if(disposed)return;
    readColors();
    selectRenderer(FLASH_RENDERERS[state.flash]??'legacy');
    const selected=CANVAS_STRIKES.has(state.flash),effect=selected?state.flash:'meteor-burst';
    const common={effect,intensity:state.fxIntensity,tone,reducedMotion:state.reducedMotion||media?.matches===true,visible:doc.visibilityState!=='hidden',...(colors?{colors}:{})};
    const usable=selected&&!common.reducedMotion&&common.visible;
    if(isGl()&&usable){if(dialog?.open){if(!preview&&!failed.preview)preview=createPlume('preview');}else if(!main&&!failed.main)main=createPlume('main');}
    mainEnabled=usable&&available(main)&&!dialog?.open;
    main?.configure({...common,enabled:mainEnabled});
    main?.resize(mainEnabled?viewport:{width:0,height:0,dpr:1});
    preview?.configure({...common,enabled:usable&&available(preview)&&dialog?.open===true});
    if(!usable||!dialog?.open)preview?.resize({width:0,height:0,dpr:1});
    const mainSurface=activeCanvas(),previewSurface=activePreview();
    if(mainSurface)mainSurface.hidden=!mainEnabled;
    if(previewSurface)previewSurface.hidden=!usable||!available(preview)||(isGl()&&!dialog?.open);
    updateStatus();
  };
  const change=event=>{if(disposed)return;state=settings(event?.detail??doc.body.dataset);configure();};
  const stopPreview=()=>{if(!disposed)preview?.clear('preview-stop');};
  const showPreview=event=>{
    if(disposed||!dialog?.open)return;
    state=settings(event?.detail??doc.body.dataset);configure();
    const surface=activePreview();if(!available(preview)||!surface)return;
    if(!CANVAS_STRIKES.has(state.flash)||state.reducedMotion||media?.matches||doc.visibilityState==='hidden')return;
    const width=surface.clientWidth,height=surface.clientHeight;
    preview.resize({width,height,dpr:win.devicePixelRatio||1});preview.clear('preview');
    const rect=surface.getBoundingClientRect?.();
    const keys=[...doc.getElementById('themePreview').querySelectorAll('.key:not([data-preview-static])')];
    const token=++previewSequence;
    for(const [index,key]of keys.entries()){
      const keyRect=key.getBoundingClientRect?.();
      const x=rect&&keyRect?keyRect.left+keyRect.width/2-rect.left:width/2+(index-1)*76;
      const y=rect&&keyRect?keyRect.top-rect.top+3:height-76;
      const hand=key.classList.contains('unknown')?'unknown':key.classList.contains('right')?'right':'left';
      preview.strike({x,y,hand,pitch:[60,64,67][index]??60+index,width:keyRect?.width||32,token:'preview:'+token+':'+index});
    }
  };
  listen(doc,'pianoroll-theme-change',change);
  listen(doc,'pianoroll-theme-preview',showPreview);
  listen(doc,'pianoroll-theme-preview-stop',stopPreview);
  listen(doc,'visibilitychange',configure);
  listen(dialog,'close',()=>{stopPreview();configure();});
  listen(dialog,'toggle',configure);
  listen(doc.getElementById('stageScroller'),'scroll',()=>main?.clear('horizontal-scroll'));
  listen(win,'pagehide',()=>{main?.clear('page-hidden');preview?.clear('page-hidden');});
  listen(media,'change',configure);
  listen(effectRetry,'click',()=>{
    if(disposed||!isGl())return;
    main?.dispose();preview?.dispose();main=preview=undefined;failed.main=failed.preview=false;hideSurfaces();configure();
  });
  state=settings(doc.body.dataset);configure();
  return Object.freeze({
    isEnabled(){return !disposed&&mainEnabled;},
    isContinuous(){return !disposed&&mainEnabled&&rendererKind!=='legacy';},
    resize(next){if(disposed)return;viewport={...next};main?.clear('layout');configure();},
    strike(hit){if(disposed||dialog?.open||!mainEnabled)return 0;return main?.strike(hit)??0;},
    syncFrame(frame){if(disposed||!mainEnabled||rendererKind==='legacy'||dialog?.open)return;main?.syncFrame(frame);},
    clear(reason='manual'){if(disposed)return;main?.clear(reason);preview?.clear(reason);},
    getDiagnostics(){return main?.getDiagnostics()??{available:false,active:0,peak:0,frames:0,capacity:160,rafPending:false,maxDrawMs:0};},
    dispose(){if(disposed)return;disposed=true;mainEnabled=false;for(const remove of removers)remove();removers.length=0;main?.dispose();preview?.dispose();hideSurfaces();},
  });
}

return {createImpactLayer};})();

const {createShortNoteMaterials}=(()=>{const SHORT_INK=(()=>{/* Approved short-note production copy; source designs remain in the isolated art29 preview folder. */
/* 03 墨韵留声 · short-note concept fragments only. */
const fmt = n => Number(n.toFixed(3));
// Keep approved8/14/24px proportions, then grow transverse cuts with aspect
// ratio.24..48px is a smooth handover rather than a threshold shape jump.
const longCutGain=(w,h)=>Math.max(0,Math.min(1,(h/w-1)/5))*Math.max(0,Math.min(1,(h-24)/24));
const mix = (a,b,t) => {
  const hex = s => /^#[\da-f]{6}$/i.test(s) ? s.slice(1) : /^#[\da-f]{3}$/i.test(s) ? s.slice(1).split('').map(x=>x+x).join('') : '393f3b';
  const x=hex(a),y=hex(b);
  return '#'+[0,2,4].map(i=>Math.round(parseInt(x.slice(i,i+2),16)*(1-t)+parseInt(y.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
};
const frame = p => ({w:Math.max(.1,Number(p.w)||30),h:Math.max(.1,Number(p.h)||14),c:p.color||'#393f3b',s:p.secondary||'#a35c43',id:String(p.uid||'ink').replace(/[^a-zA-Z0-9_-]/g,'_')});
function tiny(p){
  const {w,h,c,id}=frame(p), y=Math.min(.18,h*.12), rh=Math.max(.1,h-y*2);
  return `<defs><linearGradient id="${id}-tiny" x2="0" y2="1"><stop stop-color="${mix(c,'#f2ddbc',.68)}"/><stop offset=".42" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,'#171d17',.28)}"/></linearGradient></defs><rect x=".12" y="${fmt(y)}" width="${fmt(Math.max(.1,w-.24))}" height="${fmt(rh)}" rx="${fmt(Math.min(.25,h*.15))}" fill="url(#${id}-tiny)"/>`;
}

function inkPin(p){
  const {w,h,c,id}=frame(p); if(h<=2.5||w<8)return tiny(p);
  const gain=longCutGain(w,h), k=Math.min(h*.24,w*(.13+.20*gain)), cutY=h*.24, b=.28, top=h*.23, ridge=h*.43;
  const d=`M${fmt(k)} ${b}H${fmt(w-k)}L${fmt(w-b)} ${fmt(cutY*.8)}V${fmt(h-cutY*.78)}L${fmt(w-k*.86)} ${fmt(h-b)}H${fmt(k*.78)}L${b} ${fmt(h-cutY*.68)}V${fmt(cutY)}Z`;
  const warm=mix(c,'#be9367',.54), pale=mix(c,'#f7ead4',.69), shade=mix(c,'#101914',.42);
  const grain=Array.from({length:4},(_,i)=>{
    const y=h*(.28+i*.135), x=1.5+(i%2)*2.1, end=w-2.6-(i%3)*1.7;
    return `<path d="M${fmt(x)} ${fmt(y)}L${fmt(end)} ${fmt(y-.14)}" stroke="${i%2?pale:shade}" stroke-width=".22" opacity="${i%2?.27:.34}"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${warm}"/><stop offset=".13" stop-color="${mix(c,'#dbd5ba',.23)}"/><stop offset=".3" stop-color="${c}"/><stop offset=".7" stop-color="${shade}"/><stop offset="1" stop-color="${mix(c,'#020c08',.56)}"/></linearGradient>
    <linearGradient id="${id}-wet" x1="0" x2="1"><stop stop-color="${pale}" stop-opacity=".16"/><stop offset=".2" stop-color="${pale}" stop-opacity=".74"/><stop offset=".48" stop-color="${mix(c,'#eee0c6',.34)}" stop-opacity=".18"/><stop offset=".73" stop-color="${pale}" stop-opacity=".61"/><stop offset="1" stop-color="${pale}" stop-opacity=".08"/></linearGradient>
    <clipPath id="${id}-cut"><path d="${d}"/></clipPath>
  </defs>
  <path d="${d}" fill="url(#${id}-body)" stroke="${mix(c,'#0a160e',.42)}" stroke-width=".5"/>
  <g clip-path="url(#${id}-cut)">
    <path d="M.5 ${fmt(top)}Q${fmt(w*.36)} ${fmt(top-.75)} ${fmt(w*.62)} ${fmt(top+.15)}T${fmt(w-.45)} ${fmt(top-.16)}V${fmt(ridge)}Q${fmt(w*.54)} ${fmt(ridge-.55)} .5 ${fmt(ridge+.15)}Z" fill="url(#${id}-wet)"/>
    <path d="M${fmt(k*.65)} .72H${fmt(w-k*.85)}" stroke="${pale}" stroke-width=".48" opacity=".87"/>
    <path d="M${fmt(w-k*.75)} 1.08L${fmt(w-1.2)} ${fmt(h-cutY)}L${fmt(w-k*.8)} ${fmt(h-.7)}" stroke="${warm}" stroke-width=".55" opacity=".8" fill="none"/>
    ${grain}
    <path d="M${fmt(k*.78)} ${fmt(h-1.02)}H${fmt(w-k*.85)}" stroke="${mix(c,'#ae8665',.43)}" stroke-width=".32" opacity=".6"/>
    <path d="M${fmt(w*.18)} ${fmt(h*.26)}H${fmt(w*.35)}" stroke="#fff4dc" stroke-width=".42" opacity=".8"/>
  </g>`;
}

function sealCase(p){
  const {w,h,c,id}=frame(p); if(h<=2.5||w<8)return tiny(p);
  const t=Math.min(1.65,h*.2), d=`M${fmt(t)} .3H${fmt(w-t)}V${fmt(t*.66)}H${fmt(w-.3)}V${fmt(h-t)}H${fmt(w-t*.65)}V${fmt(h-.3)}H${fmt(t)}V${fmt(h-t*.65)}H.3V${fmt(t)}H${fmt(t)}Z`;
  const inset=Math.min(1.65,h*.2), innerH=Math.max(1,h-inset*2), copper=mix(c,'#c59a6c',.68), light=mix(c,'#fff0cf',.8);
  const etching=h>=10?`<path d="M${fmt(w*.68)} ${fmt(inset+1.2)}V${fmt(h-inset-1.2)}M${fmt(w*.68)} ${fmt(h*.5)}H${fmt(w*.82)}M${fmt(w*.78)} ${fmt(inset+1.3)}V${fmt(h*.5)}" stroke="${mix(c,'#d8b183',.58)}" stroke-width=".34" opacity=".5" fill="none"/>`:'';
  return `<defs>
    <linearGradient id="${id}-metal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${light}"/><stop offset=".17" stop-color="${copper}"/><stop offset=".4" stop-color="${mix(c,'#5d4532',.28)}"/><stop offset=".74" stop-color="${mix(c,'#251b14',.37)}"/><stop offset="1" stop-color="${copper}"/></linearGradient>
    <linearGradient id="${id}-ink" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${mix(c,'#f0dec2',.17)}"/><stop offset=".28" stop-color="${c}"/><stop offset=".77" stop-color="${mix(c,'#0d1713',.53)}"/><stop offset="1" stop-color="${mix(c,'#8e5f43',.16)}"/></linearGradient>
    <clipPath id="${id}-case"><path d="${d}"/></clipPath>
  </defs>
  <path d="${d}" fill="url(#${id}-metal)" stroke="${mix(c,'#1a2219',.4)}" stroke-width=".48"/>
  <g clip-path="url(#${id}-case)">
    <path d="M${fmt(inset+1)} ${fmt(inset)}H${fmt(w-inset-1)}L${fmt(w-inset)} ${fmt(inset+.75)}V${fmt(h-inset-.65)}L${fmt(w-inset-.65)} ${fmt(h-inset)}H${fmt(inset+.7)}L${fmt(inset)} ${fmt(h-inset-.7)}V${fmt(inset+.8)}Z" fill="url(#${id}-ink)" stroke="${mix(c,'#120f0a',.57)}" stroke-width=".56"/>
    <path d="M${fmt(inset+1)} ${fmt(inset+.4)}H${fmt(w-inset-1.3)}" stroke="${light}" stroke-width=".35" opacity=".57"/>
    <path d="M${fmt(inset+.9)} ${fmt(h-inset-.38)}H${fmt(w-inset-1)}" stroke="${copper}" stroke-width=".33" opacity=".9"/>
    <path d="M${fmt(t+.1)} .85H${fmt(w-t-.2)}" stroke="#fff0d0" stroke-width=".32" opacity=".65"/>
    <path d="M.8 ${fmt(h*.28)}V${fmt(h*.65)}M${fmt(w-.9)} ${fmt(h*.38)}V${fmt(h*.72)}" stroke="${light}" stroke-width=".45" opacity=".78"/>
    <path d="M${fmt(w*.17)} ${fmt(h*.43)}L${fmt(w*.41)} ${fmt(h*.4)}" stroke="${mix(c,'#d8c8a9',.45)}" stroke-width=".3" opacity=".46"/>
    ${etching}
  </g>`;
}

function paperLayers(p){
  const {w,h,c,id}=frame(p); if(h<=2.5||w<8)return tiny(p);
  // One continuous ink slab. Paper layers are internal fibre/veil fields,
  // never a second outline or a transverse gap that could imply another note.
  const gain=longCutGain(w,h), sl=Math.min(w*(.13+.22*gain),h*.32), cutY=h*.28;
  const outline=`M${fmt(sl)} .3H${fmt(w-.35)}V${fmt(h-cutY)}L${fmt(w-sl)} ${fmt(h-.3)}H.35V${fmt(cutY)}Z`;
  const bone=mix(c,'#e9ddc6',.82), warm=mix(c,'#bd8c65',.48), pale=mix(c,'#f8ecd4',.72), dark=mix(c,'#19251d',.45);
  const fibres=Array.from({length:6},(_,i)=>{
    const y=h*(.24+i*.105),x=1.4+(i%3)*.45,length=w*(.29+(i%3)*.075);
    return `<path d="M${fmt(x)} ${fmt(y)}Q${fmt(x+length*.45)} ${fmt(y-h*.013)} ${fmt(x+length)} ${fmt(y+h*.009)}" stroke="${i%2?warm:bone}" stroke-width=".22" opacity="${i%2?.31:.22}" fill="none"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="${id}-front" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${mix(c,'#e9d8b8',.23)}"/><stop offset=".2" stop-color="${c}"/><stop offset=".72" stop-color="${dark}"/><stop offset="1" stop-color="${mix(c,'#ba8963',.3)}"/></linearGradient>
    <linearGradient id="${id}-paper-veil" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bone}" stop-opacity=".29"/><stop offset=".52" stop-color="${bone}" stop-opacity=".08"/><stop offset="1" stop-color="${bone}" stop-opacity="0"/></linearGradient>
    <clipPath id="${id}-single-cut"><path d="${outline}"/></clipPath>
  </defs>
  <path d="${outline}" fill="url(#${id}-front)" stroke="${mix(c,'#1b211b',.45)}" stroke-width=".4"/>
  <g clip-path="url(#${id}-single-cut)">
    <path d="M${fmt(sl+.5)} .8H${fmt(w*.76)}L${fmt(w*.61)} ${fmt(h*.32)}L${fmt(w*.17)} ${fmt(h*.43)}L.9 ${fmt(cutY+.2)}Z" fill="url(#${id}-paper-veil)"/>
    <path d="M${fmt(w*.12)} ${fmt(h*.63)}Q${fmt(w*.31)} ${fmt(h*.65)} ${fmt(w*.48)} ${fmt(h*.84)}L${fmt(w*.32)} ${fmt(h*.91)}L${fmt(w*.1)} ${fmt(h*.78)}Z" fill="${bone}" opacity=".095"/>
    <path d="M${fmt(sl+.45)} .86L1.05 ${fmt(cutY+.3)}V${fmt(h-1.1)}H${fmt(w*.33)}" stroke="${pale}" stroke-width=".43" opacity=".72" fill="none"/>
    <path d="M${fmt(w-1.05)} ${fmt(h-cutY-.35)}L${fmt(w-sl-.5)} ${fmt(h-.9)}" stroke="${warm}" stroke-width=".55" opacity=".88" fill="none"/>
    <path d="M${fmt(sl+.65)} .85H${fmt(w*.62)}" stroke="${pale}" stroke-width=".42" opacity=".82"/>
    ${fibres}
    <path d="M${fmt(w*.73)} ${fmt(h*.23)}Q${fmt(w*.8)} ${fmt(h*.4)} ${fmt(w*.68)} ${fmt(h*.61)}" stroke="${mix(c,'#f3e5ca',.5)}" stroke-width=".27" opacity=".38" fill="none"/>
  </g>`;
}

/* Production adaptation: ordinary short-note geometry is retained verbatim.
 * Very narrow real overlap lanes use the same design at a 12px logical width,
 * compressed into the original physical width. No inset can turn negative and
 * no musical duration/pitch/lane geometry is widened. <=3px uses bounded
 * family-coloured micro geometry instead of squeezing large inner rectangles.
 * This pure fragment factory has no DOM, animation, audio or cache ownership. */
const productionDefaults=Object.freeze({main:'#34483e',other:'#98553e',pale:'#f2ddbc',deep:'#101914'});
const productionNumber=value=>Number(value.toFixed(4));
function productionHex(value,fallback){
  const match=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(typeof value==='string'?value:'');
  if(!match)return fallback;
  return '#'+(match[1].length===3?match[1].split('').map(x=>x+x).join(''):match[1]).toLowerCase();
}
function productionMix(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function productionMicro(p,variant){
  const {w,h,color,uid}=p,round=productionNumber;
  const x=Math.min(.12,w*.08),y=Math.min(.12,h*.13),cut=Math.min(w*.08,h*.25);
  const right=w-x,bottom=h-y,id=uid+'-micro',pale=productionMix(color,productionDefaults.pale,.58),deep=productionMix(color,productionDefaults.deep,.45);
  const outline=variant==='C'
    ?`M${round(x+cut)} ${round(y)}H${round(right)}L${round(right-cut)} ${round(bottom)}H${round(x)}Z`
    :variant==='B'
      ?`M${round(x)} ${round(y)}H${round(right)}V${round(bottom)}H${round(x)}Z`
      :`M${round(x+cut)} ${round(y)}H${round(right-cut)}L${round(right)} ${round(y+cut*.5)}V${round(bottom-cut*.5)}L${round(right-cut)} ${round(bottom)}H${round(x+cut)}L${round(x)} ${round(bottom-cut*.5)}V${round(y+cut*.5)}Z`;
  const stroke=Math.min(.32,h*.18,w*.12),start=x+cut*.5,end=Math.max(start,right-cut*.5);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${pale}"/><stop offset=".38" stop-color="${color}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs><path d="${outline}" fill="url(#${id})"/><path d="M${round(start)} ${round(y+stroke*.6)}H${round(end)}" stroke="${pale}" stroke-width="${round(stroke)}" opacity=".9"/>${variant==='B'?`<path d="M${round(start)} ${round(bottom-stroke*.6)}H${round(end)}" stroke="${deep}" stroke-width="${round(stroke)}" opacity=".8"/>`:''}`;
}
function productionRender(render,variant){
  return (input={})=>{
    const w=Number(input.w),h=Number(input.h);
    if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return '';
    const p={...input,w,h,color:productionHex(input.color,productionDefaults.main),secondary:productionHex(input.secondary,productionDefaults.other),uid:'sn-'+String(input.uid??'fragment').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)};
    if(h<=3)return productionMicro(p,variant);
    const logicalWidth=Math.max(12,w),fragment=render({...p,w:logicalWidth});
    return logicalWidth===w?fragment:`<g transform="scale(${productionNumber(w/logicalWidth)} 1)">${fragment}</g>`;
  };
}

const VARIANTS = Object.freeze([
  Object.freeze({id:'03-A',theme:'ink',name:'锋口墨钉',tagline:'湿墨亮脊 · 铜口削锋',shape:'硬削角短钉，亮面聚在上脊',render:productionRender(inkPin,'A')}),
  Object.freeze({id:'03-B',theme:'ink',name:'朱砂印匣',tagline:'阶角嵌框 · 内凹墨心',shape:'阶角印匣，薄铜框包住深墨',render:productionRender(sealCase,'B')}),
  Object.freeze({id:'03-C',theme:'ink',name:'绢纸错层',tagline:'斜切墨面 · 纸纤内嵌',shape:'单体连续纸墨 · 内部绢纸层理',render:productionRender(paperLayers,'C')}),
]);

return VARIANTS;})();
const SHORT_SAND=(()=>{/* Approved short-note production copy; source designs remain in the isolated art29 preview folder. */
/* 06 沙金风蚀 · short-note concept fragments only. */
const fmt = n => Number(n.toFixed(3));
// Keep approved8/14/24px proportions, then grow transverse cuts with aspect
// ratio.24..48px is a smooth handover rather than a threshold shape jump.
const longCutGain=(w,h)=>Math.max(0,Math.min(1,(h/w-1)/5))*Math.max(0,Math.min(1,(h-24)/24));
const mix = (a,b,t) => {
  const hex = s => /^#[\da-f]{6}$/i.test(s) ? s.slice(1) : /^#[\da-f]{3}$/i.test(s) ? s.slice(1).split('').map(x=>x+x).join('') : '3f6a64';
  const x=hex(a),y=hex(b);
  return '#'+[0,2,4].map(i=>Math.round(parseInt(x.slice(i,i+2),16)*(1-t)+parseInt(y.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
};
const frame = p => ({w:Math.max(.1,Number(p.w)||30),h:Math.max(.1,Number(p.h)||14),c:p.color||'#3f6a64',s:p.secondary||'#ac742e',id:String(p.uid||'sand').replace(/[^a-zA-Z0-9_-]/g,'_')});
function tiny(p){
  const {w,h,c,id}=frame(p), inset=Math.min(.16,h*.1);
  return `<defs><linearGradient id="${id}-tiny" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${mix(c,'#fff0bc',.78)}"/><stop offset=".4" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,'#25270f',.4)}"/></linearGradient></defs><rect x=".12" y="${fmt(inset)}" width="${fmt(Math.max(.1,w-.24))}" height="${fmt(Math.max(.1,h-inset*2))}" fill="url(#${id}-tiny)"/>`;
}

function amberSlice(p){
  const {w,h,c,id}=frame(p); if(h<=2.5||w<8)return tiny(p);
  const gain=longCutGain(w,h), k=Math.min(h*.28,w*(.14+.19*gain)), cutY=h*.28, d=`M${fmt(k)} .28H${fmt(w-k)}L${fmt(w-.28)} ${fmt(cutY)}V${fmt(h-cutY)}L${fmt(w-k)} ${fmt(h-.28)}H${fmt(k)}L.28 ${fmt(h-cutY)}V${fmt(cutY)}Z`;
  const gold=mix(c,'#e0ae55',.57), pale=mix(c,'#fff2c0',.8), deep=mix(c,'#182b24',.55);
  const dust=Array.from({length:9},(_,i)=>{
    const x=2.2+((i*7.4)%(Math.max(1,w-4.4))), y=1.3+((i*3.1)%(Math.max(1,h-2.6)));
    return `<path d="M${fmt(x)} ${fmt(y)}l${fmt(.25+(i%3)*.18)} ${fmt((i%2?.15:-.14))}" stroke="${i%2?pale:deep}" stroke-width=".25" opacity="${i%2?.5:.35}"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="${id}-core" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${gold}"/><stop offset=".19" stop-color="${mix(c,'#eed495',.45)}"/><stop offset=".42" stop-color="${mix(c,'#e2bb66',.23)}"/><stop offset=".75" stop-color="${c}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
    <linearGradient id="${id}-facet" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${pale}" stop-opacity=".74"/><stop offset=".34" stop-color="${gold}" stop-opacity=".3"/><stop offset=".58" stop-color="${pale}" stop-opacity=".16"/><stop offset="1" stop-color="${deep}" stop-opacity=".27"/></linearGradient>
    <clipPath id="${id}-gem"><path d="${d}"/></clipPath>
  </defs>
  <path d="${d}" fill="url(#${id}-core)" stroke="${mix(c,'#70603a',.48)}" stroke-width=".5"/>
  <g clip-path="url(#${id}-gem)">
    <path d="M${fmt(k)} .3H${fmt(w-k)}L${fmt(w-k-1.7)} ${fmt(h*.3)}H${fmt(k+1.6)}Z" fill="${pale}" opacity=".42"/>
    <path d="M.5 ${fmt(cutY)}L${fmt(k+1.7)} ${fmt(h*.3)}L${fmt(k+1.5)} ${fmt(h*.68)}L.5 ${fmt(h-cutY)}Z" fill="${gold}" opacity=".57"/>
    <path d="M${fmt(w-k)} .4L${fmt(w-k-1.7)} ${fmt(h*.3)}L${fmt(w-k-2.6)} ${fmt(h*.73)}L${fmt(w-k)} ${fmt(h-.35)}L${fmt(w-.4)} ${fmt(h-cutY)}V${fmt(cutY)}Z" fill="url(#${id}-facet)"/>
    <path d="M${fmt(k+1.5)} ${fmt(h*.31)}L${fmt(w*.48)} ${fmt(h*.49)}L${fmt(w-k-2.3)} ${fmt(h*.34)}" stroke="${pale}" stroke-width=".38" opacity=".77" fill="none"/>
    <path d="M${fmt(k+1)} ${fmt(h*.73)}L${fmt(w*.43)} ${fmt(h*.56)}L${fmt(w-k-1)} ${fmt(h*.77)}" stroke="${mix(c,'#f7d48a',.55)}" stroke-width=".32" opacity=".66" fill="none"/>
    <path d="M${fmt(k+.2)} .83H${fmt(w-k-.1)}" stroke="#fff5d4" stroke-width=".43" opacity=".94"/>
    ${dust}
    <path d="M${fmt(k+.5)} ${fmt(h-.85)}H${fmt(w-k-.4)}" stroke="${gold}" stroke-width=".32" opacity=".85"/>
  </g>`;
}

function weatheredChannel(p){
  const {w,h,c,id}=frame(p); if(h<=2.5||w<8)return tiny(p);
  const corner=Math.min(.9,h*.14), bite=Math.min(1.45,w*.075), y1=h*.31,y2=h*.44,y3=h*.57,y4=h*.71;
  const d=`M${fmt(corner)} .3H${fmt(w-corner)}Q${fmt(w-.3)} .3 ${fmt(w-.3)} ${fmt(corner)}V${fmt(y1)}L${fmt(w-bite)} ${fmt(y2)}V${fmt(y3)}L${fmt(w-.3)} ${fmt(y4)}V${fmt(h-corner)}Q${fmt(w-.3)} ${fmt(h-.3)} ${fmt(w-corner)} ${fmt(h-.3)}H${fmt(corner)}Q.3 ${fmt(h-.3)} .3 ${fmt(h-corner)}V${fmt(y4)}L${fmt(bite)} ${fmt(y3)}V${fmt(y2)}L.3 ${fmt(y1)}V${fmt(corner)}Q.3 .3 ${fmt(corner)} .3Z`;
  const rim=mix(c,'#d8aa53',.72), pale=mix(c,'#fff0b6',.83), deep=mix(c,'#132923',.55), inset=Math.min(1.8,h*.2), end=Math.min(3.0,w*.14);
  const ticks=Array.from({length:3},(_,i)=>{
    const y=inset+(h-inset*2)*(i+.5)/3;
    return `<path d="M1.02 ${fmt(y)}H${fmt(end-.45)}M${fmt(w-end+.45)} ${fmt(y-.16)}H${fmt(w-1.02)}" stroke="${i%2?deep:pale}" stroke-width=".27" opacity=".6"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="${id}-bronze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${pale}"/><stop offset=".14" stop-color="${rim}"/><stop offset=".43" stop-color="${mix(c,'#7f6537',.5)}"/><stop offset=".67" stop-color="${mix(c,'#302c15',.48)}"/><stop offset="1" stop-color="${rim}"/></linearGradient>
    <linearGradient id="${id}-ore" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${deep}"/><stop offset=".2" stop-color="${mix(c,'#142b27',.24)}"/><stop offset=".48" stop-color="${c}"/><stop offset=".8" stop-color="${deep}"/><stop offset="1" stop-color="${mix(c,'#d1ad62',.34)}"/></linearGradient>
    <clipPath id="${id}-channel"><path d="${d}"/></clipPath>
  </defs>
  <path d="${d}" fill="url(#${id}-bronze)" stroke="${mix(c,'#4c4827',.49)}" stroke-width=".5"/>
  <g clip-path="url(#${id}-channel)">
    <rect x="${fmt(end)}" y="${fmt(inset)}" width="${fmt(w-end*2)}" height="${fmt(h-inset*2)}" rx=".45" fill="url(#${id}-ore)" stroke="${mix(c,'#15231a',.55)}" stroke-width=".56"/>
    <path d="M${fmt(end+.5)} ${fmt(inset+.43)}H${fmt(w-end-.5)}" stroke="${pale}" stroke-width=".34" opacity=".61"/>
    <path d="M${fmt(end+.5)} ${fmt(h-inset-.45)}H${fmt(w-end-.5)}" stroke="${rim}" stroke-width=".45" opacity=".9"/>
    <path d="M${fmt(w*.36)} ${fmt(inset+.7)}L${fmt(w*.44)} ${fmt(h*.47)}L${fmt(w*.38)} ${fmt(h-inset-.5)}M${fmt(w*.44)} ${fmt(h*.47)}L${fmt(w*.64)} ${fmt(h*.55)}" stroke="${rim}" stroke-width=".32" opacity=".68" fill="none"/>
    <path d="M${fmt(end+.65)} ${fmt(h*.55)}H${fmt(w*.3)}M${fmt(w*.69)} ${fmt(h*.4)}H${fmt(w-end-.7)}" stroke="${mix(c,'#d5ce9b',.43)}" stroke-width=".23" opacity=".5"/>
    ${ticks}
    <path d="M1 .83H${fmt(w-1.1)}" stroke="#fff1c7" stroke-width=".32" opacity=".83"/>
  </g>`;
}

function windLaminate(p){
  const {w,h,c,id}=frame(p); if(h<=2.5||w<8)return tiny(p);
  // A single wind-cut crystal body; laminae and reflected facets remain inside
  // one hull. There is no second onset edge and no full-width middle split.
  const gain=longCutGain(w,h), sl=Math.min(w*(.15+.20*gain),h*.38), cutY=h*.32;
  const outline=`M.3 .3H${fmt(w-sl)}L${fmt(w-.3)} ${fmt(cutY)}V${fmt(h-.3)}H${fmt(sl)}L.3 ${fmt(h-cutY)}Z`;
  const gold=mix(c,'#e2b45e',.58), pale=mix(c,'#fff2bc',.83), dark=mix(c,'#1d3227',.51);
  const wind=Array.from({length:5},(_,i)=>{
    const y=h*(.23+i*.125),x=1.15+(i%2)*1.2,end=w*(.63+(i%3)*.065);
    return `<path d="M${fmt(x)} ${fmt(y)}Q${fmt(w*.38)} ${fmt(y-h*.024)} ${fmt(end)} ${fmt(y-h*.012)}" stroke="${i%2?gold:pale}" stroke-width=".25" opacity="${i%2?.45:.36}" fill="none"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="${id}-single-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${pale}"/><stop offset=".12" stop-color="${mix(c,'#e2c280',.43)}"/><stop offset=".35" stop-color="${c}"/><stop offset=".74" stop-color="${mix(c,'#14372e',.36)}"/><stop offset="1" stop-color="${gold}"/></linearGradient>
    <linearGradient id="${id}-inner-facet" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${pale}" stop-opacity=".37"/><stop offset=".56" stop-color="${gold}" stop-opacity=".12"/><stop offset="1" stop-color="${dark}" stop-opacity=".22"/></linearGradient>
    <clipPath id="${id}-single-cut"><path d="${outline}"/></clipPath>
  </defs>
  <path d="${outline}" fill="url(#${id}-single-body)" stroke="${mix(c,'#253a27',.46)}" stroke-width=".4"/>
  <g clip-path="url(#${id}-single-cut)">
    <path d="M1.2 .85H${fmt(w-sl-.55)}L${fmt(w*.67)} ${fmt(h*.38)}L${fmt(w*.36)} ${fmt(h*.57)}L1.1 ${fmt(h*.31)}Z" fill="url(#${id}-inner-facet)"/>
    <path d="M${fmt(w*.76)} ${fmt(h*.18)}L${fmt(w-1.1)} ${fmt(cutY+.3)}V${fmt(h*.86)}L${fmt(w*.65)} ${fmt(h*.7)}Z" fill="${gold}" opacity=".24"/>
    <path d="M1.1 .83H${fmt(w-sl-.5)}L${fmt(w-1)} ${fmt(cutY+.15)}" stroke="#fff3c8" stroke-width=".43" opacity=".87" fill="none"/>
    <path d="M1.1 ${fmt(h-cutY-.1)}L${fmt(sl+.55)} ${fmt(h-.95)}H${fmt(w*.59)}" stroke="${gold}" stroke-width=".43" opacity=".83" fill="none"/>
    ${wind}
    <path d="M${fmt(w*.39)} ${fmt(h*.52)}L${fmt(w*.59)} ${fmt(h*.61)}L${fmt(w*.72)} ${fmt(h*.58)}" stroke="${dark}" stroke-width=".3" opacity=".42" fill="none"/>
    <path d="M${fmt(w*.7)} ${fmt(h*.13)}L${fmt(w*.77)} ${fmt(h*.44)}" stroke="${pale}" stroke-width=".35" opacity=".71"/>
  </g>`;
}

/* Production adaptation: ordinary short-note geometry is retained verbatim.
 * Very narrow real overlap lanes use the same design at a 12px logical width,
 * compressed into the original physical width. No inset can turn negative and
 * no musical duration/pitch/lane geometry is widened. <=3px uses bounded
 * family-coloured micro geometry instead of squeezing large inner rectangles.
 * This pure fragment factory has no DOM, animation, audio or cache ownership. */
const productionDefaults=Object.freeze({main:'#4b786b',other:'#c18d37',pale:'#fff0bc',deep:'#25270f'});
const productionNumber=value=>Number(value.toFixed(4));
function productionHex(value,fallback){
  const match=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(typeof value==='string'?value:'');
  if(!match)return fallback;
  return '#'+(match[1].length===3?match[1].split('').map(x=>x+x).join(''):match[1]).toLowerCase();
}
function productionMix(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function productionMicro(p,variant){
  const {w,h,color,uid}=p,round=productionNumber;
  const x=Math.min(.12,w*.08),y=Math.min(.12,h*.13),cut=Math.min(w*.08,h*.25);
  const right=w-x,bottom=h-y,id=uid+'-micro',pale=productionMix(color,productionDefaults.pale,.58),deep=productionMix(color,productionDefaults.deep,.45);
  const outline=variant==='C'
    ?`M${round(x+cut)} ${round(y)}H${round(right)}L${round(right-cut)} ${round(bottom)}H${round(x)}Z`
    :variant==='B'
      ?`M${round(x)} ${round(y)}H${round(right)}V${round(bottom)}H${round(x)}Z`
      :`M${round(x+cut)} ${round(y)}H${round(right-cut)}L${round(right)} ${round(y+cut*.5)}V${round(bottom-cut*.5)}L${round(right-cut)} ${round(bottom)}H${round(x+cut)}L${round(x)} ${round(bottom-cut*.5)}V${round(y+cut*.5)}Z`;
  const stroke=Math.min(.32,h*.18,w*.12),start=x+cut*.5,end=Math.max(start,right-cut*.5);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${pale}"/><stop offset=".38" stop-color="${color}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs><path d="${outline}" fill="url(#${id})"/><path d="M${round(start)} ${round(y+stroke*.6)}H${round(end)}" stroke="${pale}" stroke-width="${round(stroke)}" opacity=".9"/>${variant==='B'?`<path d="M${round(start)} ${round(bottom-stroke*.6)}H${round(end)}" stroke="${deep}" stroke-width="${round(stroke)}" opacity=".8"/>`:''}`;
}
function productionRender(render,variant){
  return (input={})=>{
    const w=Number(input.w),h=Number(input.h);
    if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return '';
    const p={...input,w,h,color:productionHex(input.color,productionDefaults.main),secondary:productionHex(input.secondary,productionDefaults.other),uid:'sn-'+String(input.uid??'fragment').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)};
    if(h<=3)return productionMicro(p,variant);
    const logicalWidth=Math.max(12,w),fragment=render({...p,w:logicalWidth});
    return logicalWidth===w?fragment:`<g transform="scale(${productionNumber(w/logicalWidth)} 1)">${fragment}</g>`;
  };
}

const VARIANTS = Object.freeze([
  Object.freeze({id:'06-A',theme:'sand',name:'蜜珀切片',tagline:'切角透晶 · 矿砂凝光',shape:'紧凑八角切片，内部矿脉集中反光',render:productionRender(amberSlice,'A')}),
  Object.freeze({id:'06-B',theme:'sand',name:'蚀金镶槽',tagline:'旧金包口 · 深凹矿心',shape:'微凹侧口与厚薄金边，矿心嵌入槽内',render:productionRender(weatheredChannel,'B')}),
  Object.freeze({id:'06-C',theme:'sand',name:'风刃叠晶',tagline:'单体风晶 · 内部风蚀折光',shape:'连续风切晶体 · 内部风蚀折面',render:productionRender(windLaminate,'C')}),
]);

return VARIANTS;})();
const SHORT_SPECTRAL=(()=>{/* Approved short-note production copy; source designs remain in the isolated art29 preview folder. */
/* 07 光谱拓扑：已批准短音条的生产材质，局部SVG几何。 */
const f=n=>Number(n.toFixed(3));
const rgb=hex=>{const s=hex.slice(1);return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16));};
const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const lg=(id,stops,vertical=true)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${vertical?'0':'1'}" y2="${vertical?'1':'0'}">${stops.map(([at,c,o=1])=>`<stop offset="${at}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
const cfg=p=>({color:'#55d4e6',secondary:'#aa89ed',uid:'spectral',...p});
function tiny(p){
  const {w,h,color,uid}=cfg(p),id=uid+'-tiny';
  return `<defs>${lg(id,[[0,mix(color,'#ffffff',.58)],[.4,color],[1,mix(color,'#061323',.64)]])}</defs><rect x=".25" y=".2" width="${f(w-.5)}" height="${f(h-.4)}" rx=".3" fill="url(#${id})"/><path d="M${f(w*.16)} .45H${f(w*.72)}" stroke="#edffff" stroke-width=".3" opacity=".84"/>`;
}

function opticalCrystal(input){
  const p=cfg(input),{w,h,color,secondary,uid}=p;if(h<=3)return tiny(p);
  // Short crystals keep their approved bevel. Long crystals widen their
  // horizontal shoulders with aspect ratio as well as deepening vertically;
  // the top face still spans at least 36% of the physical key width.
  const baseCut=Math.min(3.2,h*.31,w*.16),stretch=h<=24?0:Math.min(1,Math.max(0,(h/w-1)/5));
  const c=baseCut+(w*.32-baseCut)*stretch,cutY=Math.max(baseCut,h*.20),edge=mix(color,'#f4ffff',.56),deep=mix(color,'#020914',.78);
  const shell=uid+'-shell',face=uid+'-face',core=uid+'-core';
  const outer=`M${f(c)} .35H${f(w-c)}L${f(w-.35)} ${f(cutY)}V${f(h-cutY)}L${f(w-c)} ${f(h-.35)}H${f(c)}L.35 ${f(h-cutY)}V${f(cutY)}Z`;
  const inner=`M${f(c+.8)} 1.2H${f(w-c-.8)}L${f(w-1.25)} ${f(cutY+.5)}V${f(h-cutY-.6)}L${f(w-c-.8)} ${f(h-1.1)}H${f(c+.8)}L1.2 ${f(h-cutY-.6)}V${f(cutY+.5)}Z`;
  const cy=h*.51,coreH=Math.max(.7,Math.min(1.25,h*.09));
  return `<defs>
    ${lg(shell,[[0,'#e9ffff'],[.13,edge],[.37,mix(color,'#071126',.23)],[.78,deep],[1,mix(color,'#ffffff',.4)]])}
    ${lg(face,[[0,mix(color,'#061225',.2)],[.32,mix(color,'#0a172d',.58)],[.54,color],[.64,deep],[1,mix(color,'#031022',.4)]])}
    ${lg(core,[[0,color,.1],[.22,mix(color,'#ffffff',.6),.8],[.57,'#f2ffff',1],[.83,color,.9],[1,secondary,.22]],false)}
  </defs>
  <path d="${outer}" fill="url(#${shell})" stroke="${mix(color,'#ffffff',.48)}" stroke-width=".55"/>
  <path d="${inner}" fill="url(#${face})"/>
  <path d="M${f(c+.5)} .85H${f(w-c-.4)}L${f(w*.66)} ${f(cy)}H${f(w*.28)}Z" fill="${mix(color,'#f5ffff',.65)}" opacity=".27"/>
  <path d="M1.15 ${f(cutY+.3)}L${f(w*.28)} ${f(cy)}L${f(c+.7)} ${f(h-1)}L1.15 ${f(h-cutY-.3)}Z" fill="${mix(color,'#ffffff',.62)}" opacity=".48"/>
  <path d="M${f(w*.66)} ${f(cy)}L${f(w-1.1)} ${f(cutY+.3)}V${f(h-cutY-.3)}L${f(w-c-.5)} ${f(h-1.05)}Z" fill="${mix(secondary,color,.75)}" opacity=".33"/>
  <rect x="${f(w*.15)}" y="${f(cy-coreH/2)}" width="${f(w*.7)}" height="${f(coreH)}" rx="${f(coreH/2)}" fill="url(#${core})"/>
  <path d="M${f(w*.23)} ${f(h*.72)}H${f(w*.61)}M${f(w*.66)} ${f(h*.72)}H${f(w*.78)}" stroke="${edge}" stroke-width=".35" opacity=".62"/>
  <path d="M${f(w*.62)} ${f(h*.23)}L${f(w*.675)} ${f(h*.43)}L${f(w*.73)} ${f(h*.23)}L${f(w*.675)} ${f(h*.12)}Z" fill="#efffff" opacity=".9"/>
  <path d="M${f(c+.6)} .8H${f(w*.42)}" stroke="#f4ffff" stroke-width=".45" opacity=".88"/>`;
}

function holographicLatch(input){
  const p=cfg(input),{w,h,color,secondary,uid}=p;if(h<=3)return tiny(p);
  const shell=uid+'-shell',face=uid+'-face',rail=uid+'-rail';
  // The slot keeps its horizontal mouth positions, but its vertical opening
  // grows with a long note rather than staying a shallow 2.6px nick.
  const notch=Math.max(Math.min(2.6,h*.24),h*.16),r=Math.min(1.1,h*.12),edge=mix(color,'#ebffff',.57),dark=mix(color,'#020b16',.86);
  const x1=w*.27,x2=w*.43,x3=w*.65,x4=w*.81;
  const outline=`M${f(r)} .35H${f(x1)}V${f(notch)}H${f(x2)}V.35H${f(w-r)}Q${f(w-.35)} .35 ${f(w-.35)} ${f(r)}V${f(h-r)}Q${f(w-.35)} ${f(h-.35)} ${f(w-r)} ${f(h-.35)}H${f(x4)}V${f(h-notch)}H${f(x3)}V${f(h-.35)}H${f(r)}Q.35 ${f(h-.35)} .35 ${f(h-r)}V${f(r)}Q.35 .35 ${f(r)} .35Z`;
  return `<defs>
    ${lg(shell,[[0,edge],[.17,mix(color,'#08203a',.28)],[.5,dark],[.79,color],[1,mix(color,'#ffffff',.65)]])}
    ${lg(face,[[0,mix(color,'#071b2e',.48)],[.36,dark],[.67,mix(color,'#0c233e',.65)],[1,mix(color,'#020a16',.72)]])}
    ${lg(rail,[[0,color,.5],[.26,'#e8ffff',1],[.49,color,.9],[.66,secondary,.45],[1,color,.7]],false)}
  </defs>
  <path d="${outline}" fill="url(#${shell})" stroke="${mix(color,'#ffffff',.6)}" stroke-width=".45"/>
  <path d="M1.5 ${f(notch+.5)}H${f(w-1.5)}V${f(h-notch-.5)}H1.5Z" fill="url(#${face})"/>
  <path d="M1.6 ${f(h*.25)}V${f(h*.76)}H${f(w*.16)}M${f(w*.84)} ${f(h*.24)}H${f(w-1.6)}V${f(h*.75)}" fill="none" stroke="${edge}" stroke-width=".7"/>
  <path d="M${f(w*.11)} ${f(h*.43)}H${f(w*.49)}L${f(w*.57)} ${f(h*.61)}H${f(w*.9)}" fill="none" stroke="url(#${rail})" stroke-width="${f(Math.min(.95,h*.1))}"/>
  <path d="M${f(w*.19)} ${f(h*.69)}H${f(w*.44)}M${f(w*.62)} ${f(h*.32)}H${f(w*.78)}" fill="none" stroke="${mix(color,'#e3ffff',.25)}" stroke-width=".35" opacity=".76"/>
  <path d="M${f(x1+.45)} .7V${f(notch-.45)}H${f(x2-.45)}M${f(x3+.45)} ${f(h-.7)}V${f(h-notch+.45)}H${f(x4-.45)}" fill="none" stroke="${mix(color,'#ffffff',.78)}" stroke-width=".4" opacity=".9"/>
  <rect x="${f(w*.105)}" y="${f(h*.365)}" width="${f(Math.min(1.25,w*.045))}" height="${f(Math.max(.7,h*.12))}" fill="#edffff"/>
  <path d="M${f(w*.86)} ${f(h*.36)}H${f(w*.93)}M${f(w*.86)} ${f(h*.62)}H${f(w*.93)}" stroke="${mix(color,'#ffffff',.62)}" stroke-width=".4"/>`;
}

function splitDimension(input){
  const p=cfg(input),{w,h,color,secondary,uid}=p;if(h<=3)return tiny(p);
  const upper=uid+'-upper',lower=uid+'-lower',edge=mix(color,'#f2ffff',.63),dark=mix(color,'#020b19',.82);
  const gap=Math.min(1.05,h*.14),ym=h*.49,ut=ym-gap/2,bt=ym+gap/2,sl=Math.min(w*.12,3.5);
  return `<defs>
    ${lg(upper,[[0,mix(color,'#ffffff',.65)],[.16,color],[.62,mix(color,'#051831',.4)],[1,dark]])}
    ${lg(lower,[[0,mix(color,'#07172b',.52)],[.45,color],[.71,mix(color,'#f5ffff',.43)],[1,mix(color,'#040b1a',.73)]])}
  </defs>
  <path d="M${f(sl)} .4H${f(w-.5)}L${f(w-sl)} ${f(ut)}H.5Z" fill="url(#${upper})" stroke="${mix(color,'#d8ffff',.27)}" stroke-width=".5"/>
  <path d="M.5 ${f(bt)}H${f(w-sl)}L${f(w-.5)} ${f(h-.4)}H${f(sl)}Z" fill="url(#${lower})" stroke="${mix(color,'#ffffff',.43)}" stroke-width=".5"/>
  <path d="M${f(sl+.4)} .95H${f(w*.79)}L${f(w*.62)} ${f(ut-.5)}H${f(w*.17)}Z" fill="#e9ffff" opacity=".17"/>
  <path d="M${f(w*.2)} ${f(bt+.5)}H${f(w*.62)}L${f(w*.82)} ${f(h-.95)}H${f(sl+.6)}Z" fill="${mix(color,'#ffffff',.63)}" opacity=".22"/>
  <path d="M${f(w*.49)} ${f(ut-.25)}V${f(bt+.3)}" stroke="${edge}" stroke-width="1.25"/>
  <path d="M${f(sl+.5)} .75H${f(w*.73)}M${f(w*.28)} ${f(h-.7)}H${f(w-sl-.4)}" stroke="#f0ffff" stroke-width=".4" opacity=".9"/>
  <path d="M${f(w*.17)} ${f(ut-.45)}H${f(w*.4)}M${f(w*.61)} ${f(bt+.45)}H${f(w*.83)}" stroke="${secondary}" stroke-width=".45" opacity=".7"/>
  <path d="M${f(w-sl-.6)} 1.2L${f(w-1.2)} 1.2M${f(sl+.6)} ${f(h-1.2)}H1.2" stroke="${edge}" stroke-width=".6"/>
  <path d="M${f(w*.7)} ${f(bt+.7)}L${f(w*.8)} ${f(h-.8)}" stroke="${dark}" stroke-width=".45"/>`;
}


/* Production adaptation: the approved short-note material language is retained.
 * Very narrow real overlap lanes use the same design at a 12px logical width,
 * compressed into the original physical width. No inset can turn negative and
 * no musical duration/pitch/lane geometry is widened. <=3px uses bounded
 * family-coloured micro geometry instead of squeezing large inner rectangles.
 * This pure fragment factory has no DOM, animation, audio or cache ownership. */
const productionDefaults=Object.freeze({main:'#55d4e6',other:'#aa89ed',pale:'#ecffff',deep:'#071323'});
const productionNumber=value=>Number(value.toFixed(4));
function productionHex(value,fallback){
  const match=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(typeof value==='string'?value:'');
  if(!match)return fallback;
  return '#'+(match[1].length===3?match[1].split('').map(x=>x+x).join(''):match[1]).toLowerCase();
}
function productionMix(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function productionMicro(p,variant){
  const {w,h,color,uid}=p,round=productionNumber;
  const x=Math.min(.12,w*.08),y=Math.min(.12,h*.13),cut=Math.min(w*.08,h*.25);
  const right=w-x,bottom=h-y,id=uid+'-micro',pale=productionMix(color,productionDefaults.pale,.58),deep=productionMix(color,productionDefaults.deep,.45);
  const outline=variant==='C'
    ?`M${round(x+cut)} ${round(y)}H${round(right)}L${round(right-cut)} ${round(bottom)}H${round(x)}Z`
    :variant==='B'
      ?`M${round(x)} ${round(y)}H${round(right)}V${round(bottom)}H${round(x)}Z`
      :`M${round(x+cut)} ${round(y)}H${round(right-cut)}L${round(right)} ${round(y+cut*.5)}V${round(bottom-cut*.5)}L${round(right-cut)} ${round(bottom)}H${round(x+cut)}L${round(x)} ${round(bottom-cut*.5)}V${round(y+cut*.5)}Z`;
  const stroke=Math.min(.32,h*.18,w*.12),start=x+cut*.5,end=Math.max(start,right-cut*.5);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${pale}"/><stop offset=".38" stop-color="${color}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs><path d="${outline}" fill="url(#${id})"/><path d="M${round(start)} ${round(y+stroke*.6)}H${round(end)}" stroke="${pale}" stroke-width="${round(stroke)}" opacity=".9"/>${variant==='B'?`<path d="M${round(start)} ${round(bottom-stroke*.6)}H${round(end)}" stroke="${deep}" stroke-width="${round(stroke)}" opacity=".8"/>`:''}`;
}
function productionRender(render,variant){
  return (input={})=>{
    const w=Number(input.w),h=Number(input.h);
    if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return '';
    const p={...input,w,h,color:productionHex(input.color,productionDefaults.main),secondary:productionHex(input.secondary,productionDefaults.other),uid:'sn-'+String(input.uid??'fragment').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)};
    if(h<=3)return productionMicro(p,variant);
    const logicalWidth=Math.max(12,w),fragment=render({...p,w:logicalWidth});
    return logicalWidth===w?fragment:`<g transform="scale(${productionNumber(w/logicalWidth)} 1)">${fragment}</g>`;
  };
}

const VARIANTS=Object.freeze([
  {id:'07-A',theme:'spectral',name:'光核倒角',tagline:'锐切短晶，将亮度收在一枚光核。',shape:'八角削切 · 单体光学晶面',render:productionRender(opticalCrystal,'A')},
  {id:'07-B',theme:'spectral',name:'全息卡榫',tagline:'上下凹口与微细光路，短条像精密嵌件。',shape:'错位凹口 · 内凹光路截面',render:productionRender(holographicLatch,'B')},
  {id:'07-C',theme:'spectral',name:'折维双轨',tagline:'两片梯面以暗隙相隔，中脊将光合为一体。',shape:'相向梯面 · 双层暗隙与连接脊',render:productionRender(splitDimension,'C')},
]);

return VARIANTS;})();
const SHORT_MERCURY=(()=>{/* Approved short-note production copy; source designs remain in the isolated art29 preview folder. */
/* 09 引力水银：已批准短音条的生产材质。保持铂色液镜、负像暗心与手色边光。 */
const f=n=>Number(n.toFixed(3));
const rgb=hex=>{const s=hex.slice(1);return [0,2,4].map(i=>parseInt(s.slice(i,i+2),16));};
const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const lg=(id,stops,vertical=true)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${vertical?'0':'1'}" y2="${vertical?'1':'0'}">${stops.map(([at,c,o=1])=>`<stop offset="${at}" stop-color="${c}" stop-opacity="${o}"/>`).join('')}</linearGradient>`;
const cfg=p=>({color:'#c4d86f',secondary:'#4c78ed',uid:'mercury',...p});
function tiny(p){
  const {w,h,color,uid}=cfg(p),id=uid+'-tiny';
  return `<defs>${lg(id,[[0,'#e5edf3'],[.2,mix(color,'#b8c4ce',.3)],[.51,'#1c2630'],[.74,color],[1,'#a3afb9']])}</defs><rect x=".25" y=".2" width="${f(w-.5)}" height="${f(h-.4)}" rx=".4" fill="url(#${id})"/><path d="M${f(w*.17)} .5H${f(w*.62)}" stroke="#fbfdff" stroke-width=".3" opacity=".9"/>`;
}

function liquidMirror(input){
  const p=cfg(input),{w,h,color,secondary,uid}=p;if(h<=3)return tiny(p);
  const shell=uid+'-shell',well=uid+'-well',sweep=uid+'-sweep',r=Math.min(3.1,h*.25);
  const outline=`M${f(r)} .35H${f(w-r)}Q${f(w-.35)} .35 ${f(w-.35)} ${f(r)}V${f(h-r)}Q${f(w-.35)} ${f(h-.35)} ${f(w-r)} ${f(h-.35)}H${f(r)}Q.35 ${f(h-.35)} .35 ${f(h-r)}V${f(r)}Q.35 .35 ${f(r)} .35Z`;
  return `<defs>
    ${lg(shell,[[0,'#f2f8fb'],[.12,'#a9b4be'],[.3,mix(color,'#6d7985',.62)],[.44,'#121920'],[.57,'#dce5eb'],[.74,'#6d7883'],[.9,'#0b1118'],[1,mix(color,'#dfe7ec',.45)]])}
    ${lg(well,[[0,'#1b252f'],[.23,mix(color,'#101923',.81)],[.56,'#03070c'],[.78,mix(color,'#3e4a55',.68)],[1,'#1e2934']])}
    ${lg(sweep,[[0,'#f6fbff',.08],[.2,'#e9f0f4',.9],[.47,'#7c8e9b',.23],[.72,'#f5faff',.95],[1,secondary,.18]],false)}
  </defs>
  <path d="${outline}" fill="url(#${shell})" stroke="${mix(color,'#f5f8ff',.55)}" stroke-width=".55"/>
  <rect x="1.5" y="1.35" width="${f(w-3)}" height="${f(h-2.7)}" rx="${f(Math.max(.6,r-1))}" fill="url(#${well})"/>
  <path d="M1.6 ${f(h*.24)}C${f(w*.32)} ${f(h*.05)} ${f(w*.58)} ${f(h*.55)} ${f(w-1.6)} ${f(h*.24)}V${f(h*.5)}C${f(w*.64)} ${f(h*.77)} ${f(w*.29)} ${f(h*.31)} 1.6 ${f(h*.5)}Z" fill="url(#${sweep})"/>
  <path d="M1.7 ${f(h*.26)}C${f(w*.32)} ${f(h*.08)} ${f(w*.62)} ${f(h*.51)} ${f(w-1.7)} ${f(h*.26)}" fill="none" stroke="#eff6fb" stroke-width=".45" opacity=".8"/>
  <path d="M2 ${f(h*.68)}Q${f(w*.48)} ${f(h*.9)} ${f(w-2)} ${f(h*.62)}" fill="none" stroke="${color}" stroke-width="${f(Math.min(.8,h*.09))}" opacity=".95"/>
  <path d="M${f(r+.4)} .8H${f(w*.44)}M${f(w*.65)} ${f(h-.8)}H${f(w-r-.4)}" stroke="#fbfdff" stroke-width=".45" opacity=".9"/>
  <path d="M1.05 ${f(r+.25)}V${f(h-r-.25)}" stroke="${color}" stroke-width=".7"/>
  <path d="M${f(w-1.05)} ${f(r+.25)}V${f(h-r-.25)}" stroke="${mix(color,'#e5edf3',.5)}" stroke-width=".4" opacity=".9"/>`;
}

function suspendedFrame(input){
  const p=cfg(input),{w,h,color,secondary,uid}=p;if(h<=3)return tiny(p);
  // A long frame widens its diagonal shoulder with aspect ratio, so the dark
  // opening is visibly chamfered rather than a rectangle with tiny clipped
  // corners. <=24px retains the approved short-note width and material.
  const baseCut=Math.min(2.6,h*.26,w*.24),stretch=h<=24?0:Math.min(1,Math.max(0,(h/w-1)/5));
  const shell=uid+'-shell',edge=uid+'-edge',c=baseCut+(w*.34-baseCut)*stretch,cutY=Math.max(baseCut,h*.18),b=Math.min(2.1,h*.24);
  const outer=`M${f(c)} .35H${f(w-c)}L${f(w-.35)} ${f(cutY)}V${f(h-cutY)}L${f(w-c)} ${f(h-.35)}H${f(c)}L.35 ${f(h-cutY)}V${f(cutY)}Z`;
  const inner=`M${f(c+.45)} ${f(b)}H${f(w-c-.45)}L${f(w-b)} ${f(cutY+.45)}V${f(h-cutY-.45)}L${f(w-c-.45)} ${f(h-b)}H${f(c+.45)}L${f(b)} ${f(h-cutY-.45)}V${f(cutY+.45)}Z`;
  return `<defs>
    ${lg(shell,[[0,'#eff6fc'],[.11,'#cbd5de'],[.31,'#27323d'],[.48,mix(color,'#87949f',.65)],[.66,'#080e15'],[.9,'#c1ced9'],[1,'#f4f8fc']])}
    ${lg(edge,[[0,color],[.18,'#fbfdff'],[.35,'#72818f'],[.58,'#070c12'],[.82,'#e5edf5'],[1,secondary]],false)}
  </defs>
  <path d="${outer} ${inner}" fill="url(#${shell})" fill-rule="evenodd" stroke="${mix(color,'#dce7f2',.5)}" stroke-width=".45"/>
  <path d="${inner}" fill="#010408" fill-opacity=".48" stroke="#090f16" stroke-width=".7"/>
  <path d="M${f(c+.35)} .85H${f(w-c-.35)}M${f(c+.35)} ${f(h-.8)}H${f(w-c-.35)}" stroke="url(#${edge})" stroke-width=".55"/>
  <path d="M${f(b+.7)} ${f(h*.34)}L${f(w*.63)} ${f(h*.28)}M${f(w*.39)} ${f(h*.72)}L${f(w-b-.7)} ${f(h*.66)}" stroke="#eff7fc" stroke-width=".35" opacity=".45"/>
  <path d="M${f(b+.8)} ${f(h*.65)}H${f(w*.38)}" stroke="${color}" stroke-width=".6" opacity=".8"/>
  <path d="M.85 ${f(cutY+.3)}V${f(h-cutY-.3)}M${f(w-.9)} ${f(cutY+.3)}V${f(h-cutY-.3)}" stroke="${color}" stroke-width=".65"/>
  <path d="M${f(w*.7)} ${f(b+.3)}H${f(w*.82)}" stroke="#f9fdff" stroke-width=".55" opacity=".8"/>`;
}

function displacedChrome(input){
  const p=cfg(input),{w,h,color,secondary,uid}=p;if(h<=3)return tiny(p);
  const shell=uid+'-shell',left=uid+'-left',right=uid+'-right',c=Math.min(4,h*.32),small=Math.min(1.8,h*.18);
  const seamTop=w*.43,seamBottom=w*.6;
  const outline=`M${f(small)} .35H${f(w-c)}L${f(w-.35)} ${f(c)}V${f(h-small)}L${f(w-small)} ${f(h-.35)}H${f(c)}L.35 ${f(h-c)}V${f(small)}Z`;
  return `<defs>
    ${lg(shell,[[0,'#e7f0f7'],[.19,mix(color,'#aab5bf',.6)],[.43,'#1a242e'],[.58,'#c7d0d9'],[.8,'#5c6974'],[1,'#0b1119']])}
    ${lg(left,[[0,'#aab9c5'],[.2,'#eff6fc'],[.36,mix(color,'#8c9ca8',.7)],[.53,'#111922'],[.9,'#344350'],[1,'#d3dee7']])}
    ${lg(right,[[0,'#0a1017'],[.25,mix(color,'#243441',.78)],[.52,'#dbe6ed'],[.63,'#f8fbfe'],[.76,'#677d8f'],[1,'#050a11']],false)}
  </defs>
  <path d="${outline}" fill="url(#${shell})" stroke="${mix(color,'#e6eff7',.5)}" stroke-width=".55"/>
  <path d="M${f(small+.7)} 1.15H${f(seamTop-.45)}L${f(seamBottom-.5)} ${f(h-1.1)}H${f(c+.55)}L1.2 ${f(h-c-.4)}V${f(small+.6)}Z" fill="url(#${left})"/>
  <path d="M${f(seamTop+.4)} 1.15H${f(w-c-.35)}L${f(w-1.2)} ${f(c+.3)}V${f(h-small-.35)}L${f(w-small-.6)} ${f(h-1.1)}H${f(seamBottom+.5)}Z" fill="url(#${right})"/>
  <path d="M${f(seamTop)} .9L${f(seamBottom)} ${f(h-.8)}" stroke="#03070c" stroke-width=".95"/>
  <path d="M${f(seamTop-.65)} 1.1L${f(seamBottom-.65)} ${f(h-1)}" stroke="${color}" stroke-width=".5" opacity=".9"/>
  <path d="M${f(small+.8)} .8H${f(w*.36)}M${f(w*.68)} ${f(h-.8)}H${f(w-small-.7)}" stroke="#f5fbff" stroke-width=".5"/>
  <path d="M1.1 ${f(small+.7)}V${f(h-c-.7)}L${f(c+.4)} ${f(h-1.1)}" fill="none" stroke="${color}" stroke-width=".75"/>
  <path d="M${f(w-c+.2)} 1.1L${f(w-1)} ${f(c+.45)}" stroke="${secondary}" stroke-width=".55" opacity=".5"/>
  <path d="M${f(w*.22)} ${f(h*.67)}H${f(w*.37)}" stroke="#d5e5f0" stroke-width=".35" opacity=".58"/>`;
}


/* Production adaptation: the approved short-note material language is retained.
 * Very narrow real overlap lanes use the same design at a 12px logical width,
 * compressed into the original physical width. No inset can turn negative and
 * no musical duration/pitch/lane geometry is widened. <=3px uses bounded
 * family-coloured micro geometry instead of squeezing large inner rectangles.
 * This pure fragment factory has no DOM, animation, audio or cache ownership. */
const productionDefaults=Object.freeze({main:'#c4d86f',other:'#4c78ed',pale:'#eff7fe',deep:'#0a1018'});
const productionNumber=value=>Number(value.toFixed(4));
function productionHex(value,fallback){
  const match=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(typeof value==='string'?value:'');
  if(!match)return fallback;
  return '#'+(match[1].length===3?match[1].split('').map(x=>x+x).join(''):match[1]).toLowerCase();
}
function productionMix(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function productionMicro(p,variant){
  const {w,h,color,uid}=p,round=productionNumber;
  const x=Math.min(.12,w*.08),y=Math.min(.12,h*.13),cut=Math.min(w*.08,h*.25);
  const right=w-x,bottom=h-y,id=uid+'-micro',pale=productionMix(color,productionDefaults.pale,.58),deep=productionMix(color,productionDefaults.deep,.45);
  const outline=variant==='C'
    ?`M${round(x+cut)} ${round(y)}H${round(right)}L${round(right-cut)} ${round(bottom)}H${round(x)}Z`
    :variant==='B'
      ?`M${round(x)} ${round(y)}H${round(right)}V${round(bottom)}H${round(x)}Z`
      :`M${round(x+cut)} ${round(y)}H${round(right-cut)}L${round(right)} ${round(y+cut*.5)}V${round(bottom-cut*.5)}L${round(right-cut)} ${round(bottom)}H${round(x+cut)}L${round(x)} ${round(bottom-cut*.5)}V${round(y+cut*.5)}Z`;
  const stroke=Math.min(.32,h*.18,w*.12),start=x+cut*.5,end=Math.max(start,right-cut*.5);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${pale}"/><stop offset=".38" stop-color="${color}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs><path d="${outline}" fill="url(#${id})"/><path d="M${round(start)} ${round(y+stroke*.6)}H${round(end)}" stroke="${pale}" stroke-width="${round(stroke)}" opacity=".9"/>${variant==='B'?`<path d="M${round(start)} ${round(bottom-stroke*.6)}H${round(end)}" stroke="${deep}" stroke-width="${round(stroke)}" opacity=".8"/>`:''}`;
}
function productionRender(render,variant){
  return (input={})=>{
    const w=Number(input.w),h=Number(input.h);
    if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return '';
    const p={...input,w,h,color:productionHex(input.color,productionDefaults.main),secondary:productionHex(input.secondary,productionDefaults.other),uid:'sn-'+String(input.uid??'fragment').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)};
    if(h<=3)return productionMicro(p,variant);
    const logicalWidth=Math.max(12,w),fragment=render({...p,w:logicalWidth});
    return logicalWidth===w?fragment:`<g transform="scale(${productionNumber(w/logicalWidth)} 1)">${fragment}</g>`;
  };
}

const VARIANTS=Object.freeze([
  {id:'09-A',theme:'mercury',name:'月汞镜粒',tagline:'软角液镜里，铂色反光压入一枚短条。',shape:'近矩形软角 · 内凹镜面与液态反射',render:productionRender(liquidMirror,'A')},
  {id:'09-B',theme:'mercury',name:'负像悬框',tagline:'明亮薄壳包住暗心，手色只沿镜框流动。',shape:'削角薄框 · 负像空腔与细反射槽',render:productionRender(suspendedFrame,'B')},
  {id:'09-C',theme:'mercury',name:'液铬错面',tagline:'非对称折镜与一线暗缝，让短条有锋利体积。',shape:'偏置切角 · 双折镜面与斜向暗缝',render:productionRender(displacedChrome,'C')},
]);

return VARIANTS;})();
const SHORT_ANALOG=(()=>{/* Approved short-note production copy; source designs remain in the isolated art29 preview folder. */
/* 10 磁带余像 · three static short-note proposals.
   Design fragments only. No DOM, animation, audio, filters or production wiring.
   All geometry stays in the supplied musical-duration rectangle. */

const PAPER = '#f3dfb5';
const DARK = '#172f2e';
const n = value => Number(value.toFixed(3));

function elongatedSlant(shortSlant, w, h) {
  // Preserve 8/14/24px faces exactly, then let genuinely tall aspect ratios
  // reveal a broader diagonal. The horizontal reach stays below .4w, even
  // when the existing narrow-lane wrapper compresses the logical geometry.
  const aspectGain = Math.min(1, Math.max(0, (h/w-1)/5));
  const heightGain = Math.min(1, Math.max(0, (h-24)/56));
  return shortSlant + (w*.33-shortSlant)*aspectGain*heightGain;
}

function rgb(value, fallback) {
  const text = typeof value === 'string' ? value : fallback;
  const match = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(text);
  const hex = match ? match[1] : fallback.slice(1);
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex;
  return [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16));
}

function blend(first, second, amount) {
  const a = rgb(first, '#286d70'), b = rgb(second, '#f3dfb5');
  return '#' + a.map((value, index) => Math.round(value + (b[index] - value) * amount).toString(16).padStart(2, '0')).join('');
}

function inputs({w, h, color, secondary, uid, light}) {
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
  if (typeof uid !== 'string' || !/^[A-Za-z_][\w-]*$/.test(uid)) throw TypeError('A unique SVG-safe uid is required');
  const main = blend(color, color, 0);
  return {w, h, uid, main, other:blend(secondary || '#c35b3e', secondary || '#c35b3e', 0), light:light === true};
}

function tiny(p, mode) {
  const {w, h, main, other} = p;
  const edge = blend(main, PAPER, .67), low = blend(main, DARK, .5);
  const cap = Math.min(2, w * .1);
  return `<rect x=".15" y=".15" width="${n(Math.max(.1,w-.3))}" height="${n(Math.max(.1,h-.3))}" fill="${main}"/>
    <path d="M.2 .35H${n(w-.2)}" stroke="${edge}" stroke-width=".35"/>
    <path d="M.2 ${n(h-.3)}H${n(w-.2)}" stroke="${low}" stroke-width=".35"/>
    ${mode === 'core' ? `<rect x="${n(w-cap-.15)}" y=".25" width="${n(cap)}" height="${n(Math.max(.1,h-.5))}" fill="${blend(other,PAPER,.3)}"/>` : ''}`;
}

function foilTicket(options) {
  const p = inputs(options); if (!p) return '';
  if (p.h <= 3) return tiny(p, 'ticket');
  const {w, h, main, uid, light} = p;
  const cutX = elongatedSlant(Math.min(4.4, w * .16, h * .24), w, h);
  const cutY = h * .18;
  const mid = h * .5, bite = Math.min(.9, h * .095);
  // Keep the opposed diagonal cuts legible at the actual musical height.
  // The vertical cut grows with duration; only its horizontal reach is capped
  // by physical note width. A long note must not become a rectangle with two
  // fixed-size nicks. Shallow ticket bites remain secondary surface details.
  const outline = `M${n(cutX+.35)} .35H${n(w-.4)}V${n(mid-bite)}Q${n(w-1.25)} ${n(mid)} ${n(w-.4)} ${n(mid+bite)}V${n(h-cutY-.35)}L${n(w-cutX-.35)} ${n(h-.35)}H.4V${n(mid+bite)}Q1.25 ${n(mid)} .4 ${n(mid-bite)}V${n(cutY+.35)}Z`;
  const inner = `M${n(cutX+1)} 1.25H${n(w-1.35)}V${n(h-cutY-1)}L${n(w-cutX-1)} ${n(h-1.25)}H1.35V${n(cutY+1)}Z`;
  const rim = blend(main, PAPER, light ? .7 : .79);
  const ink = blend(main, DARK, .33), face = blend(main, PAPER, .1);
  const holes = h >= 8 ? [h*.33, h*.67].map(y =>
    `<path d="M2 ${n(y-.4)}h.65v.8H2zM${n(w-2.65)} ${n(y-.4)}h.65v.8h-.65z" fill="${blend(main,DARK,.75)}" opacity=".84"/>`).join('') : '';
  const scratches = [0,1,2].map(i => `<path d="M${n(w*.19+i*3.1)} ${n(h*.67+i*.24)}h${n(w*.23)}" stroke="${PAPER}" stroke-width=".28" opacity="${.17-i*.025}"/>`).join('');
  const glint = Math.min(2.9, w*.1), gx = w*.7, gy = Math.max(1.2,h*.21);
  return `<defs>
    <linearGradient id="${uid}-ticket-foil" x1="0" y1="0" x2=".12" y2="1" gradientUnits="objectBoundingBox">
      <stop stop-color="${blend(main,PAPER,.67)}"/><stop offset=".14" stop-color="${face}"/><stop offset=".48" stop-color="${main}"/><stop offset=".78" stop-color="${blend(main,PAPER,.19)}"/><stop offset="1" stop-color="${ink}"/>
    </linearGradient>
    <linearGradient id="${uid}-ticket-laminate" x1="0" x2="1"><stop stop-color="${PAPER}" stop-opacity=".24"/><stop offset=".22" stop-color="${PAPER}" stop-opacity=".025"/><stop offset=".76" stop-color="${PAPER}" stop-opacity=".025"/><stop offset="1" stop-color="${PAPER}" stop-opacity=".17"/></linearGradient>
    <clipPath id="${uid}-ticket-clip"><path d="${outline}"/></clipPath>
  </defs>
  <path d="${outline}" fill="url(#${uid}-ticket-foil)" stroke="${blend(main,DARK,.7)}" stroke-width=".65"/>
  <g clip-path="url(#${uid}-ticket-clip)">
    <path d="${inner}" fill="url(#${uid}-ticket-laminate)" stroke="${rim}" stroke-width=".48"/>
    <path d="M${n(cutX+.5)} .65H${n(w-1)}" stroke="${blend(PAPER,'#fff8e9',.65)}" stroke-width=".55"/>
    <path d="M1.1 ${n(h-1)}H${n(w-cutX-.8)}" stroke="${blend(main,DARK,.72)}" stroke-width=".6"/>
    <path d="M${n(w*.15)} ${n(h*.3)}H${n(w*.83)}" stroke="${PAPER}" stroke-width=".35" opacity=".51"/>
    ${holes}${scratches}
    <path d="M${n(gx-glint)} ${n(gy)}H${n(gx+glint)}M${n(gx)} ${n(gy-.55)}v1.1" stroke="#fff4d4" stroke-width=".42" opacity=".9"/>
  </g>`;
}

function magneticCore(options) {
  const p = inputs(options); if (!p) return '';
  if (p.h <= 3) return tiny(p, 'core');
  const {w, h, main, other, uid} = p;
  const r = Math.min(2.2,h*.27), inset = Math.min(3.9,w*.16);
  const waist = Math.min(.7,h*.07), cy = h*.5;
  // Rounded shoulders, two short foil sleeves and a recessed horizontal rail.
  // The secondary hue occupies a narrow inlay, keeping the hand-colour face.
  const outline = `M${n(r+.4)} .4H${n(w-r-.4)}Q${n(w-.4)} .4 ${n(w-.4)} ${n(r+.4)}V${n(cy-waist)}L${n(w-.4-waist)} ${n(cy)}L${n(w-.4)} ${n(cy+waist)}V${n(h-r-.4)}Q${n(w-.4)} ${n(h-.4)} ${n(w-r-.4)} ${n(h-.4)}H${n(r+.4)}Q.4 ${n(h-.4)} .4 ${n(h-r-.4)}V${n(cy+waist)}L${n(.4+waist)} ${n(cy)}L.4 ${n(cy-waist)}V${n(r+.4)}Q.4 .4 ${n(r+.4)} .4Z`;
  const railX = inset+.6, railW = Math.max(2,w-2*railX), railH = Math.max(1.2,h*.36), railY = (h-railH)/2;
  const sleeve = blend(main,PAPER,.58), edge = blend(main,PAPER,.78);
  const coreDark = blend(main,DARK,.57);
  return `<defs>
    <linearGradient id="${uid}-core-face" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${blend(main,PAPER,.4)}"/><stop offset=".25" stop-color="${main}"/><stop offset=".62" stop-color="${blend(main,PAPER,.13)}"/><stop offset="1" stop-color="${blend(main,DARK,.55)}"/></linearGradient>
    <linearGradient id="${uid}-core-sleeve" x1="0" x2="1"><stop stop-color="${blend(sleeve,DARK,.22)}"/><stop offset=".32" stop-color="${PAPER}"/><stop offset=".5" stop-color="${sleeve}"/><stop offset="1" stop-color="${blend(main,DARK,.45)}"/></linearGradient>
    <linearGradient id="${uid}-core-rail" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${coreDark}"/><stop offset=".38" stop-color="${blend(main,DARK,.22)}"/><stop offset=".67" stop-color="${blend(main,PAPER,.24)}"/><stop offset="1" stop-color="${coreDark}"/></linearGradient>
    <clipPath id="${uid}-core-clip"><path d="${outline}"/></clipPath>
  </defs>
  <path d="${outline}" fill="url(#${uid}-core-face)" stroke="${blend(main,DARK,.7)}" stroke-width=".65"/>
  <g clip-path="url(#${uid}-core-clip)">
    <path d="M.5 .65H${n(inset)}V${n(h-.6)}H.5zM${n(w-inset)} .65H${n(w-.5)}V${n(h-.6)}H${n(w-inset)}z" fill="url(#${uid}-core-sleeve)"/>
    <rect x="${n(railX)}" y="${n(railY)}" width="${n(railW)}" height="${n(railH)}" rx="${n(Math.min(.7,railH*.25))}" fill="url(#${uid}-core-rail)" stroke="${blend(main,DARK,.7)}" stroke-width=".45"/>
    <path d="M${n(railX+.5)} ${n(railY+railH-.4)}H${n(railX+railW-.5)}" stroke="${blend(other,PAPER,.3)}" stroke-width="${n(Math.min(.8,h*.075))}"/>
    <path d="M${n(inset+.7)} 1H${n(w-inset-.7)}" stroke="${edge}" stroke-width=".5"/>
    <path d="M${n(inset+.2)} 1.3V${n(h-1.2)}M${n(w-inset-.2)} 1.3V${n(h-1.2)}" stroke="${blend(main,DARK,.68)}" stroke-width=".55"/>
    <path d="M${n(w-inset-2.2)} ${n(h*.18)}h1.5" stroke="#fff0c5" stroke-width=".65"/>
    <path d="M${n(w*.37)} ${n(h*.76)}h${n(w*.18)}" stroke="${PAPER}" stroke-width=".3" opacity=".32"/>
  </g>`;
}

function layeredSleeve(options) {
  const p = inputs(options); if (!p) return '';
  if (p.h <= 3) return tiny(p, 'sleeve');
  const {w, h, main, other, uid} = p;
  const slope = elongatedSlant(Math.min(3.9, w*.145, h*.26), w, h);
  // One continuous parallelogram is the only exterior shell. The slanted
  // sides span the full actual note height, including 80/220px sustained
  // notes. Lamination, registration and the sleeve fold stay inside it;
  // no second exterior plate or width-spanning central gap implies a re-hit.
  const outline = `M${n(slope+.4)} .4H${n(w-.4)}L${n(w-slope-.4)} ${n(h-.4)}H.4Z`;
  const inner = `M${n(slope+1.05)} 1.2H${n(w-1.25)}L${n(w-slope-1.05)} ${n(h-1.2)}H1.25Z`;
  const fold = Math.min(3,w*.13,h*.38), fx = w-1.15;
  const dark = blend(main,DARK,.58), trim = blend(main,PAPER,.67);
  const seamTopX = w-slope*.16-1.75, seamBottomX = w-slope*.87-1.75;
  const lines = [0,1,2,3].map(i => {
    const y=h*.42+i*Math.min(1.4,h*.095), start=slope+2.1+i*.28;
    const end=Math.min(w-slope-2.2,start+w*.42);
    return `<path d="M${n(start)} ${n(y)}H${n(end)}" stroke="${PAPER}" stroke-width=".26" opacity="${.18-i*.025}"/>`;
  }).join('');
  return `<defs>
    <linearGradient id="${uid}-sleeve-laminate" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${blend(other,DARK,.32)}"/><stop offset=".57" stop-color="${blend(main,PAPER,.52)}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <linearGradient id="${uid}-sleeve-front" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="${blend(main,PAPER,.36)}"/><stop offset=".2" stop-color="${main}"/><stop offset=".72" stop-color="${blend(main,PAPER,.12)}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <linearGradient id="${uid}-sleeve-fold" x1="0" x2="1"><stop stop-color="${blend(main,PAPER,.5)}"/><stop offset=".55" stop-color="${PAPER}"/><stop offset="1" stop-color="${blend(main,DARK,.24)}"/></linearGradient>
    <clipPath id="${uid}-sleeve-clip"><path d="${outline}"/></clipPath>
  </defs>
  <path d="${outline}" fill="url(#${uid}-sleeve-front)" stroke="${dark}" stroke-width=".65"/>
  <g clip-path="url(#${uid}-sleeve-clip)">
    <path d="${inner}" fill="none" stroke="${trim}" stroke-width=".45" opacity=".62"/>
    <path d="M${n(slope+.65)} .65H${n(slope+1.65)}L1.65 ${n(h-.65)}H.65Z" fill="url(#${uid}-sleeve-laminate)" opacity=".58"/>
    <path d="M${n(seamTopX)} ${n(h*.13)}L${n(seamBottomX)} ${n(h*.87)}" stroke="${blend(main,DARK,.72)}" stroke-width=".52" opacity=".72"/>
    <path d="M${n(seamTopX-.6)} ${n(h*.13)}L${n(seamBottomX-.6)} ${n(h*.87)}" stroke="${trim}" stroke-width=".32" opacity=".43"/>
    <path d="M${n(slope+.65)} .9H${n(w-1.3)}" stroke="${trim}" stroke-width=".55"/>
    <path d="M1.2 ${n(h-1)}H${n(w-slope-.9)}" stroke="${blend(main,DARK,.72)}" stroke-width=".55"/>
    ${lines}
    <path d="M${n(fx-fold)} .75H${n(fx)}L${n(fx-fold*.35)} ${n(Math.min(h*.34,fold+.75))}Z" fill="url(#${uid}-sleeve-fold)" opacity=".78"/>
    <path d="M${n(slope+1.7)} ${n(h*.21)}H${n(slope+2.9)}" stroke="#fff0cb" stroke-width=".52"/>
  </g>`;
}

/* Production adaptation: approved revision keeps one exterior silhouette;
 * Very narrow real overlap lanes use the same design at a 12px logical width,
 * compressed into the original physical width. No inset can turn negative and
 * no musical duration/pitch/lane geometry is widened. <=3px uses bounded
 * family-coloured micro geometry instead of squeezing large inner rectangles.
 * This pure fragment factory has no DOM, animation, audio or cache ownership. */
const productionDefaults=Object.freeze({main:'#286d70',other:'#c35b3e',pale:'#f3dfb5',deep:'#172f2e'});
const productionNumber=value=>Number(value.toFixed(4));
function productionHex(value,fallback){
  const match=/^#([\da-f]{3}|[\da-f]{6})$/i.exec(typeof value==='string'?value:'');
  if(!match)return fallback;
  return '#'+(match[1].length===3?match[1].split('').map(x=>x+x).join(''):match[1]).toLowerCase();
}
function productionMix(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
function productionMicro(p,variant){
  const {w,h,color,uid}=p,round=productionNumber;
  const x=Math.min(.12,w*.08),y=Math.min(.12,h*.13),cut=Math.min(w*.08,h*.25);
  const right=w-x,bottom=h-y,id=uid+'-micro',pale=productionMix(color,productionDefaults.pale,.58),deep=productionMix(color,productionDefaults.deep,.45);
  const outline=variant==='C'
    ?`M${round(x+cut)} ${round(y)}H${round(right)}L${round(right-cut)} ${round(bottom)}H${round(x)}Z`
    :variant==='B'
      ?`M${round(x)} ${round(y)}H${round(right)}V${round(bottom)}H${round(x)}Z`
      :`M${round(x+cut)} ${round(y)}H${round(right-cut)}L${round(right)} ${round(y+cut*.5)}V${round(bottom-cut*.5)}L${round(right-cut)} ${round(bottom)}H${round(x+cut)}L${round(x)} ${round(bottom-cut*.5)}V${round(y+cut*.5)}Z`;
  const stroke=Math.min(.32,h*.18,w*.12),start=x+cut*.5,end=Math.max(start,right-cut*.5);
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${pale}"/><stop offset=".38" stop-color="${color}"/><stop offset="1" stop-color="${deep}"/></linearGradient></defs><path d="${outline}" fill="url(#${id})"/><path d="M${round(start)} ${round(y+stroke*.6)}H${round(end)}" stroke="${pale}" stroke-width="${round(stroke)}" opacity=".9"/>${variant==='B'?`<path d="M${round(start)} ${round(bottom-stroke*.6)}H${round(end)}" stroke="${deep}" stroke-width="${round(stroke)}" opacity=".8"/>`:''}`;
}
function productionRender(render,variant){
  return (input={})=>{
    const w=Number(input.w),h=Number(input.h);
    if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return '';
    const p={...input,w,h,color:productionHex(input.color,productionDefaults.main),secondary:productionHex(input.secondary,productionDefaults.other),uid:'sn-'+String(input.uid??'fragment').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,120)};
    if(h<=3)return productionMicro(p,variant);
    const logicalWidth=Math.max(12,w),fragment=render({...p,w:logicalWidth});
    return logicalWidth===w?fragment:`<g transform="scale(${productionNumber(w/logicalWidth)} 1)">${fragment}</g>`;
  };
}

const VARIANTS = Object.freeze([
  Object.freeze({id:'10-A',theme:'analog',name:'箔印短票',tagline:'切角票面 · 暖箔细边与微齿孔',shape:'斜切对角 · 浅齿口',render:productionRender(foilTicket,'A')}),
  Object.freeze({id:'10-B',theme:'analog',name:'磁芯双色',tagline:'短磁芯匣 · 凹轨与细反色嵌条',shape:'软肩内收 · 双端套箍',render:productionRender(magneticCore,'B')}),
  Object.freeze({id:'10-C',theme:'analog',name:'叠帧封套',tagline:'斜切封套 · 内层压边与印刷层纹',shape:'连续斜切单体 · 内嵌封套层纹',render:productionRender(layeredSleeve,'C')}),
]);

return VARIANTS;})();
const {ART20_NOTE_DESIGNS}=(()=>{const safeHex=(value,fallback)=>/^#[0-9a-f]{6}$/i.test(value??'')?value:fallback;
const mix=(a,b,t)=>{let out='#';for(let i=1;i<7;i+=2)out+=Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0');return out;};
/** Pure bounded SVG material factories. One connected silhouette, true note
 * endpoints and a cache owned by short-note-materials; no per-frame textures. */
function renderArt20Note(style,{w,h,color,secondary,uid='note',light=true}={}){
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return '';
 const c=safeHex(color,style.colors.left),other=safeHex(secondary,style.colors.right),edge=style.colors.edge;
 const dark=mix(c,'#111e2b',.56),pale=mix(c,'#fff5d9',.62),ink=light?'#172c36':'#f2edd9';
 const id='a20'+style.number+String(uid).replace(/[^a-z0-9_-]/gi,'');
 const n=Number(style.number),x=w*.1,y=h*.12;
 const rounded=[3,6,10,11,17].includes(n),cut=[2,5,7,13,14,16].includes(n);
 const path=rounded?`M${x} 0H${w-x}Q${w} 0 ${w} ${y}V${h-y}Q${w} ${h} ${w-x} ${h}H${x}Q0 ${h} 0 ${h-y}V${y}Q0 0 ${x} 0Z`:
   cut?`M${x} 0H${w}V${h-y}L${w-x} ${h}H0V${y}Z`:
   n===18?`M${x} 0H${w-x}V${y}H${w}V${h-y}H${w-x}V${h}H${x}V${h-y}H0V${y}H${x}Z`:
   `M${x} 0H${w-x}L${w} ${y}V${h-y}L${w-x} ${h}H${x}L0 ${h-y}V${y}Z`;
 let detail='';
 const line=(d,stroke,opacity=.5,width=.55)=>`<path d="${d}" fill="none" stroke="${stroke}" opacity="${opacity}" stroke-width="${width}"/>`;
 const band=(fill,opacity=.4)=>`<path d="M0 ${h*.2}Q${w*.35} ${-h*.1} ${w} ${h*.46}V${h*.63}Q${w*.3} ${h*.22} 0 ${h*.42}Z" fill="${fill}" opacity="${opacity}"/>`;
 if(n===1){detail=band(pale,.16)+line(`M${w*.17} ${h*.18}L${w*.76} ${h*.1}`,edge,.9)+line(`M${w*.23} ${h*.7}L${w*.8} ${h*.82}`,other,.6);}
 if(n===2){detail=`<path d="M0 0H${w*.7}L${w*.28} ${h}H0Z" fill="${pale}" opacity=".2"/><path d="M${w*.74} ${h*.15}H${w*.86}V${h*.85}H${w*.74}Z" fill="${other}"/>`;}
 if(n===3){detail=`<path d="M${w*.1} ${h*.16}H${w*.8}Q${w*.5} ${h*.45} ${w*.9} ${h*.7}H${w*.22}Z" fill="${other}" opacity=".62"/>`+band(pale,.27);}
 if(n===4){detail=`<path d="M${w*.13} ${h*.15}H${w*.82}V${h*.82}H${w*.13}Z" fill="${dark}"/><path d="M0 0H${w}V${h*.15}H0Z" fill="#70baca" opacity=".7"/><path d="M${w*.84} 0H${w}V${h}H${w*.84}Z" fill="#d6ac5d" opacity=".6"/>`;}
 if(n===5){detail=`<path d="M${w*.1} ${h*.35}H${w*.9}V${h*.65}H${w*.1}Z" fill="${dark}"/>`+line(`M${w*.14} ${h*.5}H${w*.86}`,other,.95,Math.max(.4,h*.11))+line(`M0 ${h*.18}H${w}`,pale,.55);}
 if(n===6){detail=`<path d="M0 0H${w*.64}Q${w*.38} ${h*.5} ${w*.68} ${h}H0Z" fill="${other}" opacity=".6"/>`+line(`M${w*.73} ${h*.2}Q${w*.42} ${h*.1} ${w*.47} ${h*.82}`,edge,.9);}
 if(n===7){for(let i=0;i<6;i++)detail+=line(`M${w*i/6} ${h*.2}L${w*(i+.65)/6} ${h*.8}`,pale,.22,.4);detail+=`<path d="M${w*.12} ${h*.22}H${w*.22}V${h*.76}H${w*.12}Z" fill="${other}" opacity=".95"/>`;}
 if(n===8){for(let i=0;i<7;i++)detail+=`<ellipse cx="${w*(.14+.115*i)}" cy="${h*(.3+.35*(i%2))}" rx="${w*.025}" ry="${Math.min(1.2,h*.07)}" fill="${pale}" opacity=".46"/>`;detail+=line(`M${w*.18} ${h*.5}H${w*.8}`,dark,.6,h*.2);}
 if(n===9){for(let i=1;i<8;i++)detail+=line(`M${w*i/8} 0V${h}`,pale,.24,.5);for(let i=1;i<5;i++)detail+=line(`M0 ${h*i/5}H${w}`,other,.27,.5);detail+=line(`M${w*.08} ${h*.13}H${w*.92}`,edge,.9,.6);}
 if(n===10){for(let i=0;i<14;i++)detail+=line(`M${w*(i+.3)/14} ${h*(.12+.22*(i%3))}l${w*.07} ${h*.15}`,i%2?other:pale,.34,.65);detail+=band(dark,.25);}
 if(n===11){detail=band(pale,.25)+`<path d="M${w*.16} ${h*.48}Q${w*.45} ${h*.15} ${w*.83} ${h*.5}L${w*.78} ${h*.8}Q${w*.35} ${h*.6} ${w*.16} ${h*.48}Z" fill="${other}" opacity=".3"/>`;}
 if(n===12){detail=`<path d="M${w*.14} ${h*.2}H${w*.85}V${h*.8}H${w*.14}Z" fill="${dark}"/>`+line(`M${w*.07} ${h*.87}V${h*.1}H${w*.92}`,edge,.85,.65)+line(`M${w*.93} ${h*.12}V${h*.88}H${w*.1}`,other,.6,.65);}
 if(n===13){for(let i=0;i<3;i++)detail+=`<path d="M0 ${h*(.2+i*.16)}Q${w*.6} ${h*(.08+i*.16)} ${w} ${h*(.34+i*.16)}V${h*(.4+i*.16)}Q${w*.4} ${h*(.2+i*.16)} 0 ${h*(.28+i*.16)}Z" fill="${i%2?other:pale}" opacity=".25"/>`;}
 if(n===14){detail=`<path d="M0 0H${w}L${w*.67} ${h*.34}H0Z" fill="${pale}" opacity=".85"/><path d="M${w*.25} ${h*.45}H${w*.9}V${h*.8}H${w*.25}Z" fill="${dark}"/>`+line(`M${w*.1} ${h*.4}L${w*.35} ${h*.31}`,edge,.95,.65);}
 if(n===15){for(let i=0;i<4;i++)detail+=line(`M${w*.04} ${h*(.2+i*.18)}Q${w*.4} ${h*(.02+i*.2)} ${w*.96} ${h*(.25+i*.16)}`,i%2?other:pale,.3,Math.max(.45,h*.09));}
 if(n===16){detail=`<path d="M0 0H${w*.6}L${w*.32} ${h}H0Z" fill="#68cbbf" opacity=".27"/><path d="M${w*.55} 0H${w}V${h*.77}L${w*.24} ${h}Z" fill="${other}" opacity=".55"/>`+line(`M0 ${h*.65}Q${w*.45} ${h*.33} ${w} ${h*.1}`,edge,.8,.7);}
 if(n===17){detail=band(pale,.45)+`<path d="M${w*.19} ${h*.3}Q${w*.5} ${h*.15} ${w*.83} ${h*.4}V${h*.77}H${w*.22}Z" fill="${dark}" opacity=".75"/>`+line(`M${w*.1} ${h*.18}H${w*.78}`,edge,.8,.7);}
 if(n===18){for(let i=0;i<7;i++)detail+=`<path d="M${w*(.06+i*.13)} ${h*(.18+.17*(i%2))}h${w*.1}v${h*.18}h${-w*.1}Z" fill="${i%2?other:pale}" opacity=".42"/>`;}
 if(n===19){detail=band(pale,.28)+line(`M${w*.1} ${h*.84}Q${w*.3} ${h*.58} ${w*.9} ${h*.76}`,edge,.8,.7)+line(`M${w*.13} ${h*.14}H${w*.43}`,other,.9,Math.max(.5,h*.13));}
 if(n===20){for(let i=0;i<20;i++)detail+=`<ellipse cx="${w*(.07+((i*7)%19)/22)}" cy="${h*(.15+((i*3)%7)/10)}" rx="${Math.min(1,w*.021)}" ry="${Math.min(.7,h*.04)}" fill="${i%3?other:pale}" opacity=".65"/>`;}
 return `<defs><linearGradient id="${id}g" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="${pale}"/><stop offset=".18" stop-color="${c}"/><stop offset=".8" stop-color="${dark}"/><stop offset="1" stop-color="${c}"/></linearGradient><clipPath id="${id}c"><path d="${path}"/></clipPath></defs><g clip-path="url(#${id}c)"><path d="${path}" fill="url(#${id}g)"/>${h<2?'':detail}<path d="${path}" fill="none" stroke="${light?dark:edge}" stroke-width="${Math.min(.8,h*.15)}"/>${h>3?line(`M${w*.13} ${h*.09}H${w*.84}`,pale,.9,Math.min(.6,h*.09)):''}</g>`;
}
const ART20_NOTE_DESIGNS=Object.freeze(ART20_STYLES.map(style=>Object.freeze({id:style.recipe.noteSkin,designId:style.id,name:style.name,render:args=>renderArt20Note(style,args)})));

return {ART20_NOTE_DESIGNS};})();
const SN_INK=SHORT_INK;
const SN_SAND=SHORT_SAND;
const SN_SPECTRAL=SHORT_SPECTRAL;
const SN_MERCURY=SHORT_MERCURY;
const SN_ANALOG=SHORT_ANALOG;

// Stable component IDs are independent from suite recipes and palette choices.
// render is a pure local SVG fragment factory for the separate RGBA cache.
const SHORT_NOTE_COMPONENT_IDS=Object.freeze({
  '03-A':'ink-stud','03-B':'ink-seal','03-C':'ink-layers',
  '06-A':'sand-amber','06-B':'sand-inlay','06-C':'sand-blades',
  '07-A':'spectral-core','07-B':'spectral-latch','07-C':'spectral-rails',
  '09-A':'mercury-mirror','09-B':'mercury-frame','09-C':'mercury-facet',
  '10-A':'analog-foil','10-B':'analog-core','10-C':'analog-sleeve',
});
const LEGACY_SHORT_NOTE_DESIGNS=[...SN_INK,...SN_SAND,...SN_SPECTRAL,...SN_MERCURY,...SN_ANALOG].map(design=>Object.freeze({...design,designId:design.id,id:SHORT_NOTE_COMPONENT_IDS[design.id]}));
const SHORT_NOTE_DESIGNS=Object.freeze([...LEGACY_SHORT_NOTE_DESIGNS,...ART20_NOTE_DESIGNS]);


/** Static short-note materials. No audio ownership or animation loop. Geometry
 * stays on the original .note; asynchronously prepared RGBA is decoration only.
 * Cache byte counts estimate owned pixels plus encoded PNG, not browser memory. */
const SHORT_NOTE_CACHE_LIMITS=Object.freeze({entries:256,bytes:16*1024*1024,bitmapSide:1024});
const shortDesigns=new Map(SHORT_NOTE_DESIGNS.map(design=>[design.id,design]));
function shortHex(value,fallback){
  const text=String(value??'').trim();
  if(/^#[0-9a-f]{6}$/i.test(text))return text.toLowerCase();
  if(/^#[0-9a-f]{3}$/i.test(text))return '#'+[...text.slice(1)].map(c=>c+c).join('').toLowerCase();
  const rgb=text.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  return rgb?'#'+rgb.slice(1).map(n=>Math.max(0,Math.min(255,Math.round(Number(n)))).toString(16).padStart(2,'0')).join(''):fallback;
}
function shortBackgroundIsLight(css){
  // The keyboard palette and the background can be mixed independently. Match
  // the impact layer's background priority, and rebake rims only when the
  // effective ground tone changes. Older unmarked themes retain their fallback.
  for(const property of ['--mm-under','--stage-ground','--collection-ground','--atelier-ground','--craft-ground','--expansion-ground','--art-scene-color','--scene-paper']){
    const value=shortHex(css?.getPropertyValue(property),null);if(!value)continue;
    const number=parseInt(value.slice(1),16);
    return (.2126*((number>>16)&255)+.7152*((number>>8)&255)+.0722*(number&255))/255>.55;
  }
  return css?.getPropertyValue('--scene-dark').trim()!=='true';
}
function shortAbort(){const error=Error('Note material cancelled');error.name='AbortError';return error;}
async function shortRasterize({design,width,height,color,secondary,scale,light,signal},win){
  const urlApi=win.URL??URL,doc=win.document,svgUrl=urlApi.createObjectURL(new Blob([
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${design.render({w:width,h:height,color,secondary,uid:'sn',light})}</svg>`,
  ],{type:'image/svg+xml'}));
  let pngUrl;
  const decode=(src)=>new Promise((resolve,reject)=>{
    const image=new win.Image();let settled=false;
    const finish=error=>{if(settled)return;settled=true;win.clearTimeout(timer);signal?.removeEventListener('abort',abort);image.onload=image.onerror=null;if(error){image.removeAttribute?.('src');reject(error);}else resolve(image);};
    const abort=()=>finish(shortAbort()),timer=win.setTimeout(()=>finish(Error('Note material decode timed out')),10000);
    image.onload=()=>{Promise.resolve(typeof image.decode==='function'?image.decode():undefined).then(()=>finish(),finish);};
    image.onerror=()=>finish(Error('Note material image unavailable'));
    if(signal?.aborted){abort();return;}signal?.addEventListener('abort',abort,{once:true});image.src=src;
  });
  try{
    const image=await decode(svgUrl);if(signal?.aborted)throw shortAbort();
    const canvas=doc.createElement('canvas');canvas.width=Math.max(1,Math.min(SHORT_NOTE_CACHE_LIMITS.bitmapSide,Math.ceil(width*scale)));canvas.height=Math.max(1,Math.min(SHORT_NOTE_CACHE_LIMITS.bitmapSide,Math.ceil(height*scale)));
    const context=canvas.getContext('2d');if(!context)throw Error('Note material canvas unavailable');context.drawImage(image,0,0,canvas.width,canvas.height);
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(Error('Note material encoding failed')),'image/png'));
    if(signal?.aborted)throw shortAbort();pngUrl=urlApi.createObjectURL(blob);await decode(pngUrl);if(signal?.aborted)throw shortAbort();
    const url=pngUrl;pngUrl=undefined;let released=false;
    return {url,bytes:canvas.width*canvas.height*4+blob.size,dispose(){if(released)return;released=true;urlApi.revokeObjectURL(url);}};
  }finally{urlApi.revokeObjectURL(svgUrl);if(pngUrl)urlApi.revokeObjectURL(pngUrl);}
}

function createShortNoteMaterials({document:doc,window:win=doc?.defaultView??globalThis,timers=win,rasterize,maxEntries=SHORT_NOTE_CACHE_LIMITS.entries,maxBytes=SHORT_NOTE_CACHE_LIMITS.bytes}={}){
  maxEntries=Math.max(1,Math.floor(Number(maxEntries)||SHORT_NOTE_CACHE_LIMITS.entries));maxBytes=Math.max(1,Number(maxBytes)||SHORT_NOTE_CACHE_LIMITS.bytes);
  const raster=rasterize??(args=>shortRasterize(args,win));
  const cache=new Map(),queue=new Map(),main=new Map(),preview=new Map(),listeners=[],waiters=[];
  const stats={baked:0,cacheHits:0,evicted:0,stale:0,failed:0,skipped:0,maxQueue:0,maxBakeMs:0};
  let context,contextKey='',generation=0,cacheBytes=0,scheduled,flight,disposed=false,suspended=false;
  const now=()=>win.performance?.now?.()??Date.now();
  const allRows=()=>[...main.values(),...preview.values()];
  const clearImage=node=>node.style?.removeProperty?.('--sn-image');
  const finishIdle=()=>{if(!scheduled&&!queue.size&&(!flight||disposed))while(waiters.length)waiters.shift()();};
  const listen=(target,type,callback)=>{if(typeof target?.addEventListener!=='function')return;target.addEventListener(type,callback);listeners.push(()=>target.removeEventListener(type,callback));};
  const discard=entry=>{entry.dispose?.();cacheBytes-=entry.bytes;};
  const reset=()=>{
    generation++;if(scheduled!==undefined)timers.clearTimeout(scheduled);scheduled=undefined;queue.clear();flight?.abort.abort();
    for(const row of allRows()){row.key='';clearImage(row.node);}for(const entry of cache.values())entry.dispose?.();cache.clear();cacheBytes=0;finishIdle();
  };
  const use=(row,entry)=>{if(row.node.style?.getPropertyValue?.('--sn-image')!==entry.css)row.node.style?.setProperty?.('--sn-image',entry.css);};
  const makeKey=row=>[contextKey,row.width.toFixed(3),row.height.toFixed(3),row.hand].join('|');
  const isWanted=key=>allRows().some(row=>row.key===key);
  const roomFor=bytes=>{
    if(bytes>maxBytes)return false;
    while(cache.size>=maxEntries||cacheBytes+bytes>maxBytes){const victim=[...cache].find(([key])=>!isWanted(key));if(!victim)return false;cache.delete(victim[0]);discard(victim[1]);stats.evicted++;}
    return true;
  };
  const schedule=()=>{if(disposed||suspended||scheduled!==undefined||flight||!queue.size){finishIdle();return;}scheduled=timers.setTimeout(()=>{scheduled=undefined;pump();},0);};
  const enqueue=row=>{
    if(!context||disposed||suspended){row.key='';clearImage(row.node);return;}
    row.key=makeKey(row);const cached=cache.get(row.key);
    if(cached){cache.delete(row.key);cache.set(row.key,cached);stats.cacheHits++;use(row,cached);return;}
    clearImage(row.node);if(queue.has(row.key)||(flight?.key===row.key&&flight.generation===generation&&!flight.abort.signal.aborted))return;
    if(queue.size>=maxEntries){stats.skipped++;return;}
    queue.set(row.key,{key:row.key,generation,design:context.design,width:row.width,height:row.height,color:context.colors[row.hand],secondary:context.colors[row.hand==='left'?'right':'left'],scale:context.scale,light:context.light});
    stats.maxQueue=Math.max(stats.maxQueue,queue.size);schedule();
  };
  async function pump(){
    if(disposed||suspended||flight){finishIdle();return;}
    let request;while(queue.size){const first=queue.entries().next().value;queue.delete(first[0]);if(first[1].generation===generation&&isWanted(first[0])){request=first[1];break;}}
    if(!request){finishIdle();return;}
    const abort=new AbortController(),job={...request,abort};flight=job;const started=now();
    try{
      const asset=await raster({...request,signal:abort.signal});
      if(!asset||typeof asset.url!=='string'||!Number.isFinite(asset.bytes)||asset.bytes<0){asset?.dispose?.();throw Error('Invalid note material result');}
      if(disposed||suspended||job.generation!==generation||abort.signal.aborted||!isWanted(job.key)){stats.stale++;asset.dispose?.();return;}
      if(!roomFor(asset.bytes)){stats.skipped++;asset.dispose?.();return;}
      const entry={...asset,css:`url("${asset.url.replace(/["\\\r\n]/g,'')}")`};cache.set(job.key,entry);cacheBytes+=entry.bytes;stats.baked++;
      for(const row of allRows())if(row.key===job.key)use(row,entry);
    }catch(error){if(!abort.signal.aborted&&!disposed&&job.generation===generation)stats.failed++;}
    finally{stats.maxBakeMs=Math.max(stats.maxBakeMs,now()-started);if(flight===job)flight=undefined;schedule();finishIdle();}
  }
  function readRow(node,measure=false){
    let width=Number.parseFloat(node.style?.width),height=Number.parseFloat(node.style?.height);
    if(measure){const rect=node.getBoundingClientRect?.();width=rect?.width;height=rect?.height;}
    if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0)return null;
    const hand=node.classList?.contains('right')?'right':node.classList?.contains('left')?'left':'unknown';return {node,width,height,hand,key:''};
  }
  function setRows(target,nodes,measure=false){
    const next=new Map();for(const node of nodes??[]){const row=readRow(node,measure);if(row)next.set(node,row);}
    for(const node of target.keys())if(!next.has(node))clearImage(node);target.clear();for(const [node,row]of next)target.set(node,row);
    for(const row of target.values())enqueue(row);for(const key of queue.keys())if(!isWanted(key))queue.delete(key);schedule();finishIdle();
  }
  function updateNotes(changed, removed){
    if(disposed || (!changed.length && !removed.length))return;
    for(const node of removed){main.delete(node);clearImage(node);}
    for(const node of changed){
      const row=readRow(node);
      if(row){main.set(node,row);enqueue(row);}
      else {main.delete(node);clearImage(node);}
    }
    for(const key of queue.keys())if(!isWanted(key))queue.delete(key);
    schedule();finishIdle();
  }
  function refreshPreview(){const dialog=doc.getElementById?.('themeDialog');setRows(preview,dialog?.open?doc.getElementById?.('themePreview')?.querySelectorAll?.('.note'):[],true);}
  function refresh(){
    if(disposed)return;
    const design=shortDesigns.get(doc.body?.dataset?.noteSkin),css=win.getComputedStyle?.(doc.body),colors={left:shortHex(css?.getPropertyValue('--scene-left'),'#55d4e6'),right:shortHex(css?.getPropertyValue('--scene-right'),'#aa89ed'),unknown:shortHex(css?.getPropertyValue('--scene-unknown'),'#b58bd7')};
    const scale=Math.min(3,Math.max(2,Math.ceil(Number(win.devicePixelRatio)||1))),light=shortBackgroundIsLight(css);
    const nextKey=design?[design.id,colors.left,colors.right,colors.unknown,scale,light].join(':'):'';
    if(nextKey!==contextKey){reset();contextKey=nextKey;context=design?{design,colors,scale,light}:undefined;for(const row of main.values())enqueue(row);}
    refreshPreview();
  }
  const api={
    setNotes(nodes){if(!disposed)setRows(main,nodes);},updateNotes,refresh,
    whenIdle(){if(disposed||(!scheduled&&!queue.size&&!flight))return Promise.resolve();return new Promise(resolve=>waiters.push(resolve));},
    getDiagnostics(){return {...stats,cacheEntries:cache.size,cacheBytes,queued:queue.size,inFlight:flight?1:0,liveUrls:cache.size,notes:main.size,previewNotes:preview.size,skin:context?.design.id??null,limitEntries:maxEntries,limitBytes:maxBytes,disposed,suspended};},
    dispose(){if(disposed)return;disposed=true;reset();for(const remove of listeners)remove();listeners.length=0;main.clear();preview.clear();context=undefined;contextKey='';finishIdle();},
  };
  listen(doc,'pianoroll-theme-change',refresh);listen(doc,'pianoroll-theme-preview',refreshPreview);listen(doc.getElementById?.('themeDialog'),'toggle',refreshPreview);listen(win,'resize',refresh);
  listen(win,'pagehide',event=>{if(event.persisted){suspended=true;reset();}else api.dispose();});listen(win,'pageshow',event=>{if(event.persisted&&!disposed){suspended=false;contextKey='';refresh();}});
  refresh();return api;
}

return {createShortNoteMaterials};})();

export {ART20_STYLES,createImpactLayer,createShortNoteMaterials};
