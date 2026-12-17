window.PHYSICS_BOOK4_CH3 = {
  id: "xx1ch3",
  number: "第三章",
  title: "机械波",
  blurb: "波的形成、波长波速、反射折射衍射、干涉和多普勒效应。",
  color: "sky",
  cards: [
    {
      id: "xx1-wave-formation",
      title: "波的形成",
      subtitle: "振动在介质中传播",
      badge: "概念",
      scene: "绳的一端上下抖动，波形沿着绳子传出去。",
      sceneEmoji: "🌊",
      explain: [
        "机械振动在介质中传播，形成**机械波**。",
        "形成条件：有**波源**，有**介质**。",
        "介质中的质点只在平衡位置附近振动，不随波迁移。",
        "波传播的是振动形式和能量，不是物质。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "需要波源和介质。",
        "质点不随波迁移。"
      ],
      mnemonic: "波源加介质，振动传出去；质点不搬家。",
      visual: "wave-shape",
      quiz: [
        {
          type: "choice",
          q: "形成机械波需要？",
          options: ["波源和介质", "只有波源", "只有介质", "电场和磁场"],
          answer: "波源和介质",
          why: "机械波需要波源提供振动，介质传播振动。"
        },
        {
          type: "choice",
          q: "波传播时，介质质点？",
          options: ["不随波迁移", "随波迁移", "向前匀速运动", "消失"],
          answer: "不随波迁移",
          why: "介质质点只在平衡位置附近振动，不随波迁移。"
        },
        {
          type: "choice",
          q: "波传播的是？",
          options: ["振动形式和能量", "物质", "质量", "电荷"],
          answer: "振动形式和能量",
          why: "机械波传播振动形式和能量，不是物质。"
        }
      ],
      source: "人教版选择性必修第一册 P58-61"
    },
    {
      id: "xx1-transverse-longitudinal",
      title: "横波与纵波",
      subtitle: "振动方向和传播方向的关系",
      badge: "概念",
      scene: "绳波上下振动，声波在空气中疏密相间。",
      sceneEmoji: "〰️",
      explain: [
        "横波：质点振动方向与波传播方向**垂直**。",
        "纵波：质点振动方向与波传播方向**平行**。",
        "横波有波峰、波谷；纵波有密部、疏部。",
        "绳波是横波，声波是纵波。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "横波振动方向垂直传播方向。",
        "纵波振动方向平行传播方向。"
      ],
      mnemonic: "横波上下摆，纵波前后推。",
      visual: "wave-shape",
      quiz: [
        {
          type: "choice",
          q: "横波的振动方向与传播方向？",
          options: ["垂直", "平行", "斜交", "相同"],
          answer: "垂直",
          why: "横波质点振动方向与波传播方向垂直。"
        },
        {
          type: "choice",
          q: "声波是？",
          options: ["纵波", "横波", "电磁波", "光波"],
          answer: "纵波",
          why: "声波在空气中是纵波，质点振动方向与传播方向平行。"
        },
        {
          type: "choice",
          q: "横波有？",
          options: ["波峰和波谷", "密部和疏部", "只有波峰", "只有密部"],
          answer: "波峰和波谷",
          why: "横波形成波峰和波谷，纵波形成密部和疏部。"
        }
      ],
      source: "人教版选择性必修第一册 P58-61"
    },
    {
      id: "xx1-wavelength",
      title: "波长",
      subtitle: "相邻同相点的距离",
      badge: "概念",
      scene: "绳波上两个相邻波峰之间的距离，就是一个波长。",
      sceneEmoji: "📏",
      explain: [
        "波长 λ：相邻两个振动相位相同的点之间的距离。",
        "横波中，两个相邻波峰（或波谷）之间的距离等于波长。",
        "纵波中，两个相邻密部（或疏部）之间的距离等于波长。",
        "波长描述波的空间周期性。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "相邻同相点。",
        "横波看波峰/波谷，纵波看密部/疏部。"
      ],
      mnemonic: "相邻同相点，距离是波长。",
      visual: "wave-graph",
      quiz: [
        {
          type: "choice",
          q: "波长是？",
          options: ["相邻同相点的距离", "波峰到波谷的距离", "波速乘时间", "周期"],
          answer: "相邻同相点的距离",
          why: "波长是相邻两个振动相位相同的点之间的距离。"
        },
        {
          type: "choice",
          q: "横波中，两个相邻波峰之间的距离等于？",
          options: ["波长", "半个波长", "两个波长", "周期"],
          answer: "波长",
          why: "相邻波峰之间的距离等于一个波长。"
        },
        {
          type: "choice",
          q: "纵波中，两个相邻密部之间的距离等于？",
          options: ["波长", "半个波长", "两个波长", "振幅"],
          answer: "波长",
          why: "纵波相邻密部之间的距离等于一个波长。"
        }
      ],
      source: "人教版选择性必修第一册 P62-65"
    },
    {
      id: "xx1-wave-speed",
      title: "波速、频率与波长",
      subtitle: "v = λf",
      badge: "公式",
      scene: "同一列波，频率越高、波长越短；波速由介质决定。",
      sceneEmoji: "🏃",
      explain: [
        "波速 `v=λ/T=λf`。",
        "波速由**介质**决定。",
        "频率由**波源**决定，波从一种介质进入另一种介质时频率不变。",
        "波长由波速和频率共同决定。"
      ],
      formula: {
        latex: "v = \\frac{\\lambda}{T} = \\lambda f",
        note: "波速由介质决定，频率由波源决定。"
      },
      symbols: [
        ["v", "波速", "m/s"],
        ["λ", "波长", "m"],
        ["T", "周期", "s"],
        ["f", "频率", "Hz"]
      ],
      conditions: [
        "波速由介质决定。",
        "频率由波源决定，跨介质不变。"
      ],
      mnemonic: "波速等于波长乘频率，波速看介质，频率看波源。",
      visual: "wave-graph",
      quiz: [
        {
          type: "choice",
          q: "波速、波长、频率的关系是？",
          options: ["v=λf", "v=λ/f", "v=f/λ", "v=λT"],
          answer: "v=λf",
          why: "波速等于波长乘频率。"
        },
        {
          type: "choice",
          q: "波速由什么决定？",
          options: ["介质", "波源", "频率", "振幅"],
          answer: "介质",
          why: "波速由传播介质决定。"
        },
        {
          type: "choice",
          q: "波从一种介质进入另一种介质，频率？",
          options: ["不变", "变大", "变小", "为零"],
          answer: "不变",
          why: "频率由波源决定，跨介质时频率不变。"
        }
      ],
      source: "人教版选择性必修第一册 P62-65"
    },
    {
      id: "xx1-wave-image",
      title: "波的图像",
      subtitle: "某一时刻的波形",
      badge: "方法",
      scene: "把某一时刻绳波的形状画在坐标纸上，就是波的图像。",
      sceneEmoji: "📈",
      explain: [
        "波的图像：横轴是位置 x，纵轴是质点位移 y。",
        "图像表示某一时刻各质点的位移。",
        "一个完整波形的长度等于波长。",
        "波的图像不是质点的运动轨迹。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "图像是某一时刻的波形。",
        "一个完整波形对应一个波长。"
      ],
      mnemonic: "y-x 图是某一刻的波形，不是轨迹。",
      visual: "wave-graph",
      quiz: [
        {
          type: "choice",
          q: "波的图像的横轴表示？",
          options: ["位置", "时间", "速度", "加速度"],
          answer: "位置",
          why: "波的图像横轴是位置 x，纵轴是位移 y。"
        },
        {
          type: "choice",
          q: "一个完整波形的长度等于？",
          options: ["波长", "半个波长", "振幅", "周期"],
          answer: "波长",
          why: "一个完整波形对应一个波长。"
        },
        {
          type: "choice",
          q: "波的图像是？",
          options: ["某一时刻的波形", "质点运动轨迹", "速度图像", "受力图"],
          answer: "某一时刻的波形",
          why: "波的图像表示某一时刻各质点的位移，不是轨迹。"
        }
      ],
      source: "人教版选择性必修第一册 P62-65"
    },
    {
      id: "xx1-wave-direction",
      title: "传播方向与质点振动方向",
      subtitle: "质点不随波跑",
      badge: "方法",
      scene: "波向右传播时，绳上的质点只在上下振动，不会向右移动。",
      sceneEmoji: "↕️",
      explain: [
        "波传播方向是波形整体移动的方向。",
        "质点振动方向是质点上下（或前后）运动的方向。",
        "两者不是一回事，质点不随波迁移。",
        "可用“同侧法”或“微平移法”判断质点振动方向。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "质点不随波迁移。",
        "传播方向和振动方向要分开判断。"
      ],
      mnemonic: "波往右走，质点上下动；质点不搬家。",
      visual: "wave-direction",
      quiz: [
        {
          type: "choice",
          q: "波传播时，质点会随波迁移吗？",
          options: ["不会", "会", "向右迁移", "向左迁移"],
          answer: "不会",
          why: "介质质点只在平衡位置附近振动，不随波迁移。"
        },
        {
          type: "choice",
          q: "波传播方向与质点振动方向？",
          options: ["不是一回事", "总是相同", "总是相反", "总是垂直"],
          answer: "不是一回事",
          why: "波传播方向是波形移动方向，质点振动方向是质点运动方向。"
        },
        {
          type: "choice",
          q: "判断质点振动方向可用？",
          options: ["同侧法或微平移法", "欧姆定律", "动量定理", "库仑定律"],
          answer: "同侧法或微平移法",
          why: "常用同侧法或微平移法判断质点振动方向。"
        }
      ],
      source: "人教版选择性必修第一册 P62-65"
    },
    {
      id: "xx1-reflection",
      title: "波的反射",
      subtitle: "入射角等于反射角",
      badge: "概念",
      scene: "声音遇到墙壁会反射回来，形成回声。",
      sceneEmoji: "🔊",
      explain: [
        "波遇到障碍物会返回原介质，叫**波的反射**。",
        "反射定律：入射角等于反射角。",
        "反射波与入射波在同一种介质中，波速不变。",
        "频率不变，波长也不变。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "入射角等于反射角。",
        "同种介质中波速不变。"
      ],
      mnemonic: "入射等于反射，同介质波速不变。",
      visual: "reflection",
      quiz: [
        {
          type: "choice",
          q: "波的反射定律是？",
          options: ["入射角等于反射角", "入射角大于反射角", "入射角小于反射角", "没有规律"],
          answer: "入射角等于反射角",
          why: "反射时入射角等于反射角。"
        },
        {
          type: "choice",
          q: "反射波与入射波在同种介质中，波速？",
          options: ["不变", "变大", "变小", "为零"],
          answer: "不变",
          why: "同种介质中波速不变。"
        },
        {
          type: "choice",
          q: "回声是声音的？",
          options: ["反射", "折射", "衍射", "干涉"],
          answer: "反射",
          why: "回声是声音遇到障碍物反射回来的现象。"
        }
      ],
      source: "人教版选择性必修第一册 P66-68"
    },
    {
      id: "xx1-wave-refraction",
      title: "波的折射",
      subtitle: "进入不同介质，方向改变",
      badge: "概念",
      scene: "声音从空气进入水中，传播方向会改变。",
      sceneEmoji: "💧",
      explain: [
        "波从一种介质进入另一种介质，传播方向改变，叫**波的折射**。",
        "折射时频率不变，波速改变，波长也改变。",
        "`v=λf`，频率不变时，波速变大，波长变长。",
        "折射定律：`sin i / sin r = v1/v2`。"
      ],
      formula: {
        latex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}",
        note: "i 是入射角，r 是折射角；频率不变。"
      },
      symbols: [
        ["i", "入射角", "°"],
        ["r", "折射角", "°"],
        ["v₁", "介质 1 中波速", "m/s"],
        ["v₂", "介质 2 中波速", "m/s"]
      ],
      conditions: [
        "波从一种介质进入另一种介质。",
        "频率不变，波速和波长改变。"
      ],
      mnemonic: "折射频率不变，波速波长变。",
      visual: "refraction",
      quiz: [
        {
          type: "choice",
          q: "波发生折射时，频率？",
          options: ["不变", "变大", "变小", "为零"],
          answer: "不变",
          why: "折射时频率由波源决定，保持不变。"
        },
        {
          type: "choice",
          q: "波速变大时，波长？",
          options: ["变长", "变短", "不变", "为零"],
          answer: "变长",
          why: "v=λf，频率不变时，波速变大，波长变长。"
        },
        {
          type: "choice",
          q: "折射定律是？",
          options: ["sin i/sin r = v1/v2", "sin i/sin r = v2/v1", "i=r", "v1=v2"],
          answer: "sin i/sin r = v1/v2",
          why: "折射定律：入射角正弦与折射角正弦之比等于两介质波速之比。"
        }
      ],
      source: "人教版选择性必修第一册 P66-68"
    },
    {
      id: "xx1-wave-diffraction",
      title: "波的衍射",
      subtitle: "绕过障碍物继续传播",
      badge: "概念",
      scene: "声音能绕过墙角传到另一边，水波能穿过小孔继续扩散。",
      sceneEmoji: "🚪",
      explain: [
        "波绕过障碍物继续传播，叫**波的衍射**。",
        "明显衍射的条件：障碍物或孔的尺寸与波长差不多，或比波长小。",
        "波长越大，衍射越明显。",
        "衍射是波特有的现象。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "障碍物或孔尺寸与波长差不多或更小。",
        "波长越大，衍射越明显。"
      ],
      mnemonic: "孔小波长大，衍射更明显。",
      visual: "diffraction",
      quiz: [
        {
          type: "choice",
          q: "波绕过障碍物继续传播叫？",
          options: ["衍射", "反射", "折射", "干涉"],
          answer: "衍射",
          why: "波绕过障碍物继续传播的现象叫衍射。"
        },
        {
          type: "choice",
          q: "明显衍射的条件是？",
          options: ["障碍物或孔尺寸与波长差不多或更小", "障碍物很大", "波长很小", "频率很高"],
          answer: "障碍物或孔尺寸与波长差不多或更小",
          why: "障碍物或孔尺寸与波长差不多或更小时，衍射明显。"
        },
        {
          type: "choice",
          q: "波长越大，衍射？",
          options: ["越明显", "越不明显", "不变", "消失"],
          answer: "越明显",
          why: "波长越大，越容易绕过障碍物，衍射越明显。"
        }
      ],
      source: "人教版选择性必修第一册 P66-68"
    },
    {
      id: "xx1-wave-interference",
      title: "波的干涉",
      subtitle: "两列波叠加出稳定图样",
      badge: "概念",
      scene: "两个水波源同时振动，水面上出现稳定的强弱相间条纹。",
      sceneEmoji: "💦",
      explain: [
        "两列频率相同、相位差恒定、振动方向相同的波叠加，形成**稳定的干涉图样**。",
        "干涉图样中，振动加强点和减弱点相互间隔。",
        "干涉是波特有的现象。",
        "不同频率的波不能形成稳定干涉图样。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "两列波频率相同。",
        "相位差恒定，振动方向相同。"
      ],
      mnemonic: "同频率、恒相差，才能稳定干涉。",
      visual: "interference",
      quiz: [
        {
          type: "choice",
          q: "产生稳定干涉的条件是？",
          options: ["频率相同、相位差恒定", "频率不同", "振幅相同", "波长相同"],
          answer: "频率相同、相位差恒定",
          why: "两列波频率相同、相位差恒定、振动方向相同，才能形成稳定干涉。"
        },
        {
          type: "choice",
          q: "干涉图样中，振动加强点和减弱点？",
          options: ["相互间隔", "重合", "都在同一点", "没有规律"],
          answer: "相互间隔",
          why: "干涉图样中加强点和减弱点相互间隔。"
        },
        {
          type: "choice",
          q: "干涉是？",
          options: ["波特有的现象", "只有声波有", "只有光有", "不是波的现象"],
          answer: "波特有的现象",
          why: "干涉是波特有的现象。"
        }
      ],
      source: "人教版选择性必修第一册 P69-73"
    },
    {
      id: "xx1-interference-condition",
      title: "干涉加强和减弱条件",
      subtitle: "看路程差",
      badge: "公式",
      scene: "两个波源到某点的路程差，决定该点是加强还是减弱。",
      sceneEmoji: "📐",
      explain: [
        "两波源同相时，某点到两波源的路程差为 `Δr=nλ`，振动加强。",
        "路程差为 `Δr=(2n+1)λ/2`，振动减弱。",
        "n=0,1,2,…",
        "路程差是波长整数倍加强，半波长奇数倍减弱。"
      ],
      formula: {
        latex: "\\begin{aligned} \\Delta r &= n\\lambda \\quad \\text{加强} \\\\ \\Delta r &= (2n+1)\\frac{\\lambda}{2} \\quad \\text{减弱} \\end{aligned}",
        note: "两波源同相时适用；n=0,1,2,…"
      },
      symbols: [
        ["Δr", "路程差", "m"],
        ["λ", "波长", "m"],
        ["n", "整数", "无单位"]
      ],
      conditions: [
        "两波源同相。",
        "Δr 是到两波源的路程差。"
      ],
      mnemonic: "整数倍加强，半波长奇数倍减弱。",
      visual: "interference",
      quiz: [
        {
          type: "choice",
          q: "两波源同相，路程差为 nλ 时？",
          options: ["加强", "减弱", "抵消", "无干涉"],
          answer: "加强",
          why: "路程差为波长整数倍时，振动加强。"
        },
        {
          type: "choice",
          q: "路程差为 (2n+1)λ/2 时？",
          options: ["减弱", "加强", "不变", "共振"],
          answer: "减弱",
          why: "路程差为半波长奇数倍时，振动减弱。"
        },
        {
          type: "choice",
          q: "干涉条件中的 n 表示？",
          options: ["整数", "频率", "波长", "振幅"],
          answer: "整数",
          why: "n=0,1,2,…，表示整数。"
        }
      ],
      source: "人教版选择性必修第一册 P69-73"
    },
    {
      id: "xx1-doppler",
      title: "多普勒效应",
      subtitle: "靠近变高，远离变低",
      badge: "概念",
      scene: "救护车驶近时警笛声变尖，驶远时变低。",
      sceneEmoji: "🚑",
      explain: [
        "波源与观察者相对运动时，观察者接收到的频率发生变化，叫**多普勒效应**。",
        "相互靠近时，接收频率变高；相互远离时，接收频率变低。",
        "波源本身的频率并没有改变。",
        "多普勒效应可用于测速、测天体运动。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "波源与观察者有相对运动。",
        "波源频率本身不变，接收频率改变。"
      ],
      mnemonic: "靠近频率高，远离频率低；波源频率没变。",
      visual: "doppler",
      quiz: [
        {
          type: "choice",
          q: "多普勒效应是？",
          options: ["接收频率随相对运动变化", "波源频率改变", "波速改变", "波长不变"],
          answer: "接收频率随相对运动变化",
          why: "波源与观察者相对运动时，接收频率发生变化，叫多普勒效应。"
        },
        {
          type: "choice",
          q: "波源靠近观察者时，接收频率？",
          options: ["变高", "变低", "不变", "为零"],
          answer: "变高",
          why: "相互靠近时，接收频率变高。"
        },
        {
          type: "choice",
          q: "多普勒效应中，波源本身频率？",
          options: ["不变", "变大", "变小", "消失"],
          answer: "不变",
          why: "波源本身频率不变，改变的是观察者接收到的频率。"
        }
      ],
      source: "人教版选择性必修第一册 P74-79"
    }
  ]
};