window.PHYSICS_BOOK5_CH1 = {
  id: "xx2ch1",
  number: "第一章",
  title: "安培力与洛伦兹力",
  blurb: "磁场对电流和运动电荷的作用，以及质谱仪、回旋加速器。",
  color: "mint",
  cards: [
    {
      id: "xx2-ampere-force",
      title: "安培力的大小",
      subtitle: "F = BIL",
      badge: "公式",
      scene: "通电导线放在磁场中，会受到力的作用，导线被推动。",
      sceneEmoji: "🧲",
      explain: [
        "磁场对通电导线的作用力叫**安培力**。",
        "导线与磁场垂直时，`F=BIL`。",
        "B 是磁感应强度，I 是电流，L 是导线在磁场中的有效长度。",
        "导线与磁场平行时，安培力为零。"
      ],
      formula: {
        latex: "F = BIL",
        note: "B 与 I 垂直；平行时 F=0。"
      },
      symbols: [
        ["F", "安培力", "N"],
        ["B", "磁感应强度", "T"],
        ["I", "电流", "A"],
        ["L", "有效长度", "m"]
      ],
      conditions: [
        "导线与磁场垂直。",
        "L 是导线在磁场中的有效长度。"
      ],
      mnemonic: "安培力等于 BIL，平行时为零。",
      visual: "ampere-force",
      quiz: [
        {
          type: "choice",
          q: "安培力的公式是？",
          options: ["F=BIL", "F=BI/L", "F=B/IL", "F=BIL²"],
          answer: "F=BIL",
          why: "导线与磁场垂直时，安培力 F=BIL。"
        },
        {
          type: "choice",
          q: "导线与磁场平行时，安培力？",
          options: ["为零", "最大", "BIL", "无法确定"],
          answer: "为零",
          why: "导线与磁场平行时，不受安培力。"
        },
        {
          type: "choice",
          q: "电流越大，安培力？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "F=BIL，电流越大，安培力越大。"
        }
      ],
      source: "人教版选择性必修第二册 P2-6"
    },
    {
      id: "xx2-ampere-direction",
      title: "安培力的方向",
      subtitle: "左手定则",
      badge: "方法",
      scene: "改变电流方向或磁场方向，导线受力的方向也会改变。",
      sceneEmoji: "✋",
      explain: [
        "安培力方向用**左手定则**判断。",
        "伸开左手，让磁感线穿入手心，四指指电流方向，拇指指安培力方向。",
        "安培力方向总是垂直于电流方向和磁场方向。",
        "电流方向或磁场方向改变，安培力方向也改变。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "左手定则：磁感线穿手心，四指电流，拇指安培力。",
        "安培力垂直于 I 和 B。"
      ],
      mnemonic: "左手一伸，磁线穿心，四指电流，拇指受力。",
      visual: "left-hand",
      quiz: [
        {
          type: "choice",
          q: "判断安培力方向用？",
          options: ["左手定则", "右手定则", "安培定则", "楞次定律"],
          answer: "左手定则",
          why: "安培力方向用左手定则判断。"
        },
        {
          type: "choice",
          q: "左手定则中，四指指向？",
          options: ["电流方向", "磁场方向", "安培力方向", "速度方向"],
          answer: "电流方向",
          why: "左手定则中四指指电流方向，拇指指安培力方向。"
        },
        {
          type: "choice",
          q: "安培力方向与电流、磁场方向？",
          options: ["都垂直", "都平行", "与电流平行", "与磁场平行"],
          answer: "都垂直",
          why: "安培力方向同时垂直于电流方向和磁场方向。"
        }
      ],
      source: "人教版选择性必修第二册 P2-6"
    },
    {
      id: "xx2-ampere-application",
      title: "安培力的应用",
      subtitle: "电动机和磁电式仪表",
      badge: "应用",
      scene: "电动机通电后转子转动，磁电式电流表指针偏转。",
      sceneEmoji: "⚙️",
      explain: [
        "电动机利用安培力使线圈转动，把电能转化为机械能。",
        "磁电式电流表利用线圈在磁场中受力偏转，显示电流大小。",
        "改变电流方向，线圈受力方向改变。",
        "安培力是磁场对通电导线的宏观作用。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "通电线圈在磁场中受力。",
        "电流方向决定受力方向。"
      ],
      mnemonic: "电动机靠安培力转，电流表靠安培力偏。",
      visual: "ampere-force",
      quiz: [
        {
          type: "choice",
          q: "电动机利用什么力转动？",
          options: ["安培力", "洛伦兹力", "重力", "摩擦力"],
          answer: "安培力",
          why: "电动机利用磁场对通电线圈的安培力转动。"
        },
        {
          type: "choice",
          q: "改变电流方向，线圈受力方向？",
          options: ["改变", "不变", "消失", "增大"],
          answer: "改变",
          why: "安培力方向由左手定则决定，电流反向，受力反向。"
        },
        {
          type: "choice",
          q: "磁电式电流表利用？",
          options: ["线圈受安培力偏转", "电磁感应", "全反射", "衍射"],
          answer: "线圈受安培力偏转",
          why: "磁电式电流表利用线圈在磁场中受安培力偏转来显示电流。"
        }
      ],
      source: "人教版选择性必修第二册 P2-6"
    },
    {
      id: "xx2-lorentz-force",
      title: "洛伦兹力的大小",
      subtitle: "F = qvB",
      badge: "公式",
      scene: "电子射线在磁场中发生偏转，说明运动电荷受磁场力。",
      sceneEmoji: "⚡",
      explain: [
        "磁场对运动电荷的作用力叫**洛伦兹力**。",
        "速度与磁场垂直时，`F=qvB`。",
        "q 是电荷量，v 是速度，B 是磁感应强度。",
        "速度与磁场平行时，洛伦兹力为零。"
      ],
      formula: {
        latex: "F = qvB",
        note: "v 与 B 垂直；平行时 F=0。"
      },
      symbols: [
        ["F", "洛伦兹力", "N"],
        ["q", "电荷量", "C"],
        ["v", "速度", "m/s"],
        ["B", "磁感应强度", "T"]
      ],
      conditions: [
        "速度与磁场垂直。",
        "q 取电荷量大小，方向另判。"
      ],
      mnemonic: "洛伦兹力等于 qvB，平行时为零。",
      visual: "lorentz",
      quiz: [
        {
          type: "choice",
          q: "洛伦兹力的公式是？",
          options: ["F=qvB", "F=qB/v", "F=qv/B", "F=qvB²"],
          answer: "F=qvB",
          why: "速度与磁场垂直时，洛伦兹力 F=qvB。"
        },
        {
          type: "choice",
          q: "速度与磁场平行时，洛伦兹力？",
          options: ["为零", "最大", "qvB", "无法确定"],
          answer: "为零",
          why: "速度与磁场平行时，不受洛伦兹力。"
        },
        {
          type: "choice",
          q: "速度越大，洛伦兹力？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "F=qvB，速度越大，洛伦兹力越大。"
        }
      ],
      source: "人教版选择性必修第二册 P7-11"
    },
    {
      id: "xx2-lorentz-direction",
      title: "洛伦兹力的方向",
      subtitle: "左手定则，负电荷相反",
      badge: "方法",
      scene: "正电荷和负电荷以相同方向进入磁场，偏转方向相反。",
      sceneEmoji: "➕",
      explain: [
        "洛伦兹力方向用**左手定则**判断。",
        "四指指**正电荷**运动方向（或负电荷运动的反方向），拇指指洛伦兹力方向。",
        "正电荷受力方向与负电荷相反。",
        "洛伦兹力方向同时垂直于速度方向和磁场方向。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "正电荷：四指指速度方向。",
        "负电荷：四指指速度反方向。"
      ],
      mnemonic: "正电荷四指顺速度，负电荷反过来。",
      visual: "left-hand",
      quiz: [
        {
          type: "choice",
          q: "判断洛伦兹力方向用？",
          options: ["左手定则", "右手定则", "安培定则", "楞次定律"],
          answer: "左手定则",
          why: "洛伦兹力方向用左手定则判断。"
        },
        {
          type: "choice",
          q: "负电荷的洛伦兹力方向与正电荷？",
          options: ["相反", "相同", "无关", "垂直"],
          answer: "相反",
          why: "负电荷受力方向与正电荷相反。"
        },
        {
          type: "choice",
          q: "洛伦兹力方向与速度、磁场方向？",
          options: ["都垂直", "都平行", "与速度平行", "与磁场平行"],
          answer: "都垂直",
          why: "洛伦兹力方向同时垂直于速度方向和磁场方向。"
        }
      ],
      source: "人教版选择性必修第二册 P7-11"
    },
    {
      id: "xx2-lorentz-no-work",
      title: "洛伦兹力不做功",
      subtitle: "力与速度始终垂直",
      badge: "概念",
      scene: "带电粒子在磁场中做圆周运动，速度大小不变，只改变方向。",
      sceneEmoji: "🔄",
      explain: [
        "洛伦兹力方向始终与速度方向垂直。",
        "所以洛伦兹力**不做功**。",
        "洛伦兹力只改变速度方向，不改变速度大小。",
        "带电粒子在匀强磁场中做匀速圆周运动。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "洛伦兹力与速度垂直。",
        "只改变方向，不改变速率。"
      ],
      mnemonic: "洛伦兹力只拐弯，不做功。",
      visual: "lorentz",
      quiz: [
        {
          type: "choice",
          q: "洛伦兹力做功吗？",
          options: ["不做功", "做正功", "做负功", "无法确定"],
          answer: "不做功",
          why: "洛伦兹力始终与速度垂直，所以不做功。"
        },
        {
          type: "choice",
          q: "洛伦兹力改变速度的？",
          options: ["方向", "大小", "大小和方向", "都不改变"],
          answer: "方向",
          why: "洛伦兹力只改变速度方向，不改变速度大小。"
        },
        {
          type: "choice",
          q: "带电粒子在匀强磁场中做？",
          options: ["匀速圆周运动", "匀加速直线运动", "平抛运动", "简谐运动"],
          answer: "匀速圆周运动",
          why: "洛伦兹力提供向心力，粒子做匀速圆周运动。"
        }
      ],
      source: "人教版选择性必修第二册 P7-11"
    },
    {
      id: "xx2-radius",
      title: "带电粒子在磁场中的半径",
      subtitle: "r = mv/(qB)",
      badge: "公式",
      scene: "带电粒子垂直进入匀强磁场，轨迹是一个圆。",
      sceneEmoji: "⭕",
      explain: [
        "洛伦兹力提供向心力：`qvB=mv²/r`。",
        "得 `r=mv/(qB)`。",
        "速度越大、质量越大，半径越大。",
        "电荷量越大、磁场越强，半径越小。"
      ],
      formula: {
        latex: "r = \\frac{mv}{qB}",
        note: "粒子速度与磁场垂直。"
      },
      symbols: [
        ["r", "轨道半径", "m"],
        ["m", "质量", "kg"],
        ["v", "速度", "m/s"],
        ["q", "电荷量", "C"],
        ["B", "磁感应强度", "T"]
      ],
      conditions: [
        "粒子垂直进入匀强磁场。",
        "只受洛伦兹力。"
      ],
      mnemonic: "半径等于 mv 除 qB。",
      visual: "circular-motion",
      quiz: [
        {
          type: "choice",
          q: "带电粒子在磁场中的半径公式是？",
          options: ["r=mv/(qB)", "r=qB/(mv)", "r=mq/(vB)", "r=vB/(mq)"],
          answer: "r=mv/(qB)",
          why: "由 qvB=mv²/r 得 r=mv/(qB)。"
        },
        {
          type: "choice",
          q: "速度越大，轨道半径？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "r 与 v 成正比，速度越大半径越大。"
        },
        {
          type: "choice",
          q: "磁场越强，轨道半径？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "r 与 B 成反比，磁场越强半径越小。"
        }
      ],
      source: "人教版选择性必修第二册 P12-15"
    },
    {
      id: "xx2-period",
      title: "带电粒子在磁场中的周期",
      subtitle: "T = 2πm/(qB)",
      badge: "公式",
      scene: "同一磁场中，不同速度的粒子转一圈的时间相同。",
      sceneEmoji: "⏱️",
      explain: [
        "由 `T=2πr/v` 和 `r=mv/(qB)`，得 `T=2πm/(qB)`。",
        "周期与速度大小无关。",
        "同一粒子在同一磁场中，周期固定。",
        "这是回旋加速器能工作的关键。"
      ],
      formula: {
        latex: "T = \\frac{2\\pi m}{qB}",
        note: "周期与速度大小无关。"
      },
      symbols: [
        ["T", "周期", "s"],
        ["m", "质量", "kg"],
        ["q", "电荷量", "C"],
        ["B", "磁感应强度", "T"]
      ],
      conditions: [
        "粒子垂直进入匀强磁场。",
        "只受洛伦兹力。"
      ],
      mnemonic: "周期只跟 m、q、B 有关，跟速度无关。",
      visual: "circular-motion",
      quiz: [
        {
          type: "choice",
          q: "带电粒子在磁场中的周期公式是？",
          options: ["T=2πm/(qB)", "T=2πqB/m", "T=mv/(qB)", "T=qB/(2πm)"],
          answer: "T=2πm/(qB)",
          why: "由圆周运动周期和半径公式得 T=2πm/(qB)。"
        },
        {
          type: "choice",
          q: "周期与速度大小？",
          options: ["无关", "成正比", "成反比", "成平方比"],
          answer: "无关",
          why: "周期 T=2πm/(qB)，与速度大小无关。"
        },
        {
          type: "choice",
          q: "磁场越强，周期？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "T 与 B 成反比，磁场越强周期越小。"
        }
      ],
      source: "人教版选择性必修第二册 P12-15"
    },
    {
      id: "xx2-circle-center",
      title: "圆心和轨迹的确定",
      subtitle: "找圆心、定半径、画轨迹",
      badge: "方法",
      scene: "带电粒子进入磁场后偏转，先找圆心才能画轨迹。",
      sceneEmoji: "🎯",
      explain: [
        "洛伦兹力指向圆心，速度方向沿切线。",
        "圆心在洛伦兹力方向上。",
        "半径垂直于速度方向。",
        "解题步骤：找圆心 → 定半径 → 画轨迹 → 求圆心角。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "粒子垂直进入匀强磁场。",
        "洛伦兹力提供向心力。"
      ],
      mnemonic: "力指圆心，速度切线；先找圆心再画弧。",
      visual: "circular-motion",
      quiz: [
        {
          type: "choice",
          q: "带电粒子在磁场中，洛伦兹力指向？",
          options: ["圆心", "切线", "外侧", "速度方向"],
          answer: "圆心",
          why: "洛伦兹力提供向心力，指向圆心。"
        },
        {
          type: "choice",
          q: "半径与速度方向？",
          options: ["垂直", "平行", "斜交", "相同"],
          answer: "垂直",
          why: "圆周运动中半径与速度方向垂直。"
        },
        {
          type: "choice",
          q: "解题时先做什么？",
          options: ["找圆心", "求时间", "求质量", "求电荷"],
          answer: "找圆心",
          why: "先确定圆心和半径，才能画轨迹、求圆心角。"
        }
      ],
      source: "人教版选择性必修第二册 P12-15"
    },
    {
      id: "xx2-mass-spectrometer",
      title: "质谱仪",
      subtitle: "用磁场分离不同质量的粒子",
      badge: "应用",
      scene: "质谱仪能把质量不同的粒子分开，用来分析同位素。",
      sceneEmoji: "🔬",
      explain: [
        "粒子先经电场加速：`qU=½mv²`。",
        "再垂直进入磁场，做圆周运动，`r=mv/(qB)`。",
        "联立得 `m=qB²r²/(2U)`。",
        "质量不同，半径不同，打在屏上不同位置。"
      ],
      formula: {
        latex: "m = \\frac{qB^2r^2}{2U}",
        note: "先加速 qU=½mv²，再在磁场中偏转 r=mv/(qB)。"
      },
      symbols: [
        ["m", "粒子质量", "kg"],
        ["q", "电荷量", "C"],
        ["B", "磁感应强度", "T"],
        ["r", "轨道半径", "m"],
        ["U", "加速电压", "V"]
      ],
      conditions: [
        "粒子先加速，再垂直进入磁场。",
        "忽略重力。"
      ],
      mnemonic: "先加速、后偏转，质量不同半径不同。",
      visual: "mass-spectrometer",
      quiz: [
        {
          type: "choice",
          q: "质谱仪中粒子先经过？",
          options: ["加速电场", "磁场", "偏转电场", "荧光屏"],
          answer: "加速电场",
          why: "粒子先经电场加速，再进入磁场偏转。"
        },
        {
          type: "choice",
          q: "质量不同的粒子，在磁场中半径？",
          options: ["不同", "相同", "都为零", "无法确定"],
          answer: "不同",
          why: "r=mv/(qB)，质量不同，半径不同。"
        },
        {
          type: "choice",
          q: "质谱仪可用来？",
          options: ["分析同位素", "产生激光", "测量电阻", "观察衍射"],
          answer: "分析同位素",
          why: "质谱仪按质量分离粒子，可用于分析同位素。"
        }
      ],
      source: "人教版选择性必修第二册 P16-21"
    },
    {
      id: "xx2-cyclotron",
      title: "回旋加速器",
      subtitle: "用交变电场反复加速",
      badge: "应用",
      scene: "回旋加速器让粒子一圈一圈加速，最后获得很高能量。",
      sceneEmoji: "🌀",
      explain: [
        "回旋加速器利用磁场使粒子做圆周运动，利用交变电场反复加速。",
        "交变电场频率等于粒子回旋频率。",
        "粒子最大速度由 D 形盒半径决定：`v_max=qBR/m`。",
        "最大动能 `E_k=q²B²R²/(2m)`，与加速电压无关。"
      ],
      formula: {
        latex: "E_k = \\frac{q^2B^2R^2}{2m}",
        note: "R 是 D 形盒半径；最大动能与加速电压无关。"
      },
      symbols: [
        ["E_k", "最大动能", "J"],
        ["q", "电荷量", "C"],
        ["B", "磁感应强度", "T"],
        ["R", "D 形盒半径", "m"],
        ["m", "质量", "kg"]
      ],
      conditions: [
        "交变电场频率等于回旋频率。",
        "最大动能由 D 形盒半径决定。"
      ],
      mnemonic: "磁场拐弯，电场加速；最大能量看半径。",
      visual: "cyclotron",
      quiz: [
        {
          type: "choice",
          q: "回旋加速器利用什么使粒子拐弯？",
          options: ["磁场", "电场", "重力", "摩擦力"],
          answer: "磁场",
          why: "回旋加速器利用磁场使粒子做圆周运动。"
        },
        {
          type: "choice",
          q: "回旋加速器利用什么加速粒子？",
          options: ["交变电场", "恒定磁场", "重力", "光"],
          answer: "交变电场",
          why: "交变电场在粒子每次通过缝隙时加速。"
        },
        {
          type: "choice",
          q: "最大动能由什么决定？",
          options: ["D 形盒半径", "加速电压", "粒子颜色", "时间"],
          answer: "D 形盒半径",
          why: "最大动能 Ek=q²B²R²/(2m)，由 D 形盒半径决定。"
        }
      ],
      source: "人教版选择性必修第二册 P16-21"
    },
    {
      id: "xx2-ampere-lorentz",
      title: "安培力与洛伦兹力的关系",
      subtitle: "宏观与微观",
      badge: "概念",
      scene: "导线中的电流是电荷定向移动形成的，安培力本质上是洛伦兹力的宏观表现。",
      sceneEmoji: "🔗",
      explain: [
        "安培力是磁场对通电导线的宏观作用力。",
        "洛伦兹力是磁场对单个运动电荷的作用力。",
        "导线中大量电荷受洛伦兹力，宏观上表现为安培力。",
        "安培力可以做功，洛伦兹力不做功。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "安培力是宏观表现。",
        "洛伦兹力是微观本质。"
      ],
      mnemonic: "安培力宏观，洛伦兹力微观；一个能做功，一个不做功。",
      visual: "ampere-force",
      quiz: [
        {
          type: "choice",
          q: "安培力是磁场对？",
          options: ["通电导线的作用力", "单个电荷的作用力", "磁体的作用力", "重力的作用力"],
          answer: "通电导线的作用力",
          why: "安培力是磁场对通电导线的宏观作用力。"
        },
        {
          type: "choice",
          q: "洛伦兹力是磁场对？",
          options: ["运动电荷的作用力", "通电导线的作用力", "静止电荷的作用力", "磁体的作用力"],
          answer: "运动电荷的作用力",
          why: "洛伦兹力是磁场对运动电荷的作用力。"
        },
        {
          type: "choice",
          q: "安培力与洛伦兹力的关系是？",
          options: ["安培力是洛伦兹力的宏观表现", "两者无关", "洛伦兹力是安培力的宏观表现", "完全相同"],
          answer: "安培力是洛伦兹力的宏观表现",
          why: "导线中大量电荷受洛伦兹力，宏观上表现为安培力。"
        }
      ],
      source: "人教版选择性必修第二册 P2-21"
    }
  ]
};