window.PHYSICS_BOOK3_CH12 = {
  id: "b3ch12",
  number: "第十二章",
  title: "电能 能量守恒定律",
  blurb: "电功、电功率、焦耳定律、闭合电路欧姆定律和电源效率。",
  color: "lav",
  cards: [
    {
      id: "b3-electric-work",
      title: "电功",
      subtitle: "W = UIt",
      badge: "公式",
      scene: "电饭锅、灯泡工作时，都在消耗电能。",
      sceneEmoji: "🍚",
      explain: [
        "电流做功的过程，就是电能转化为其他形式能的过程。",
        "`W=UIt`，U 是电压，I 是电流，t 是通电时间。",
        "单位焦耳（J）；生活中也用千瓦时（kW·h），1 kW·h=3.6×10⁶ J。",
        "电功越大，消耗的电能越多。"
      ],
      formula: {
        latex: "W = UIt",
        note: "W 是电流做的功，也是消耗的电能。"
      },
      symbols: [
        ["W", "电功", "J"],
        ["U", "电压", "V"],
        ["I", "电流", "A"],
        ["t", "时间", "s"]
      ],
      conditions: [
        "适用于任何电路。",
        "1 kW·h = 3.6×10⁶ J。"
      ],
      mnemonic: "电功等于电压乘电流乘时间。",
      visual: "circuit-energy",
      quiz: [
        {
          type: "choice",
          q: "电功的公式是？",
          options: ["W=UIt", "W=UI", "W=U/I", "W=I²R"],
          answer: "W=UIt",
          why: "电功等于电压、电流和通电时间的乘积。"
        },
        {
          type: "choice",
          q: "电功的单位是？",
          options: ["焦耳", "瓦特", "伏特", "安培"],
          answer: "焦耳",
          why: "电功的单位是焦耳，生活中也用千瓦时。"
        },
        {
          type: "choice",
          q: "1 kW·h 等于？",
          options: ["3.6×10⁶ J", "3.6×10³ J", "1000 J", "360 J"],
          answer: "3.6×10⁶ J",
          why: "1 kW·h = 1000 W × 3600 s = 3.6×10⁶ J。"
        }
      ],
      source: "人教版必修第三册 P79-82"
    },
    {
      id: "b3-electric-power",
      title: "电功率",
      subtitle: "P = UI",
      badge: "公式",
      scene: "灯泡铭牌上写着“220 V 40 W”，40 W 就是它的功率。",
      sceneEmoji: "💡",
      explain: [
        "电功率 `P=UI`，表示电流做功的快慢。",
        "单位瓦特（W），1 W=1 J/s。",
        "额定功率：用电器正常工作时的功率。",
        "实际功率：用电器实际工作时的功率，可能小于或大于额定功率。"
      ],
      formula: {
        latex: "P = UI",
        note: "P 是电功率；额定功率是正常工作时的功率。"
      },
      symbols: [
        ["P", "电功率", "W"],
        ["U", "电压", "V"],
        ["I", "电流", "A"]
      ],
      conditions: [
        "适用于任何电路。",
        "实际电压不同，实际功率也不同。"
      ],
      mnemonic: "电功率等于电压乘电流。",
      visual: "power",
      quiz: [
        {
          type: "choice",
          q: "电功率的公式是？",
          options: ["P=UI", "P=U/I", "P=UIt", "P=I²R"],
          answer: "P=UI",
          why: "电功率等于电压乘电流。"
        },
        {
          type: "choice",
          q: "额定功率指？",
          options: ["正常工作时的功率", "最大功率", "最小功率", "任意功率"],
          answer: "正常工作时的功率",
          why: "额定功率是用电器正常工作时的功率。"
        },
        {
          type: "choice",
          q: "电功率的单位是？",
          options: ["瓦特", "焦耳", "伏特", "欧姆"],
          answer: "瓦特",
          why: "电功率的单位是瓦特，1 W=1 J/s。"
        }
      ],
      source: "人教版必修第三册 P79-82"
    },
    {
      id: "b3-joule",
      title: "焦耳定律",
      subtitle: "Q = I²Rt",
      badge: "公式",
      scene: "电炉丝通电后会发热，电流通过电阻产生热量。",
      sceneEmoji: "🔥",
      explain: [
        "电流通过导体产生的热量，跟电流的二次方、电阻和通电时间成正比。",
        "`Q=I²Rt`，这就是焦耳定律。",
        "单位焦耳（J）。",
        "在纯电阻电路中，电功全部转化为热量，`W=Q`。"
      ],
      formula: {
        latex: "Q = I^2Rt",
        note: "焦耳定律适用于任何电路。"
      },
      symbols: [
        ["Q", "热量", "J"],
        ["I", "电流", "A"],
        ["R", "电阻", "Ω"],
        ["t", "时间", "s"]
      ],
      conditions: [
        "适用于任何电路。",
        "纯电阻电路中 W=Q。"
      ],
      mnemonic: "热量等于 I 方 R t。",
      visual: "joule",
      quiz: [
        {
          type: "choice",
          q: "焦耳定律的表达式是？",
          options: ["Q=I²Rt", "Q=IRt", "Q=I²R/t", "Q=IR²t"],
          answer: "Q=I²Rt",
          why: "电流产生的热量与电流二次方、电阻、时间成正比。"
        },
        {
          type: "choice",
          q: "电流变为原来的 2 倍，热量变为？",
          options: ["2 倍", "4 倍", "不变", "一半"],
          answer: "4 倍",
          why: "Q 与 I² 成正比，电流翻倍，热量变 4 倍。"
        },
        {
          type: "choice",
          q: "纯电阻电路中，电功和热量关系？",
          options: ["W=Q", "W>Q", "W<Q", "无关"],
          answer: "W=Q",
          why: "纯电阻电路中电能全部转化为热量，W=Q。"
        }
      ],
      source: "人教版必修第三册 P79-82"
    },
    {
      id: "b3-pure-resistance",
      title: "纯电阻与非纯电阻电路",
      subtitle: "电能是不是全变热",
      badge: "概念",
      scene: "电炉把电能全变成热；电动机把电能一部分变成机械能，一部分变成热。",
      sceneEmoji: "⚙️",
      explain: [
        "纯电阻电路：电能全部转化为内能，`W=Q`，`U=IR`。",
        "非纯电阻电路：电能还转化为机械能、化学能等，`W>Q`。",
        "电动机、电解槽是非纯电阻电路。",
        "非纯电阻电路中，不能用 `U=IR` 求电压。"
      ],
      formula: {
        latex: "\\begin{aligned} \\text{纯电阻：} W &= Q \\\\ \\text{非纯电阻：} W &> Q \\end{aligned}",
        note: "纯电阻 W=Q；非纯电阻 W>Q，U≠IR。"
      },
      symbols: [
        ["W", "电功", "J"],
        ["Q", "热量", "J"]
      ],
      conditions: [
        "纯电阻：电炉、灯泡（近似）。",
        "非纯电阻：电动机、电解槽。"
      ],
      mnemonic: "纯电阻全变热，非纯电阻还有别的能。",
      visual: "circuit-energy",
      quiz: [
        {
          type: "choice",
          q: "纯电阻电路中，电功和热量关系？",
          options: ["W=Q", "W>Q", "W<Q", "无关"],
          answer: "W=Q",
          why: "纯电阻电路中电能全部转化为内能，W=Q。"
        },
        {
          type: "choice",
          q: "电动机属于？",
          options: ["非纯电阻电路", "纯电阻电路", "断路", "短路"],
          answer: "非纯电阻电路",
          why: "电动机把电能一部分转化为机械能，是非纯电阻电路。"
        },
        {
          type: "choice",
          q: "非纯电阻电路中，能否用 U=IR？",
          options: ["不能", "能", "只能测电压", "只能测电流"],
          answer: "不能",
          why: "非纯电阻电路中 W>Q，U≠IR，不能用 U=IR 求电压。"
        }
      ],
      source: "人教版必修第三册 P79-82"
    },
    {
      id: "b3-emf",
      title: "电动势",
      subtitle: "电源把其他能转化为电能的本领",
      badge: "公式",
      scene: "电池铭牌上写着 1.5 V，这就是电池的电动势。",
      sceneEmoji: "🔋",
      explain: [
        "电动势 `E=W非/q`，表示电源把其他形式能转化为电能的本领。",
        "单位伏特（V）。",
        "电动势由电源本身决定，与电路无关。",
        "电动势越大，电源提供的电能本领越强。"
      ],
      formula: {
        latex: "E = \\frac{W_{\\mathrm{非}}}{q}",
        note: "W非 是非静电力做的功；电动势由电源本身决定。"
      },
      symbols: [
        ["E", "电动势", "V"],
        ["W非", "非静电力做的功", "J"],
        ["q", "电荷量", "C"]
      ],
      conditions: [
        "电动势由电源本身决定。",
        "电动势不是电压，但单位相同。"
      ],
      mnemonic: "电动势看电源本事，由电源本身决定。",
      visual: "closed-circuit",
      quiz: [
        {
          type: "choice",
          q: "电动势表示？",
          options: ["电源把其他能转化为电能的本领", "电路电压", "电阻大小", "电流大小"],
          answer: "电源把其他能转化为电能的本领",
          why: "电动势表示电源把其他形式能转化为电能的本领。"
        },
        {
          type: "choice",
          q: "电动势由什么决定？",
          options: ["电源本身", "外电路", "电流", "电压"],
          answer: "电源本身",
          why: "电动势由电源本身决定，与外电路无关。"
        },
        {
          type: "choice",
          q: "电动势的单位是？",
          options: ["伏特", "安培", "欧姆", "焦耳"],
          answer: "伏特",
          why: "电动势的单位是伏特（V）。"
        }
      ],
      source: "人教版必修第三册 P83-88"
    },
    {
      id: "b3-closed-circuit",
      title: "闭合电路欧姆定律",
      subtitle: "I = E/(R+r)",
      badge: "公式",
      scene: "电池接上灯泡，灯亮起来，电池内部也有电阻，会发热。",
      sceneEmoji: "🔌",
      explain: [
        "闭合电路由外电路和内电路组成。",
        "`I=E/(R+r)`，R 是外电阻，r 是电源内阻。",
        "也可以写成 `E=U外+U内`。",
        "外电阻越小，电流越大；内阻越大，电流越小。"
      ],
      formula: {
        latex: "I = \\frac{E}{R+r}",
        note: "E=U外+U内；r 是电源内阻。"
      },
      symbols: [
        ["E", "电动势", "V"],
        ["R", "外电阻", "Ω"],
        ["r", "电源内阻", "Ω"],
        ["I", "电流", "A"]
      ],
      conditions: [
        "闭合电路。",
        "E=U外+U内。"
      ],
      mnemonic: "闭合电路欧姆定律，E 除 R 加 r。",
      visual: "closed-circuit",
      quiz: [
        {
          type: "choice",
          q: "闭合电路欧姆定律的表达式是？",
          options: ["I=E/(R+r)", "I=E/R", "I=ER/r", "I=(R+r)/E"],
          answer: "I=E/(R+r)",
          why: "闭合电路电流等于电动势除以外电阻与内阻之和。"
        },
        {
          type: "choice",
          q: "E 等于？",
          options: ["U外+U内", "U外-U内", "U外/U内", "U外·U内"],
          answer: "U外+U内",
          why: "电动势等于外电压与内电压之和。"
        },
        {
          type: "choice",
          q: "外电阻越小，电流？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "I=E/(R+r)，R 越小，电流越大。"
        }
      ],
      source: "人教版必修第三册 P83-88"
    },
    {
      id: "b3-terminal-voltage",
      title: "路端电压",
      subtitle: "U = E − Ir",
      badge: "公式",
      scene: "多开几件电器，灯光会变暗，因为路端电压变小了。",
      sceneEmoji: "🔅",
      explain: [
        "路端电压 `U=E-Ir`。",
        "外电阻增大，电流减小，路端电压增大。",
        "断路时 I=0，U=E。",
        "短路时 R=0，U=0，电流最大。"
      ],
      formula: {
        latex: "U = E - Ir",
        note: "断路 U=E；短路 U=0。"
      },
      symbols: [
        ["U", "路端电压", "V"],
        ["E", "电动势", "V"],
        ["I", "电流", "A"],
        ["r", "内阻", "Ω"]
      ],
      conditions: [
        "闭合电路。",
        "断路 U=E，短路 U=0。"
      ],
      mnemonic: "路端电压等于电动势减内压降。",
      visual: "closed-circuit",
      quiz: [
        {
          type: "choice",
          q: "路端电压的表达式是？",
          options: ["U=E-Ir", "U=E+Ir", "U=Ir-E", "U=E/r"],
          answer: "U=E-Ir",
          why: "路端电压等于电动势减去内阻上的电压降。"
        },
        {
          type: "choice",
          q: "断路时，路端电压等于？",
          options: ["E", "0", "Ir", "E/2"],
          answer: "E",
          why: "断路时电流为零，U=E-Ir=E。"
        },
        {
          type: "choice",
          q: "外电阻增大，路端电压？",
          options: ["增大", "减小", "不变", "为零"],
          answer: "增大",
          why: "外电阻增大，电流减小，内压降 Ir 减小，路端电压增大。"
        }
      ],
      source: "人教版必修第三册 P83-88"
    },
    {
      id: "b3-power-efficiency",
      title: "电源的功率与效率",
      subtitle: "总功率、输出功率、效率",
      badge: "公式",
      scene: "电动车电池标着效率，效率越高，跑得越远。",
      sceneEmoji: "🛵",
      explain: [
        "电源总功率 `P总=EI`。",
        "电源输出功率 `P出=UI`。",
        "内阻发热功率 `P内=I²r`。",
        "效率 `η=P出/P总=U/E`。"
      ],
      formula: {
        latex: "\\begin{aligned} P_{\\mathrm{总}} &= EI \\\\ P_{\\mathrm{出}} &= UI \\\\ \\eta &= \\frac{U}{E} \\end{aligned}",
        note: "P总=EI，P出=UI，η=U/E。"
      },
      symbols: [
        ["P总", "总功率", "W"],
        ["P出", "输出功率", "W"],
        ["η", "效率", "无单位"]
      ],
      conditions: [
        "闭合电路。",
        "效率小于 1。"
      ],
      mnemonic: "总功率 EI，输出 UI，效率 U/E。",
      visual: "power",
      quiz: [
        {
          type: "choice",
          q: "电源总功率等于？",
          options: ["EI", "UI", "I²r", "U²/R"],
          answer: "EI",
          why: "电源总功率 P总=EI。"
        },
        {
          type: "choice",
          q: "电源效率等于？",
          options: ["U/E", "E/U", "UI/EI²", "I/E"],
          answer: "U/E",
          why: "效率 η=P出/P总=UI/EI=U/E。"
        },
        {
          type: "choice",
          q: "内阻发热功率等于？",
          options: ["I²r", "EI", "UI", "U²/R"],
          answer: "I²r",
          why: "内阻上的发热功率为 I²r。"
        }
      ],
      source: "人教版必修第三册 P83-88"
    },
    {
      id: "b3-ui-graph",
      title: "电源的 U-I 图像",
      subtitle: "截距是 E，斜率是 r",
      badge: "方法",
      scene: "测电源的电压和电流，画成 U-I 图，能读出电动势和内阻。",
      sceneEmoji: "📈",
      explain: [
        "由 `U=E-Ir`，U-I 图是一条向下倾斜的直线。",
        "纵轴截距是电动势 E。",
        "斜率的绝对值是内阻 r。",
        "横轴截距是短路电流 `I短=E/r`。"
      ],
      formula: {
        latex: "U = E - Ir",
        note: "纵截距 E，斜率绝对值 r，横截距 I短=E/r。"
      },
      symbols: [
        ["E", "电动势", "V"],
        ["r", "内阻", "Ω"],
        ["I短", "短路电流", "A"]
      ],
      conditions: [
        "闭合电路。",
        "U-I 图线是直线。"
      ],
      mnemonic: "U-I 图：截距 E，斜率 r。",
      visual: "ui-graph",
      quiz: [
        {
          type: "choice",
          q: "U-I 图的纵轴截距表示？",
          options: ["电动势", "内阻", "电流", "功率"],
          answer: "电动势",
          why: "U=E-Ir，I=0 时 U=E，纵截距是电动势。"
        },
        {
          type: "choice",
          q: "U-I 图斜率的绝对值表示？",
          options: ["内阻", "电动势", "外电阻", "电流"],
          answer: "内阻",
          why: "U=E-Ir，斜率绝对值为 r。"
        },
        {
          type: "choice",
          q: "横轴截距表示？",
          options: ["短路电流", "断路电流", "最大功率", "内阻"],
          answer: "短路电流",
          why: "U=0 时的电流为短路电流 I=E/r。"
        }
      ],
      source: "人教版必修第三册 P89-92"
    },
    {
      id: "b3-emf-experiment",
      title: "实验：测电动势和内阻",
      subtitle: "用 U-I 图求 E 和 r",
      badge: "实验",
      scene: "电池、滑动变阻器、电压表、电流表组成电路，改变电阻测多组数据。",
      sceneEmoji: "🧪",
      explain: [
        "改变滑动变阻器阻值，记录多组 U、I。",
        "画 U-I 图，纵截距是 E，斜率绝对值是 r。",
        "电压表测路端电压，电流表测干路电流。",
        "电池内阻较小时，电流不宜过大，避免发热影响。"
      ],
      formula: {
        latex: "U = E - Ir",
        note: "作图求 E、r；纵截距 E，斜率绝对值 r。"
      },
      symbols: [
        ["U", "路端电压", "V"],
        ["I", "干路电流", "A"],
        ["E", "电动势", "V"],
        ["r", "内阻", "Ω"]
      ],
      conditions: [
        "电压表测路端电压。",
        "电流表测干路电流。"
      ],
      mnemonic: "测多组 U、I，画线读截距和斜率。",
      visual: "experiment-emf",
      quiz: [
        {
          type: "choice",
          q: "测电动势和内阻，需要记录？",
          options: ["多组 U、I", "多组 U、R", "多组 I、R", "多组 P、t"],
          answer: "多组 U、I",
          why: "由 U=E-Ir，记录多组路端电压和电流，作图求 E、r。"
        },
        {
          type: "choice",
          q: "U-I 图的纵截距是？",
          options: ["E", "r", "I短", "P"],
          answer: "E",
          why: "I=0 时 U=E，纵截距是电动势。"
        },
        {
          type: "choice",
          q: "U-I 图斜率的绝对值是？",
          options: ["r", "E", "R", "I"],
          answer: "r",
          why: "U=E-Ir，斜率绝对值为内阻 r。"
        }
      ],
      source: "人教版必修第三册 P89-92"
    },
    {
      id: "b3-energy-sustainability",
      title: "能源与可持续发展",
      subtitle: "能量守恒，但可用能源有限",
      badge: "概念",
      scene: "火力发电、光伏发电、风力发电，都在把不同形式的能转化为电能。",
      sceneEmoji: "🌱",
      explain: [
        "能量守恒定律：能量不会创生或消灭，只会转化或转移。",
        "能源分为可再生能源和不可再生能源。",
        "煤、石油、天然气是不可再生能源；太阳能、风能、水能是可再生能源。",
        "提高能源利用效率、开发清洁能源，是可持续发展的方向。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "能量总量守恒，但高品质能源会逐渐减少。",
        "节能和提高效率同样重要。"
      ],
      mnemonic: "能量总量不变，可用能源有限；节能 + 清洁能源。",
      visual: "energy",
      quiz: [
        {
          type: "choice",
          q: "下列属于可再生能源的是？",
          options: ["太阳能", "煤", "石油", "天然气"],
          answer: "太阳能",
          why: "太阳能、风能、水能是可再生能源；煤、石油、天然气不可再生。"
        },
        {
          type: "choice",
          q: "能量守恒定律说明能量？",
          options: ["总量不变", "会消失", "会创生", "只能增加"],
          answer: "总量不变",
          why: "能量只会转化或转移，总量保持不变。"
        },
        {
          type: "choice",
          q: "可持续发展的方向包括？",
          options: ["提高效率、开发清洁能源", "多烧煤", "浪费能源", "停止发电"],
          answer: "提高效率、开发清洁能源",
          why: "提高能源利用效率、开发清洁能源有助于可持续发展。"
        }
      ],
      source: "人教版必修第三册 P93-102"
    }
  ]
};