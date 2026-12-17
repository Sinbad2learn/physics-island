window.PHYSICS_BOOK5_CH5 = {
  id: "xx2ch5",
  number: "第五章",
  title: "传感器",
  blurb: "光敏、热敏、霍尔、电容式传感器和自动控制。",
  color: "mint",
  cards: [
    {
      id: "xx2-sensor-intro",
      title: "认识传感器",
      subtitle: "把非电学量变成电学量",
      badge: "概念",
      scene: "手机能自动调节亮度、空调能感知室温，都靠传感器。",
      sceneEmoji: "📱",
      explain: [
        "传感器能感受被测量，并按一定规律把它转换成可用信号。",
        "传感器通常把温度、光照、压力等**非电学量**转换成电压、电流等**电学量**。",
        "传感器是信息采集的入口。",
        "常见的被测量有光、热、力、磁、位移等。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "感受被测量。",
        "按规律转换成可用信号。"
      ],
      mnemonic: "传感器：感受外界，变成电信号。",
      visual: "sensor-basic",
      quiz: [
        {
          type: "choice",
          q: "传感器的主要作用？",
          options: ["把非电学量转换成电学量", "产生电能", "储存电荷", "改变重力"],
          answer: "把非电学量转换成电学量",
          why: "传感器感受被测量，并把它转换成电压、电流等电学量。"
        },
        {
          type: "choice",
          q: "下面属于非电学量的是？",
          options: ["温度", "电压", "电流", "电阻"],
          answer: "温度",
          why: "温度是非电学量，传感器可以把它转换成电学量。"
        },
        {
          type: "choice",
          q: "传感器在信息系统中的作用？",
          options: ["信息采集", "信息显示", "信息存储", "信息删除"],
          answer: "信息采集",
          why: "传感器是信息采集的入口。"
        }
      ],
      source: "人教版选择性必修第二册 P89-94"
    },
    {
      id: "xx2-sensor-parts",
      title: "传感器的组成",
      subtitle: "敏感元件 + 转换元件",
      badge: "概念",
      scene: "电子秤里，弹性体感受压力，应变片把形变变成电阻变化。",
      sceneEmoji: "🧩",
      explain: [
        "传感器一般由**敏感元件**和**转换元件**组成。",
        "敏感元件直接感受被测量。",
        "转换元件把敏感元件的输出转换成电学量。",
        "有的传感器还包括转换电路，把信号放大或处理。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "敏感元件感受被测量。",
        "转换元件输出电信号。"
      ],
      mnemonic: "敏感元件先感受，转换元件再变电。",
      visual: "sensor-basic",
      quiz: [
        {
          type: "choice",
          q: "传感器一般由什么组成？",
          options: ["敏感元件和转换元件", "电源和开关", "电阻和电容", "灯泡和电池"],
          answer: "敏感元件和转换元件",
          why: "传感器一般由敏感元件和转换元件组成。"
        },
        {
          type: "choice",
          q: "敏感元件的作用？",
          options: ["直接感受被测量", "放大电压", "储存电荷", "产生磁场"],
          answer: "直接感受被测量",
          why: "敏感元件直接感受被测量。"
        },
        {
          type: "choice",
          q: "转换元件的作用？",
          options: ["把输出转换成电学量", "感受温度", "产生重力", "显示数字"],
          answer: "把输出转换成电学量",
          why: "转换元件把敏感元件的输出转换成电学量。"
        }
      ],
      source: "人教版选择性必修第二册 P89-94"
    },
    {
      id: "xx2-photoresistor",
      title: "光敏电阻",
      subtitle: "光照越强，电阻越小",
      badge: "概念",
      scene: "路灯天黑自动亮，靠光敏电阻感知光照。",
      sceneEmoji: "💡",
      explain: [
        "光敏电阻的阻值随光照增强而**减小**。",
        "它用半导体材料制成，光照使载流子增多，导电能力增强。",
        "光敏电阻可以把光照强弱转换成电阻变化。",
        "常用于光控开关、自动照明、报警器。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "光照增强，电阻减小。",
        "常用于光控电路。"
      ],
      mnemonic: "光照越强，光敏电阻越小。",
      visual: "photoresistor",
      quiz: [
        {
          type: "choice",
          q: "光照增强时，光敏电阻阻值？",
          options: ["减小", "增大", "不变", "为零"],
          answer: "减小",
          why: "光敏电阻的阻值随光照增强而减小。"
        },
        {
          type: "choice",
          q: "光敏电阻常用材料是？",
          options: ["半导体", "铜", "玻璃", "橡胶"],
          answer: "半导体",
          why: "光敏电阻用半导体材料制成，光照使载流子增多。"
        },
        {
          type: "choice",
          q: "光敏电阻可用于？",
          options: ["光控开关", "测重力", "测电荷", "产生磁场"],
          answer: "光控开关",
          why: "光敏电阻可用于光控开关、自动照明等。"
        }
      ],
      source: "人教版选择性必修第二册 P95-100"
    },
    {
      id: "xx2-thermistor",
      title: "热敏电阻",
      subtitle: "温度变化，电阻变化",
      badge: "概念",
      scene: "电饭锅能自动保温，靠热敏电阻感知温度。",
      sceneEmoji: "🌡️",
      explain: [
        "热敏电阻的阻值随温度变化。",
        "NTC 热敏电阻：温度升高，电阻减小。",
        "PTC 热敏电阻：温度升高，电阻增大。",
        "常用于测温、控温、过热保护。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "NTC：温度升高电阻减小。",
        "PTC：温度升高电阻增大。"
      ],
      mnemonic: "NTC 越热越小，PTC 越热越大。",
      visual: "thermistor",
      quiz: [
        {
          type: "choice",
          q: "NTC 热敏电阻温度升高时，电阻？",
          options: ["减小", "增大", "不变", "为零"],
          answer: "减小",
          why: "NTC 热敏电阻温度升高，电阻减小。"
        },
        {
          type: "choice",
          q: "PTC 热敏电阻温度升高时，电阻？",
          options: ["增大", "减小", "不变", "为零"],
          answer: "增大",
          why: "PTC 热敏电阻温度升高，电阻增大。"
        },
        {
          type: "choice",
          q: "热敏电阻可用于？",
          options: ["测温控温", "测光照", "测磁场", "测位移"],
          answer: "测温控温",
          why: "热敏电阻常用于测温、控温和过热保护。"
        }
      ],
      source: "人教版选择性必修第二册 P95-100"
    },
    {
      id: "xx2-hall",
      title: "霍尔元件",
      subtitle: "用磁场测位移、转速",
      badge: "公式",
      scene: "电动车转把、无刷电机用霍尔元件感知磁场变化。",
      sceneEmoji: "🧲",
      explain: [
        "霍尔效应：载流导体放在磁场中，载流子受洛伦兹力偏转，在导体两侧形成电势差。",
        "这个电势差叫霍尔电压。",
        "`U_H=kIB/d`，k 是霍尔系数，d 是厚度。",
        "霍尔元件可用来测磁感应强度、位移、转速。"
      ],
      formula: {
        latex: "U_H = k\\frac{IB}{d}",
        note: "k 是霍尔系数，d 是元件厚度。"
      },
      symbols: [
        ["U_H", "霍尔电压", "V"],
        ["k", "霍尔系数", "与材料有关"],
        ["I", "电流", "A"],
        ["B", "磁感应强度", "T"],
        ["d", "厚度", "m"]
      ],
      conditions: [
        "载流导体处于磁场中。",
        "磁场方向与电流方向垂直。"
      ],
      mnemonic: "磁场偏转载流子，两侧出现霍尔电压。",
      visual: "hall",
      quiz: [
        {
          type: "choice",
          q: "霍尔电压由什么产生？",
          options: ["载流子受洛伦兹力偏转", "光的折射", "电磁感应", "静电屏蔽"],
          answer: "载流子受洛伦兹力偏转",
          why: "载流导体在磁场中，载流子受洛伦兹力偏转，形成霍尔电压。"
        },
        {
          type: "choice",
          q: "霍尔电压公式是？",
          options: ["U_H=kIB/d", "U_H=kd/(IB)", "U_H=kI/(Bd)", "U_H=kB/(Id)"],
          answer: "U_H=kIB/d",
          why: "霍尔电压 U_H=kIB/d。"
        },
        {
          type: "choice",
          q: "霍尔元件可用于？",
          options: ["测磁感应强度", "测光照", "测温度", "测质量"],
          answer: "测磁感应强度",
          why: "霍尔元件可用来测磁感应强度、位移、转速等。"
        }
      ],
      source: "人教版选择性必修第二册 P95-100"
    },
    {
      id: "xx2-capacitive-sensor",
      title: "电容式传感器",
      subtitle: "用电容变化测位移",
      badge: "公式",
      scene: "手机触摸屏、电子秤里都有电容式传感器。",
      sceneEmoji: "📱",
      explain: [
        "电容式传感器把位移、压力等转换成电容变化。",
        "平行板电容 `C=εS/(4πkd)`。",
        "极板间距 d 变化、正对面积 S 变化、介质变化，都会改变电容。",
        "再通过电路把电容变化转换成电压或电流信号。"
      ],
      formula: {
        latex: "C = \\frac{\\varepsilon S}{4\\pi k d}",
        note: "d 变化、S 变化或介质变化都会改变电容。"
      },
      symbols: [
        ["C", "电容", "F"],
        ["ε", "介电常数", "F/m"],
        ["S", "正对面积", "m²"],
        ["d", "极板间距", "m"]
      ],
      conditions: [
        "平行板电容器。",
        "位移或压力改变 d 或 S。"
      ],
      mnemonic: "间距变、面积变，电容就变。",
      visual: "capacitive-sensor",
      quiz: [
        {
          type: "choice",
          q: "电容式传感器常把什么转换成电容变化？",
          options: ["位移或压力", "光照", "温度", "磁场"],
          answer: "位移或压力",
          why: "电容式传感器把位移、压力等转换成电容变化。"
        },
        {
          type: "choice",
          q: "极板间距变大，电容？",
          options: ["变小", "变大", "不变", "为零"],
          answer: "变小",
          why: "C 与 d 成反比，间距变大电容变小。"
        },
        {
          type: "choice",
          q: "正对面积变大，电容？",
          options: ["变大", "变小", "不变", "为零"],
          answer: "变大",
          why: "C 与正对面积 S 成正比。"
        }
      ],
      source: "人教版选择性必修第二册 P95-100"
    },
    {
      id: "xx2-force-sensor",
      title: "力传感器",
      subtitle: "把力变成电信号",
      badge: "概念",
      scene: "电子秤称重时，力传感器把压力转换成电信号。",
      sceneEmoji: "⚖️",
      explain: [
        "力传感器把力转换成电信号。",
        "常用应变片：受力形变，电阻改变。",
        "通过测量电阻变化，得到力的大小。",
        "电子秤、压力检测、机械手都用到力传感器。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "力使敏感元件形变。",
        "形变转换成电阻或电压变化。"
      ],
      mnemonic: "受力变形，电阻变化，力就变成电信号。",
      visual: "force-sensor",
      quiz: [
        {
          type: "choice",
          q: "力传感器把什么转换成电信号？",
          options: ["力", "光照", "温度", "磁场"],
          answer: "力",
          why: "力传感器把力转换成电信号。"
        },
        {
          type: "choice",
          q: "常用应变片受力后，什么改变？",
          options: ["电阻", "光照", "电容", "磁场"],
          answer: "电阻",
          why: "应变片受力形变，电阻改变。"
        },
        {
          type: "choice",
          q: "力传感器的应用？",
          options: ["电子秤", "光控灯", "温度计", "指南针"],
          answer: "电子秤",
          why: "电子秤利用力传感器测量重力。"
        }
      ],
      source: "人教版选择性必修第二册 P95-100"
    },
    {
      id: "xx2-auto-control",
      title: "自动控制装置",
      subtitle: "传感器 + 控制器 + 执行器",
      badge: "应用",
      scene: "光控路灯天黑自动亮，温控箱温度低了自动加热。",
      sceneEmoji: "🤖",
      explain: [
        "自动控制装置一般由传感器、控制器和执行器组成。",
        "传感器采集信号，控制器比较设定值，执行器动作。",
        "设定阈值，超过阈值就触发动作。",
        "例：光控路灯、温控箱、自动门。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "传感器采集信号。",
        "控制器按阈值判断，执行器动作。"
      ],
      mnemonic: "传感器看，控制器判，执行器动。",
      visual: "auto-control",
      quiz: [
        {
          type: "choice",
          q: "自动控制装置一般不包括？",
          options: ["传感器", "控制器", "执行器", "发电机"],
          answer: "发电机",
          why: "自动控制装置一般由传感器、控制器和执行器组成。"
        },
        {
          type: "choice",
          q: "控制器的作用？",
          options: ["比较设定值并判断", "采集信号", "执行动作", "产生电能"],
          answer: "比较设定值并判断",
          why: "控制器把传感器信号与设定值比较，判断是否触发执行器。"
        },
        {
          type: "choice",
          q: "光控路灯属于？",
          options: ["自动控制装置", "发电机", "电动机", "变压器"],
          answer: "自动控制装置",
          why: "光控路灯根据光照自动开关，是自动控制装置。"
        }
      ],
      source: "人教版选择性必修第二册 P101-108"
    },
    {
      id: "xx2-sensor-info",
      title: "传感器与信息技术",
      subtitle: "信息采集的入口",
      badge: "应用",
      scene: "手机、汽车、工厂、医院都在用传感器采集信息。",
      sceneEmoji: "🌐",
      explain: [
        "传感器是信息技术中信息采集的入口。",
        "传感器把外界信息转换成电信号，交给计算机处理。",
        "物联网、智能家居、自动驾驶都依赖大量传感器。",
        "传感器精度和可靠性直接影响系统性能。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "传感器采集信息。",
        "电信号交给计算机处理。"
      ],
      mnemonic: "传感器采集，计算机处理，执行器动作。",
      visual: "sensor-basic",
      quiz: [
        {
          type: "choice",
          q: "传感器在信息技术中的作用？",
          options: ["信息采集", "信息显示", "信息删除", "信息存储"],
          answer: "信息采集",
          why: "传感器是信息采集的入口。"
        },
        {
          type: "choice",
          q: "传感器把外界信息转换成？",
          options: ["电信号", "光信号", "声信号", "机械信号"],
          answer: "电信号",
          why: "传感器把外界信息转换成电信号，交给计算机处理。"
        },
        {
          type: "choice",
          q: "下面依赖大量传感器的是？",
          options: ["自动驾驶", "铅笔", "书本", "椅子"],
          answer: "自动驾驶",
          why: "自动驾驶依赖大量传感器感知环境。"
        }
      ],
      source: "人教版选择性必修第二册 P89-108"
    }
  ]
};