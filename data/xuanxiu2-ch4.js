window.PHYSICS_BOOK5_CH4 = {
  id: "xx2ch4",
  number: "第四章",
  title: "电磁振荡与电磁波",
  blurb: "LC 振荡、电磁波、无线电发射接收和电磁波谱。",
  color: "lav",
  cards: [
    {
      id: "xx2-lc-circuit",
      title: "LC 振荡电路",
      subtitle: "电容和电感来回充放电",
      badge: "概念",
      scene: "电容器和线圈组成回路，电荷在两者之间来回流动。",
      sceneEmoji: "🔁",
      explain: [
        "LC 振荡电路由电容器 C 和线圈 L 组成。",
        "电容器放电时，电流增大，电场能转化为磁场能。",
        "电流减小时，线圈给电容器反向充电，磁场能转化为电场能。",
        "电荷和电流做周期性变化，形成电磁振荡。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "LC 回路，忽略电阻。",
        "电场能和磁场能相互转化。"
      ],
      mnemonic: "电容放电给线圈，线圈再给电容充电，来回振荡。",
      visual: "lc-circuit",
      quiz: [
        {
          type: "choice",
          q: "LC 振荡电路由什么组成？",
          options: ["电容器和线圈", "电阻和电容", "电池和灯泡", "二极管和电阻"],
          answer: "电容器和线圈",
          why: "LC 振荡电路由电容器 C 和线圈 L 组成。"
        },
        {
          type: "choice",
          q: "电容器放电时，能量如何转化？",
          options: ["电场能转化为磁场能", "磁场能转化为电场能", "电能转化为光能", "机械能转化为电能"],
          answer: "电场能转化为磁场能",
          why: "电容器放电，电流增大，电场能转化为磁场能。"
        },
        {
          type: "choice",
          q: "LC 振荡中，电荷和电流？",
          options: ["周期性变化", "保持不变", "一直增大", "一直减小"],
          answer: "周期性变化",
          why: "LC 振荡中电荷和电流做周期性变化。"
        }
      ],
      source: "人教版选择性必修第二册 P69-73"
    },
    {
      id: "xx2-oscillation-process",
      title: "电磁振荡的过程",
      subtitle: "电场能和磁场能交替",
      badge: "概念",
      scene: "振荡电路中，电容器电荷最多时电流为零；电流最大时电荷为零。",
      sceneEmoji: "🌊",
      explain: [
        "电荷最多时，电场能最大，电流为零，磁场能为零。",
        "电荷为零时，电流最大，磁场能最大，电场能为零。",
        "电场能和磁场能周期性交替转化。",
        "忽略电阻时，总能量守恒。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "LC 振荡，忽略电阻。",
        "电场能与磁场能交替。"
      ],
      mnemonic: "电荷最大电流零，电流最大电荷零。",
      visual: "oscillation-graph",
      quiz: [
        {
          type: "choice",
          q: "电容器电荷最多时，电流？",
          options: ["为零", "最大", "负最大", "不变"],
          answer: "为零",
          why: "电荷最多时，电流为零，电场能最大。"
        },
        {
          type: "choice",
          q: "电流最大时，电容器电荷？",
          options: ["为零", "最大", "负最大", "不变"],
          answer: "为零",
          why: "电流最大时，电荷为零，磁场能最大。"
        },
        {
          type: "choice",
          q: "忽略电阻时，LC 振荡总能量？",
          options: ["守恒", "逐渐增大", "逐渐减小", "为零"],
          answer: "守恒",
          why: "忽略电阻时，电场能和磁场能相互转化，总能量守恒。"
        }
      ],
      source: "人教版选择性必修第二册 P69-73"
    },
    {
      id: "xx2-lc-period",
      title: "振荡周期与频率",
      subtitle: "T = 2π√(LC)",
      badge: "公式",
      scene: "改变电容或电感，振荡的快慢会改变。",
      sceneEmoji: "⏱️",
      explain: [
        "LC 振荡周期 `T=2π√(LC)`。",
        "频率 `f=1/T=1/(2π√(LC))`。",
        "电容越大、电感越大，周期越长，频率越低。",
        "改变 C 或 L 可以改变振荡频率。"
      ],
      formula: {
        latex: "T = 2\\pi\\sqrt{LC}",
        note: "L 是自感系数，C 是电容。"
      },
      symbols: [
        ["T", "振荡周期", "s"],
        ["L", "自感系数", "H"],
        ["C", "电容", "F"]
      ],
      conditions: [
        "LC 振荡电路。",
        "忽略电阻。"
      ],
      mnemonic: "周期等于 2π 根号 LC，电容电感越大越慢。",
      visual: "lc-circuit",
      quiz: [
        {
          type: "choice",
          q: "LC 振荡周期公式是？",
          options: ["T=2π√(LC)", "T=2πLC", "T=√(LC)/(2π)", "T=1/(2πLC)"],
          answer: "T=2π√(LC)",
          why: "LC 振荡周期 T=2π√(LC)。"
        },
        {
          type: "choice",
          q: "电容越大，周期？",
          options: ["越长", "越短", "不变", "为零"],
          answer: "越长",
          why: "T=2π√(LC)，C 越大周期越长。"
        },
        {
          type: "choice",
          q: "电感越大，频率？",
          options: ["越低", "越高", "不变", "为零"],
          answer: "越低",
          why: "f=1/(2π√(LC))，L 越大频率越低。"
        }
      ],
      source: "人教版选择性必修第二册 P69-73"
    },
    {
      id: "xx2-maxwell",
      title: "麦克斯韦电磁场理论",
      subtitle: "变化的电场和磁场互相激发",
      badge: "概念",
      scene: "变化的电场会产生磁场，变化的磁场又会产生电场。",
      sceneEmoji: "🌐",
      explain: [
        "麦克斯韦提出：变化的磁场产生电场，变化的电场产生磁场。",
        "变化的电场和磁场交替产生，形成电磁波。",
        "电磁波可以在真空中传播。",
        "赫兹用实验证实了电磁波的存在。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "变化电场产生磁场。",
        "变化磁场产生电场。"
      ],
      mnemonic: "电变生磁，磁变生电，交替传播成电磁波。",
      visual: "em-wave",
      quiz: [
        {
          type: "choice",
          q: "麦克斯韦理论指出，变化的磁场产生？",
          options: ["电场", "重力", "质量", "电荷"],
          answer: "电场",
          why: "变化的磁场产生电场，变化的电场产生磁场。"
        },
        {
          type: "choice",
          q: "电磁波可以在哪里传播？",
          options: ["真空中", "只有空气中", "只有水中", "只有导线中"],
          answer: "真空中",
          why: "电磁波不需要介质，可以在真空中传播。"
        },
        {
          type: "choice",
          q: "用实验证实电磁波存在的是？",
          options: ["赫兹", "牛顿", "伽利略", "库仑"],
          answer: "赫兹",
          why: "赫兹用实验证实了电磁波的存在。"
        }
      ],
      source: "人教版选择性必修第二册 P74-77"
    },
    {
      id: "xx2-em-wave",
      title: "电磁波",
      subtitle: "电场和磁场互相垂直",
      badge: "公式",
      scene: "电磁波中，电场和磁场互相垂直，一起向前传播。",
      sceneEmoji: "📡",
      explain: [
        "电磁波中，电场 E 和磁场 B 互相垂直，都垂直于传播方向。",
        "电磁波在真空中的速度 `c=3.0×10⁸ m/s`。",
        "`c=λf`，波长越长，频率越低。",
        "电磁波不需要介质。"
      ],
      formula: {
        latex: "c = \\lambda f",
        note: "c 是真空光速，λ 是波长，f 是频率。"
      },
      symbols: [
        ["c", "光速", "m/s"],
        ["λ", "波长", "m"],
        ["f", "频率", "Hz"]
      ],
      conditions: [
        "电磁波在真空中速度等于光速。",
        "电场、磁场、传播方向两两垂直。"
      ],
      mnemonic: "电磁波里 E 和 B 垂直，c 等于波长乘频率。",
      visual: "em-wave",
      quiz: [
        {
          type: "choice",
          q: "电磁波中，电场和磁场方向？",
          options: ["互相垂直", "互相平行", "相同", "都沿传播方向"],
          answer: "互相垂直",
          why: "电磁波中电场和磁场互相垂直，且都垂直于传播方向。"
        },
        {
          type: "choice",
          q: "电磁波在真空中的速度是？",
          options: ["3.0×10⁸ m/s", "340 m/s", "3.0×10⁶ m/s", "7.9 km/s"],
          answer: "3.0×10⁸ m/s",
          why: "电磁波在真空中的速度等于光速 3.0×10⁸ m/s。"
        },
        {
          type: "choice",
          q: "波长越长，频率？",
          options: ["越低", "越高", "不变", "为零"],
          answer: "越低",
          why: "c=λf，c 一定时波长越长频率越低。"
        }
      ],
      source: "人教版选择性必修第二册 P74-77"
    },
    {
      id: "xx2-radio-transmit",
      title: "无线电波的发射",
      subtitle: "调制后发射",
      badge: "概念",
      scene: "广播电台把声音信号加载到高频电磁波上发射出去。",
      sceneEmoji: "📻",
      explain: [
        "无线电波由天线发射，需要高频振荡电流。",
        "把声音、图像等信号加载到高频电磁波上，叫**调制**。",
        "调幅：改变电磁波的振幅；调频：改变电磁波的频率。",
        "高频电磁波叫载波，负责把信号传出去。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "需要高频载波。",
        "调制把信号加载到载波上。"
      ],
      mnemonic: "信号骑上高频波，调幅调频发出去。",
      visual: "radio-tx",
      quiz: [
        {
          type: "choice",
          q: "把信号加载到高频电磁波上叫？",
          options: ["调制", "调谐", "检波", "解调"],
          answer: "调制",
          why: "把声音、图像等信号加载到高频电磁波上叫调制。"
        },
        {
          type: "choice",
          q: "调幅改变电磁波的？",
          options: ["振幅", "频率", "波长", "速度"],
          answer: "振幅",
          why: "调幅是改变电磁波的振幅。"
        },
        {
          type: "choice",
          q: "高频电磁波在发射中起什么作用？",
          options: ["载波", "电源", "天线", "开关"],
          answer: "载波",
          why: "高频电磁波作为载波，把信号传出去。"
        }
      ],
      source: "人教版选择性必修第二册 P78-80"
    },
    {
      id: "xx2-radio-receive",
      title: "无线电波的接收",
      subtitle: "调谐选台，检波还原",
      badge: "概念",
      scene: "收音机转动调台旋钮，选择不同频率的电台。",
      sceneEmoji: "📻",
      explain: [
        "接收天线接收到各种频率的电磁波。",
        "通过调谐电路选择需要的频率，叫**调谐**。",
        "调谐利用 LC 振荡电路的共振。",
        "把信号从载波上取下来，叫**检波**（解调）。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "调谐利用 LC 共振。",
        "检波把信号从载波上取下来。"
      ],
      mnemonic: "调谐选频率，检波取信号。",
      visual: "radio-rx",
      quiz: [
        {
          type: "choice",
          q: "选择所需频率的电台叫？",
          options: ["调谐", "调制", "检波", "发射"],
          answer: "调谐",
          why: "通过调谐电路选择需要的频率，叫调谐。"
        },
        {
          type: "choice",
          q: "调谐利用什么？",
          options: ["LC 共振", "光的折射", "电磁阻尼", "涡流"],
          answer: "LC 共振",
          why: "调谐利用 LC 振荡电路的共振选择频率。"
        },
        {
          type: "choice",
          q: "把信号从载波上取下来叫？",
          options: ["检波", "调制", "调谐", "升压"],
          answer: "检波",
          why: "检波（解调）把信号从载波上取下来。"
        }
      ],
      source: "人教版选择性必修第二册 P78-80"
    },
    {
      id: "xx2-spectrum",
      title: "电磁波谱",
      subtitle: "从无线电波到 γ 射线",
      badge: "概念",
      scene: "收音机、遥控器、X 光片，用的都是不同波段的电磁波。",
      sceneEmoji: "🌈",
      explain: [
        "按频率从低到高：无线电波、红外线、可见光、紫外线、X 射线、γ 射线。",
        "频率越高，波长越短，能量越大。",
        "红外线有热效应，紫外线能杀菌，X 射线能穿透软组织。",
        "可见光只是电磁波谱中很窄的一段。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "频率越高，波长越短。",
        "可见光是电磁波谱中的一小段。"
      ],
      mnemonic: "无线电、红外、可见、紫外、X、γ，频率越来越高。",
      visual: "spectrum",
      quiz: [
        {
          type: "choice",
          q: "电磁波谱中频率最低的是？",
          options: ["无线电波", "红外线", "可见光", "γ 射线"],
          answer: "无线电波",
          why: "按频率从低到高，无线电波频率最低。"
        },
        {
          type: "choice",
          q: "频率越高，波长？",
          options: ["越短", "越长", "不变", "为零"],
          answer: "越短",
          why: "c=λf，频率越高波长越短。"
        },
        {
          type: "choice",
          q: "X 射线属于？",
          options: ["电磁波", "声波", "机械波", "重力波"],
          answer: "电磁波",
          why: "X 射线是电磁波谱中的一段。"
        }
      ],
      source: "人教版选择性必修第二册 P81-87"
    },
    {
      id: "xx2-em-application",
      title: "电磁波的应用",
      subtitle: "通信、遥感、医疗",
      badge: "应用",
      scene: "手机、Wi-Fi、雷达、遥感、X 光检查都用到电磁波。",
      sceneEmoji: "📱",
      explain: [
        "无线电波用于通信、广播、电视。",
        "微波用于雷达、微波炉、卫星通信。",
        "红外线用于遥控、遥感、热成像。",
        "X 射线用于医学透视，γ 射线用于治疗和探测。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "不同波段有不同应用。",
        "频率越高，能量越大，使用时要注意防护。"
      ],
      mnemonic: "无线电通信，微波雷达，红外遥控，X 光透视。",
      visual: "spectrum",
      quiz: [
        {
          type: "choice",
          q: "雷达主要利用？",
          options: ["微波", "红外线", "紫外线", "γ 射线"],
          answer: "微波",
          why: "雷达利用微波反射探测目标。"
        },
        {
          type: "choice",
          q: "电视遥控器主要利用？",
          options: ["红外线", "紫外线", "X 射线", "γ 射线"],
          answer: "红外线",
          why: "电视遥控器利用红外线传递信号。"
        },
        {
          type: "choice",
          q: "医学透视常用？",
          options: ["X 射线", "无线电波", "红外线", "微波"],
          answer: "X 射线",
          why: "X 射线能穿透软组织，常用于医学透视。"
        }
      ],
      source: "人教版选择性必修第二册 P81-87"
    },
    {
      id: "xx2-em-pollution",
      title: "电磁污染与防护",
      subtitle: "合理利用，注意防护",
      badge: "概念",
      scene: "手机、基站、微波炉都会产生电磁辐射，需要合理防护。",
      sceneEmoji: "⚠️",
      explain: [
        "过量的电磁辐射可能对人体和环境造成影响，叫**电磁污染**。",
        "防护措施：保持距离、减少暴露时间、使用屏蔽。",
        "电磁波频率越高，能量越大，防护要求越高。",
        "合理使用电子设备，不必过度恐慌。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "过量电磁辐射才可能造成危害。",
        "保持距离、减少暴露时间。"
      ],
      mnemonic: "距离远一点，时间短一点，屏蔽做好一点。",
      visual: "spectrum",
      quiz: [
        {
          type: "choice",
          q: "电磁污染指？",
          options: ["过量电磁辐射的影响", "没有电磁波", "光的折射", "声音太大"],
          answer: "过量电磁辐射的影响",
          why: "过量的电磁辐射可能对人体和环境造成影响，叫电磁污染。"
        },
        {
          type: "choice",
          q: "电磁防护的措施不包括？",
          options: ["增加暴露时间", "保持距离", "减少暴露时间", "使用屏蔽"],
          answer: "增加暴露时间",
          why: "应减少暴露时间，而不是增加。"
        },
        {
          type: "choice",
          q: "频率越高的电磁波，能量？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "频率越高，光子能量越大，防护要求越高。"
        }
      ],
      source: "人教版选择性必修第二册 P81-87"
    }
  ]
};