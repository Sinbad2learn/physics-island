window.PHYSICS_BOOK5_CH3 = {
  id: "xx2ch3",
  number: "第三章",
  title: "交变电流",
  blurb: "交流电的产生、描述、变压器和远距离输电。",
  color: "sky",
  cards: [
    {
      id: "xx2-ac",
      title: "交变电流",
      subtitle: "大小和方向周期性变化",
      badge: "概念",
      scene: "家里的插座提供交流电，电流方向一直在变。",
      sceneEmoji: "🔌",
      explain: [
        "大小和方向随时间做周期性变化的电流，叫**交变电流**。",
        "按正弦规律变化的叫**正弦交流电**。",
        "我国生活用电频率是 50 Hz。",
        "交流电的方向每隔半个周期改变一次。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "电流大小和方向周期性变化。",
        "正弦交流电按正弦规律变化。"
      ],
      mnemonic: "方向来回变，大小也周期变，就是交流电。",
      visual: "ac-wave",
      quiz: [
        {
          type: "choice",
          q: "交变电流的特点是？",
          options: ["大小和方向周期性变化", "大小不变", "方向不变", "始终为零"],
          answer: "大小和方向周期性变化",
          why: "交变电流的大小和方向都随时间做周期性变化。"
        },
        {
          type: "choice",
          q: "我国生活用电频率是？",
          options: ["50 Hz", "60 Hz", "100 Hz", "1 Hz"],
          answer: "50 Hz",
          why: "我国交流电频率为 50 Hz。"
        },
        {
          type: "choice",
          q: "正弦交流电按什么规律变化？",
          options: ["正弦规律", "直线", "抛物线", "折线"],
          answer: "正弦规律",
          why: "正弦交流电的电流、电压按正弦规律变化。"
        }
      ],
      source: "人教版选择性必修第二册 P47-51"
    },
    {
      id: "xx2-ac-generation",
      title: "交流电的产生",
      subtitle: "线圈在磁场中转动",
      badge: "概念",
      scene: "线圈在磁场中匀速转动，产生正弦交流电。",
      sceneEmoji: "🌀",
      explain: [
        "线圈在匀强磁场中绕垂直于磁场的轴匀速转动，产生正弦交流电。",
        "线圈每转一圈，电流方向改变两次。",
        "感应电动势最大值 `E_m=NBSω`。",
        "N 是匝数，B 是磁感应强度，S 是线圈面积，ω 是角速度。"
      ],
      formula: {
        latex: "E_m = NBS\\omega",
        note: "N 匝数，B 磁感应强度，S 面积，ω 角速度。"
      },
      symbols: [
        ["E_m", "峰值电动势", "V"],
        ["N", "线圈匝数", "匝"],
        ["B", "磁感应强度", "T"],
        ["S", "线圈面积", "m²"],
        ["ω", "角速度", "rad/s"]
      ],
      conditions: [
        "线圈在匀强磁场中匀速转动。",
        "转轴垂直于磁场。"
      ],
      mnemonic: "线圈转进磁场，峰值等于 NBSω。",
      visual: "ac-generator",
      quiz: [
        {
          type: "choice",
          q: "交流发电机利用什么产生电动势？",
          options: ["电磁感应", "静电感应", "全反射", "衍射"],
          answer: "电磁感应",
          why: "线圈在磁场中转动，磁通量变化，产生感应电动势。"
        },
        {
          type: "choice",
          q: "峰值电动势 E_m 等于？",
          options: ["NBSω", "NBS/ω", "NB/ωS", "NS/Bω"],
          answer: "NBSω",
          why: "线圈在匀强磁场中匀速转动，峰值电动势 E_m=NBSω。"
        },
        {
          type: "choice",
          q: "线圈每转一圈，电流方向改变几次？",
          options: ["2 次", "1 次", "4 次", "不变"],
          answer: "2 次",
          why: "线圈每转一圈经过中性面两次，电流方向改变两次。"
        }
      ],
      source: "人教版选择性必修第二册 P47-51"
    },
    {
      id: "xx2-neutral-plane",
      title: "中性面",
      subtitle: "磁通量最大，电动势为零",
      badge: "概念",
      scene: "线圈转到与磁场垂直的位置时，感应电动势为零。",
      sceneEmoji: "📐",
      explain: [
        "线圈平面与磁场垂直的位置叫**中性面**。",
        "中性面处磁通量最大，但磁通量变化率为零。",
        "所以中性面处感应电动势为零。",
        "线圈经过中性面时，电流方向改变。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "线圈平面与磁场垂直。",
        "磁通量最大，电动势为零。"
      ],
      mnemonic: "中性面：磁通量最大，电动势为零，电流换向。",
      visual: "ac-generator",
      quiz: [
        {
          type: "choice",
          q: "中性面处，线圈平面与磁场？",
          options: ["垂直", "平行", "斜交", "重合"],
          answer: "垂直",
          why: "中性面是线圈平面与磁场垂直的位置。"
        },
        {
          type: "choice",
          q: "中性面处，感应电动势？",
          options: ["为零", "最大", "最小但不为零", "无法确定"],
          answer: "为零",
          why: "中性面处磁通量变化率为零，感应电动势为零。"
        },
        {
          type: "choice",
          q: "线圈经过中性面时，电流方向？",
          options: ["改变", "不变", "最大", "为零但不变"],
          answer: "改变",
          why: "线圈经过中性面时，感应电流方向改变。"
        }
      ],
      source: "人教版选择性必修第二册 P47-51"
    },
    {
      id: "xx2-ac-expression",
      title: "交流电的瞬时值",
      subtitle: "e = E_m sinωt",
      badge: "公式",
      scene: "从中性面开始计时，交流电的电动势按正弦规律变化。",
      sceneEmoji: "🌊",
      explain: [
        "从中性面开始计时，`e=E_m sinωt`。",
        "`ω=2π/T=2πf`。",
        "t=0 时在中性面，e=0。",
        "峰值 E_m 和角频率 ω 由发电机决定。"
      ],
      formula: {
        latex: "e = E_m\\sin\\omega t",
        note: "从中性面开始计时；ω=2π/T。"
      },
      symbols: [
        ["e", "瞬时电动势", "V"],
        ["E_m", "峰值电动势", "V"],
        ["ω", "角频率", "rad/s"],
        ["t", "时间", "s"]
      ],
      conditions: [
        "从中性面开始计时。",
        "正弦交流电。"
      ],
      mnemonic: "中性面计时，电动势正弦变化。",
      visual: "ac-wave",
      quiz: [
        {
          type: "choice",
          q: "从中性面开始计时，电动势表达式是？",
          options: ["e=E_m sinωt", "e=E_m cosωt", "e=E_m", "e=0"],
          answer: "e=E_m sinωt",
          why: "从中性面开始计时，e=E_m sinωt。"
        },
        {
          type: "choice",
          q: "t=0 时，线圈在中性面，电动势？",
          options: ["为零", "最大", "负最大", "无法确定"],
          answer: "为零",
          why: "中性面处电动势为零。"
        },
        {
          type: "choice",
          q: "ω 等于？",
          options: ["2π/T", "T/2π", "2πT", "1/T"],
          answer: "2π/T",
          why: "角频率 ω=2π/T=2πf。"
        }
      ],
      source: "人教版选择性必修第二册 P52-55"
    },
    {
      id: "xx2-peak",
      title: "峰值",
      subtitle: "交流电的最大值",
      badge: "公式",
      scene: "交流电压表测的是有效值，但电容耐压要看峰值。",
      sceneEmoji: "📈",
      explain: [
        "峰值是交流电在一个周期内达到的最大值。",
        "`E_m=NBSω`。",
        "电容器的耐压值必须大于峰值。",
        "峰值不一定等于有效值。"
      ],
      formula: {
        latex: "E_m = NBS\\omega",
        note: "峰值是最大值，电容耐压要按峰值选。"
      },
      symbols: [
        ["E_m", "峰值电动势", "V"],
        ["N", "匝数", "匝"],
        ["B", "磁感应强度", "T"],
        ["S", "面积", "m²"],
        ["ω", "角速度", "rad/s"]
      ],
      conditions: [
        "正弦交流电。",
        "峰值是最大值。"
      ],
      mnemonic: "峰值是最大，耐压按峰值选。",
      visual: "ac-wave",
      quiz: [
        {
          type: "choice",
          q: "峰值是交流电的？",
          options: ["最大值", "平均值", "有效值", "最小值"],
          answer: "最大值",
          why: "峰值是交流电在一个周期内达到的最大值。"
        },
        {
          type: "choice",
          q: "电容器耐压值应大于？",
          options: ["峰值", "有效值", "平均值", "零"],
          answer: "峰值",
          why: "电容耐压值必须大于交流电的峰值。"
        },
        {
          type: "choice",
          q: "峰值电动势 E_m 等于？",
          options: ["NBSω", "NBS/ω", "NB/ω", "NS/B"],
          answer: "NBSω",
          why: "E_m=NBSω。"
        }
      ],
      source: "人教版选择性必修第二册 P52-55"
    },
    {
      id: "xx2-rms",
      title: "有效值",
      subtitle: "U = U_m/√2",
      badge: "公式",
      scene: "交流电压表显示 220 V，这是有效值，不是峰值。",
      sceneEmoji: "🔌",
      explain: [
        "有效值是根据电流的**热效应**定义的。",
        "正弦交流电：`U=U_m/√2`，`I=I_m/√2`。",
        "家庭用电 220 V 是有效值，峰值约 311 V。",
        "计算功率、热量时用有效值。"
      ],
      formula: {
        latex: "U = \\frac{U_m}{\\sqrt{2}}, \\quad I = \\frac{I_m}{\\sqrt{2}}",
        note: "只适用于正弦交流电；功率、热量用有效值。"
      },
      symbols: [
        ["U", "有效电压", "V"],
        ["U_m", "峰值电压", "V"],
        ["I", "有效电流", "A"],
        ["I_m", "峰值电流", "A"]
      ],
      conditions: [
        "正弦交流电。",
        "有效值按热效应定义。"
      ],
      mnemonic: "正弦交流电，有效值等于峰值除根号 2。",
      visual: "ac-wave",
      quiz: [
        {
          type: "choice",
          q: "正弦交流电的有效值 U 等于？",
          options: ["U_m/√2", "U_m√2", "U_m/2", "U_m"],
          answer: "U_m/√2",
          why: "正弦交流电 U=U_m/√2。"
        },
        {
          type: "choice",
          q: "家庭用电 220 V 是？",
          options: ["有效值", "峰值", "平均值", "瞬时值"],
          answer: "有效值",
          why: "家庭用电 220 V 是有效值，峰值约 311 V。"
        },
        {
          type: "choice",
          q: "计算功率、热量时用？",
          options: ["有效值", "峰值", "平均值", "瞬时值"],
          answer: "有效值",
          why: "计算功率和热量时用有效值。"
        }
      ],
      source: "人教版选择性必修第二册 P52-55"
    },
    {
      id: "xx2-ac-period",
      title: "周期与频率",
      subtitle: "T = 1/f",
      badge: "公式",
      scene: "我国交流电 50 Hz，一个周期 0.02 s。",
      sceneEmoji: "⏱️",
      explain: [
        "周期 T：交流电完成一次完整变化的时间。",
        "频率 f：1 秒内完成完整变化的次数，`f=1/T`。",
        "我国交流电 f=50 Hz，T=0.02 s。",
        "角频率 `ω=2πf`。"
      ],
      formula: {
        latex: "f = \\frac{1}{T}, \\quad \\omega = 2\\pi f",
        note: "我国交流电 f=50 Hz，T=0.02 s。"
      },
      symbols: [
        ["T", "周期", "s"],
        ["f", "频率", "Hz"],
        ["ω", "角频率", "rad/s"]
      ],
      conditions: [
        "周期和频率互为倒数。",
        "ω=2πf。"
      ],
      mnemonic: "50 Hz 对应 0.02 秒，周期频率互为倒数。",
      visual: "ac-wave",
      quiz: [
        {
          type: "choice",
          q: "我国交流电频率是？",
          options: ["50 Hz", "60 Hz", "100 Hz", "1 Hz"],
          answer: "50 Hz",
          why: "我国交流电频率为 50 Hz。"
        },
        {
          type: "choice",
          q: "50 Hz 对应的周期是？",
          options: ["0.02 s", "0.2 s", "0.01 s", "2 s"],
          answer: "0.02 s",
          why: "T=1/f=1/50 s=0.02 s。"
        },
        {
          type: "choice",
          q: "角频率 ω 等于？",
          options: ["2πf", "f/2π", "2π/f", "1/f"],
          answer: "2πf",
          why: "角频率 ω=2πf。"
        }
      ],
      source: "人教版选择性必修第二册 P52-55"
    },
    {
      id: "xx2-transformer",
      title: "变压器",
      subtitle: "改变交流电压",
      badge: "概念",
      scene: "手机充电器里有变压器，把 220 V 变成低压。",
      sceneEmoji: "🔌",
      explain: [
        "变压器利用**互感**改变交流电压。",
        "由原线圈、副线圈和铁芯组成。",
        "变压器只能改变交流电压，不能改变直流电压。",
        "原副线圈匝数不同，电压比不同。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "变压器利用互感。",
        "只能用于交流电。"
      ],
      mnemonic: "铁芯两线圈，互感变电压；直流不行。",
      visual: "transformer",
      quiz: [
        {
          type: "choice",
          q: "变压器利用什么原理？",
          options: ["互感", "自感", "涡流", "衍射"],
          answer: "互感",
          why: "变压器利用原副线圈的互感改变电压。"
        },
        {
          type: "choice",
          q: "变压器能改变直流电压吗？",
          options: ["不能", "能", "只能升压", "只能降压"],
          answer: "不能",
          why: "变压器利用电磁感应，只能改变交流电压。"
        },
        {
          type: "choice",
          q: "变压器由什么组成？",
          options: ["原线圈、副线圈和铁芯", "只有线圈", "只有铁芯", "电阻和电容"],
          answer: "原线圈、副线圈和铁芯",
          why: "变压器由原线圈、副线圈和铁芯组成。"
        }
      ],
      source: "人教版选择性必修第二册 P56-60"
    },
    {
      id: "xx2-transformer-voltage",
      title: "变压器的电压比",
      subtitle: "U₁/U₂ = n₁/n₂",
      badge: "公式",
      scene: "原线圈匝数多、副线圈匝数少，就是降压变压器。",
      sceneEmoji: "⚖️",
      explain: [
        "理想变压器电压比等于匝数比：`U1/U2=n1/n2`。",
        "n2>n1 是升压变压器。",
        "n2<n1 是降压变压器。",
        "电压比由匝数比决定。"
      ],
      formula: {
        latex: "\\frac{U_1}{U_2} = \\frac{n_1}{n_2}",
        note: "n2>n1 升压，n2<n1 降压。"
      },
      symbols: [
        ["U₁", "原线圈电压", "V"],
        ["U₂", "副线圈电压", "V"],
        ["n₁", "原线圈匝数", "匝"],
        ["n₂", "副线圈匝数", "匝"]
      ],
      conditions: [
        "理想变压器。",
        "电压比等于匝数比。"
      ],
      mnemonic: "电压比等于匝数比，副线圈多就升压。",
      visual: "transformer",
      quiz: [
        {
          type: "choice",
          q: "理想变压器电压比等于？",
          options: ["匝数比", "电流比", "电阻比", "功率比"],
          answer: "匝数比",
          why: "U1/U2=n1/n2，电压比等于匝数比。"
        },
        {
          type: "choice",
          q: "副线圈匝数大于原线圈，是？",
          options: ["升压变压器", "降压变压器", "不变压", "直流变压器"],
          answer: "升压变压器",
          why: "n2>n1 时，U2>U1，是升压变压器。"
        },
        {
          type: "choice",
          q: "副线圈匝数小于原线圈，是？",
          options: ["降压变压器", "升压变压器", "不变压", "直流变压器"],
          answer: "降压变压器",
          why: "n2<n1 时，U2<U1，是降压变压器。"
        }
      ],
      source: "人教版选择性必修第二册 P56-60"
    },
    {
      id: "xx2-transformer-current",
      title: "变压器的电流比",
      subtitle: "I₁/I₂ = n₂/n₁",
      badge: "公式",
      scene: "升压变压器电压升高，电流反而减小。",
      sceneEmoji: "🔁",
      explain: [
        "理想变压器输入功率等于输出功率：`P1=P2`。",
        "由 `U1I1=U2I2` 得 `I1/I2=n2/n1`。",
        "电压升高多少倍，电流就减小多少倍。",
        "电流比与匝数比成反比。"
      ],
      formula: {
        latex: "\\frac{I_1}{I_2} = \\frac{n_2}{n_1}",
        note: "理想变压器 P1=P2，电流比与匝数比成反比。"
      },
      symbols: [
        ["I₁", "原线圈电流", "A"],
        ["I₂", "副线圈电流", "A"],
        ["n₁", "原线圈匝数", "匝"],
        ["n₂", "副线圈匝数", "匝"]
      ],
      conditions: [
        "理想变压器，无能量损失。",
        "P1=P2。"
      ],
      mnemonic: "电压升多少倍，电流降多少倍。",
      visual: "transformer",
      quiz: [
        {
          type: "choice",
          q: "理想变压器输入功率与输出功率？",
          options: ["相等", "输入大", "输出大", "无关"],
          answer: "相等",
          why: "理想变压器无能量损失，P1=P2。"
        },
        {
          type: "choice",
          q: "电流比 I1/I2 等于？",
          options: ["n2/n1", "n1/n2", "U1/U2", "n1n2"],
          answer: "n2/n1",
          why: "由 U1I1=U2I2 和 U1/U2=n1/n2 得 I1/I2=n2/n1。"
        },
        {
          type: "choice",
          q: "升压变压器，副线圈电流？",
          options: ["减小", "增大", "不变", "为零"],
          answer: "减小",
          why: "电压升高，功率不变，电流减小。"
        }
      ],
      source: "人教版选择性必修第二册 P56-60"
    },
    {
      id: "xx2-transmission-loss",
      title: "远距离输电的损耗",
      subtitle: "P损 = I²R",
      badge: "公式",
      scene: "电线有电阻，电流通过时会发热，造成电能损失。",
      sceneEmoji: "⚡",
      explain: [
        "输电线有电阻 R，电流 I 通过时损耗功率 `P损=I²R`。",
        "线路电压损失 `ΔU=IR`。",
        "输送功率一定时，`P=UI`，电压越高，电流越小。",
        "电流越小，线路损耗越小。"
      ],
      formula: {
        latex: "P_{\\mathrm{损}} = I^2R, \\quad \\Delta U = IR",
        note: "输送功率一定时，提高电压可减小电流和损耗。"
      },
      symbols: [
        ["P损", "线路损耗功率", "W"],
        ["I", "输电电流", "A"],
        ["R", "线路电阻", "Ω"],
        ["ΔU", "线路电压损失", "V"]
      ],
      conditions: [
        "输电线有电阻。",
        "损耗功率用 I²R 计算。"
      ],
      mnemonic: "线损等于 I 方 R，电压越高电流越小。",
      visual: "transmission",
      quiz: [
        {
          type: "choice",
          q: "输电线损耗功率等于？",
          options: ["I²R", "IR", "I/R", "U²R"],
          answer: "I²R",
          why: "线路损耗功率 P损=I²R。"
        },
        {
          type: "choice",
          q: "输送功率一定时，电压越高，电流？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "P=UI，功率一定时电压越高电流越小。"
        },
        {
          type: "choice",
          q: "电流越小，线路损耗？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "P损=I²R，电流越小损耗越小。"
        }
      ],
      source: "人教版选择性必修第二册 P61-67"
    },
    {
      id: "xx2-high-voltage",
      title: "高压输电",
      subtitle: "升压送电，降压使用",
      badge: "应用",
      scene: "发电厂用高压把电送出去，到城市再降压使用。",
      sceneEmoji: "🗼",
      explain: [
        "远距离输电采用**高压输电**，减小电流和线路损耗。",
        "发电厂用升压变压器升压，用户端用降压变压器降压。",
        "电压越高，绝缘要求越高，安全性要求也越高。",
        "高压输电是提高输电效率的重要手段。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "远距离输电。",
        "升压送电、降压使用。"
      ],
      mnemonic: "远距离先升压，到用户再降压。",
      visual: "transmission",
      quiz: [
        {
          type: "choice",
          q: "远距离输电采用？",
          options: ["高压输电", "低压输电", "直流输电", "不用变压器"],
          answer: "高压输电",
          why: "高压输电可减小电流和线路损耗。"
        },
        {
          type: "choice",
          q: "发电厂送出前用？",
          options: ["升压变压器", "降压变压器", "电容器", "电阻"],
          answer: "升压变压器",
          why: "发电厂用升压变压器升高电压，减少线路损耗。"
        },
        {
          type: "choice",
          q: "用户端使用前用？",
          options: ["降压变压器", "升压变压器", "发电机", "电动机"],
          answer: "降压变压器",
          why: "用户端用降压变压器把高压降为生活用电。"
        }
      ],
      source: "人教版选择性必修第二册 P61-67"
    }
  ]
};