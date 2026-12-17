window.PHYSICS_BOOK4_CH2 = {
  id: "xx1ch2",
  number: "第二章",
  title: "机械振动",
  blurb: "简谐运动、单摆、受迫振动和共振。",
  color: "coral",
  cards: [
    {
      id: "xx1-shm",
      title: "简谐运动",
      subtitle: "最基本的机械振动",
      badge: "概念",
      scene: "弹簧下端挂一个钩码，拉下去再松开，钩码上下往复运动。",
      sceneEmoji: "🪀",
      explain: [
        "物体在平衡位置附近做往复运动，叫**机械振动**。",
        "简谐运动是最简单、最基本的机械振动。",
        "弹簧振子的位移随时间按正弦或余弦规律变化。",
        "平衡位置是回复力为零的位置，不是速度为零的位置。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "物体在平衡位置附近往复运动。",
        "简谐运动的位移随时间按正弦/余弦规律变化。"
      ],
      mnemonic: "平衡位置附近来回走，正弦余弦是简谐。",
      visual: "spring-oscillator",
      quiz: [
        {
          type: "choice",
          q: "简谐运动是最基本的？",
          options: ["机械振动", "圆周运动", "平抛运动", "电磁感应"],
          answer: "机械振动",
          why: "简谐运动是最简单、最基本的机械振动。"
        },
        {
          type: "choice",
          q: "平衡位置是？",
          options: ["回复力为零的位置", "速度为零的位置", "位移最大的位置", "加速度最大的位置"],
          answer: "回复力为零的位置",
          why: "平衡位置是回复力为零的位置，速度不一定为零。"
        },
        {
          type: "choice",
          q: "简谐运动的位移随时间变化规律是？",
          options: ["正弦或余弦", "直线", "抛物线", "折线"],
          answer: "正弦或余弦",
          why: "简谐运动的位移随时间按正弦或余弦规律变化。"
        }
      ],
      source: "人教版选择性必修第一册 P31-34"
    },
    {
      id: "xx1-shm-graph",
      title: "简谐运动的图像",
      subtitle: "x-t 图是正弦曲线",
      badge: "方法",
      scene: "把弹簧振子的位移随时间变化画出来，是一条正弦曲线。",
      sceneEmoji: "🌊",
      explain: [
        "简谐运动的 x-t 图像是一条正弦或余弦曲线。",
        "`x=A sin(ωt+φ)`。",
        "图像的纵坐标最大值是振幅 A，横坐标一个完整波形对应周期 T。",
        "图像是位移随时间的变化，不是运动轨迹。"
      ],
      formula: {
        latex: "x = A\\sin(\\omega t + \\varphi)",
        note: "A 是振幅，ω 是角频率，φ 是初相。"
      },
      symbols: [
        ["x", "位移", "m"],
        ["A", "振幅", "m"],
        ["ω", "角频率", "rad/s"],
        ["t", "时间", "s"],
        ["φ", "初相", "rad"]
      ],
      conditions: [
        "简谐运动。",
        "图像是 x-t 图，不是轨迹。"
      ],
      mnemonic: "简谐图像正弦线，最高是 A，一周期是 T。",
      visual: "shm-graph",
      quiz: [
        {
          type: "choice",
          q: "简谐运动的 x-t 图像是？",
          options: ["正弦或余弦曲线", "直线", "抛物线", "圆"],
          answer: "正弦或余弦曲线",
          why: "简谐运动的位移随时间按正弦/余弦变化。"
        },
        {
          type: "choice",
          q: "图像的纵坐标最大值表示？",
          options: ["振幅", "周期", "频率", "相位"],
          answer: "振幅",
          why: "位移的最大值就是振幅 A。"
        },
        {
          type: "choice",
          q: "图像一个完整波形对应？",
          options: ["一个周期", "半个周期", "两个周期", "四分之一周期"],
          answer: "一个周期",
          why: "一个完整波形对应一个周期 T。"
        }
      ],
      source: "人教版选择性必修第一册 P35-40"
    },
    {
      id: "xx1-amplitude",
      title: "振幅",
      subtitle: "离开平衡位置的最大距离",
      badge: "概念",
      scene: "弹簧振子上下运动，最高点和最低点到平衡位置的距离就是振幅。",
      sceneEmoji: "📏",
      explain: [
        "振幅 A 是振动物体离开平衡位置的**最大距离**。",
        "振幅是标量，只有大小，没有方向。",
        "振幅越大，振动能量越大。",
        "振幅不是路程，也不是位移。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "振幅是最大位移的大小。",
        "振幅越大，能量越大。"
      ],
      mnemonic: "振幅看最大距离，不是路程不是位移。",
      visual: "shm-graph",
      quiz: [
        {
          type: "choice",
          q: "振幅是？",
          options: ["离开平衡位置的最大距离", "一次全振动的路程", "速度最大值", "周期"],
          answer: "离开平衡位置的最大距离",
          why: "振幅是振动物体离开平衡位置的最大距离。"
        },
        {
          type: "choice",
          q: "振幅越大，振动能量？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "振幅越大，振动能量越大。"
        },
        {
          type: "choice",
          q: "振幅是矢量还是标量？",
          options: ["标量", "矢量", "有方向", "无法确定"],
          answer: "标量",
          why: "振幅只有大小，没有方向，是标量。"
        }
      ],
      source: "人教版选择性必修第一册 P35-40"
    },
    {
      id: "xx1-period-frequency",
      title: "周期与频率",
      subtitle: "T 和 f 互为倒数",
      badge: "公式",
      scene: "弹簧振子来回一次用多长时间，就是周期。",
      sceneEmoji: "⏱️",
      explain: [
        "周期 T：完成一次全振动所用的时间。",
        "频率 f：单位时间内完成全振动的次数，`f=1/T`。",
        "角频率 `ω=2π/T=2πf`。",
        "周期和频率由振动系统本身决定，叫固有周期、固有频率。"
      ],
      formula: {
        latex: "f = \\frac{1}{T}, \\quad \\omega = \\frac{2\\pi}{T} = 2\\pi f",
        note: "T 是周期，f 是频率，ω 是角频率。"
      },
      symbols: [
        ["T", "周期", "s"],
        ["f", "频率", "Hz"],
        ["ω", "角频率", "rad/s"]
      ],
      conditions: [
        "周期和频率互为倒数。",
        "固有周期由系统本身决定。"
      ],
      mnemonic: "周期频率互为倒数，角频率 2π 除 T。",
      visual: "shm-graph",
      quiz: [
        {
          type: "choice",
          q: "周期 T 与频率 f 的关系是？",
          options: ["f=1/T", "f=T", "f=T²", "f=2πT"],
          answer: "f=1/T",
          why: "频率是周期的倒数。"
        },
        {
          type: "choice",
          q: "角频率 ω 等于？",
          options: ["2π/T", "T/2π", "2πT", "1/T"],
          answer: "2π/T",
          why: "角频率 ω=2π/T=2πf。"
        },
        {
          type: "choice",
          q: "固有周期由什么决定？",
          options: ["振动系统本身", "振幅", "初相", "观察者"],
          answer: "振动系统本身",
          why: "固有周期由振动系统本身的性质决定。"
        }
      ],
      source: "人教版选择性必修第一册 P35-40"
    },
    {
      id: "xx1-phase",
      title: "相位",
      subtitle: "描述振动到了哪一步",
      badge: "概念",
      scene: "两个弹簧振子同时开始振动，一个先到最高点，一个后到，相位不同。",
      sceneEmoji: "🎚️",
      explain: [
        "`x=A sin(ωt+φ)`，`ωt+φ` 叫相位，φ 叫初相。",
        "相位描述振动物体在某一时刻所处的状态。",
        "两个振动相位差为 0 叫同相，相位差为 π 叫反相。",
        "相位不同，振动步调不同。"
      ],
      formula: {
        latex: "x = A\\sin(\\omega t + \\varphi)",
        note: "ωt+φ 是相位，φ 是初相。"
      },
      symbols: [
        ["ωt+φ", "相位", "rad"],
        ["φ", "初相", "rad"]
      ],
      conditions: [
        "同相：相位差为 0。",
        "反相：相位差为 π。"
      ],
      mnemonic: "相位看步调，同相一起走，反相对着走。",
      visual: "shm-graph",
      quiz: [
        {
          type: "choice",
          q: "相位是？",
          options: ["ωt+φ", "A", "T", "f"],
          answer: "ωt+φ",
          why: "在 x=A sin(ωt+φ) 中，ωt+φ 是相位。"
        },
        {
          type: "choice",
          q: "两个振动相位差为 0 叫？",
          options: ["同相", "反相", "正交", "无关"],
          answer: "同相",
          why: "相位差为 0 的两个振动叫同相。"
        },
        {
          type: "choice",
          q: "相位差为 π 叫？",
          options: ["反相", "同相", "共振", "阻尼"],
          answer: "反相",
          why: "相位差为 π 的两个振动叫反相。"
        }
      ],
      source: "人教版选择性必修第一册 P35-40"
    },
    {
      id: "xx1-restoring-force",
      title: "回复力",
      subtitle: "F = −kx",
      badge: "公式",
      scene: "弹簧把振子拉回平衡位置，位移越大，拉力越大。",
      sceneEmoji: "🪝",
      explain: [
        "回复力是使物体回到平衡位置的力。",
        "`F=-kx`，负号表示回复力方向与位移方向相反。",
        "k 是劲度系数，x 是相对平衡位置的位移。",
        "回复力可以是弹力、重力分力或它们的合力。"
      ],
      formula: {
        latex: "F = -kx",
        note: "负号表示回复力方向与位移方向相反。"
      },
      symbols: [
        ["F", "回复力", "N"],
        ["k", "劲度系数", "N/m"],
        ["x", "相对平衡位置的位移", "m"]
      ],
      conditions: [
        "简谐运动。",
        "x 是相对平衡位置的位移。"
      ],
      mnemonic: "回复力总是指向平衡位置，F 等于负 kx。",
      visual: "spring-oscillator",
      quiz: [
        {
          type: "choice",
          q: "简谐运动的回复力公式是？",
          options: ["F=-kx", "F=kx", "F=-kx²", "F=k/x"],
          answer: "F=-kx",
          why: "简谐运动的回复力 F=-kx。"
        },
        {
          type: "choice",
          q: "回复力的方向？",
          options: ["指向平衡位置", "背离平衡位置", "与速度同向", "竖直向下"],
          answer: "指向平衡位置",
          why: "回复力总是使物体回到平衡位置。"
        },
        {
          type: "choice",
          q: "位移越大，回复力？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "F=-kx，位移越大，回复力越大。"
        }
      ],
      source: "人教版选择性必修第一册 P41-43"
    },
    {
      id: "xx1-shm-acceleration",
      title: "简谐运动的加速度",
      subtitle: "a = −kx/m",
      badge: "公式",
      scene: "振子在最大位移处，加速度最大；经过平衡位置时，加速度为零。",
      sceneEmoji: "📈",
      explain: [
        "由牛顿第二定律和 F=-kx，得 `a=-kx/m`。",
        "加速度方向总是指向平衡位置。",
        "平衡位置：x=0，a=0，速度最大。",
        "最大位移处：|x|=A，加速度最大，速度为零。"
      ],
      formula: {
        latex: "a = -\\frac{kx}{m}",
        note: "平衡位置 a=0；最大位移处 a 最大。"
      },
      symbols: [
        ["a", "加速度", "m/s²"],
        ["k", "劲度系数", "N/m"],
        ["x", "位移", "m"],
        ["m", "质量", "kg"]
      ],
      conditions: [
        "简谐运动。",
        "加速度方向指向平衡位置。"
      ],
      mnemonic: "平衡位置加速度为零，最大位移加速度最大。",
      visual: "spring-oscillator",
      quiz: [
        {
          type: "choice",
          q: "简谐运动的加速度公式是？",
          options: ["a=-kx/m", "a=kx/m", "a=-kx", "a=k/m"],
          answer: "a=-kx/m",
          why: "由 F=-kx 和 F=ma 得 a=-kx/m。"
        },
        {
          type: "choice",
          q: "平衡位置处，加速度？",
          options: ["为零", "最大", "负最大", "无法确定"],
          answer: "为零",
          why: "平衡位置 x=0，所以 a=0。"
        },
        {
          type: "choice",
          q: "最大位移处，速度？",
          options: ["为零", "最大", "负最大", "不变"],
          answer: "为零",
          why: "最大位移处振子速度为零，加速度最大。"
        }
      ],
      source: "人教版选择性必修第一册 P41-43"
    },
    {
      id: "xx1-shm-energy",
      title: "简谐运动的能量",
      subtitle: "动能和势能相互转化",
      badge: "概念",
      scene: "弹簧振子下到最低点时势能最大，经过平衡位置时动能最大。",
      sceneEmoji: "🔁",
      explain: [
        "简谐运动中，动能和势能相互转化，总机械能守恒。",
        "平衡位置：动能最大，势能最小。",
        "最大位移处：动能为零，势能最大。",
        "振幅越大，总机械能越大。"
      ],
      formula: {
        latex: "E = \\frac{1}{2}kA^2",
        note: "简谐运动总机械能与振幅平方成正比。"
      },
      symbols: [
        ["E", "总机械能", "J"],
        ["k", "劲度系数", "N/m"],
        ["A", "振幅", "m"]
      ],
      conditions: [
        "简谐运动，忽略阻力。",
        "动能和势能相互转化，总机械能守恒。"
      ],
      mnemonic: "平衡位置动能最大，最大位移势能最大。",
      visual: "energy-oscillation",
      quiz: [
        {
          type: "choice",
          q: "简谐运动经过平衡位置时，动能？",
          options: ["最大", "为零", "最小", "不变"],
          answer: "最大",
          why: "平衡位置速度最大，动能最大。"
        },
        {
          type: "choice",
          q: "最大位移处，势能？",
          options: ["最大", "为零", "最小", "不变"],
          answer: "最大",
          why: "最大位移处形变最大，势能最大。"
        },
        {
          type: "choice",
          q: "振幅越大，总机械能？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "E=½kA²，总机械能与振幅平方成正比。"
        }
      ],
      source: "人教版选择性必修第一册 P41-43"
    },
    {
      id: "xx1-pendulum",
      title: "单摆",
      subtitle: "T = 2π√(l/g)",
      badge: "公式",
      scene: "钟摆来回摆动，摆长越长，摆得越慢。",
      sceneEmoji: "🕰️",
      explain: [
        "单摆：细线一端固定，另一端拴小球，摆角很小（一般小于 5°）。",
        "小角度时，单摆做简谐运动。",
        "`T=2π√(l/g)`，l 是摆长，g 是重力加速度。",
        "周期与摆球质量、振幅无关（小角度）。"
      ],
      formula: {
        latex: "T = 2\\pi\\sqrt{\\frac{l}{g}}",
        note: "l 是摆长；小角度时成立。"
      },
      symbols: [
        ["T", "周期", "s"],
        ["l", "摆长", "m"],
        ["g", "重力加速度", "m/s²"]
      ],
      conditions: [
        "摆角很小（一般小于 5°）。",
        "摆长等于线长加摆球半径。"
      ],
      mnemonic: "摆长越长周期越大，和摆球质量无关。",
      visual: "pendulum",
      quiz: [
        {
          type: "choice",
          q: "单摆周期公式是？",
          options: ["T=2π√(l/g)", "T=2π√(g/l)", "T=2πl/g", "T=√(l/g)"],
          answer: "T=2π√(l/g)",
          why: "小角度单摆周期 T=2π√(l/g)。"
        },
        {
          type: "choice",
          q: "摆长越长，周期？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "T 与 √l 成正比，摆长越长周期越大。"
        },
        {
          type: "choice",
          q: "单摆周期与摆球质量？",
          options: ["无关", "成正比", "成反比", "成平方比"],
          answer: "无关",
          why: "单摆周期与摆球质量无关。"
        }
      ],
      source: "人教版选择性必修第一册 P44-47"
    },
    {
      id: "xx1-pendulum-experiment",
      title: "实验：用单摆测重力加速度",
      subtitle: "g = 4π²l/T²",
      badge: "实验",
      scene: "测摆长和周期，就能算出当地重力加速度。",
      sceneEmoji: "🧪",
      explain: [
        "测摆长 l：线长加摆球半径。",
        "测周期 T：测多次全振动总时间，再除以次数。",
        "由 `T=2π√(l/g)` 得 `g=4π²l/T²`。",
        "摆角要小，摆球在同一竖直平面内摆动。"
      ],
      formula: {
        latex: "g = \\frac{4\\pi^2 l}{T^2}",
        note: "l 是摆长，T 是周期。"
      },
      symbols: [
        ["g", "重力加速度", "m/s²"],
        ["l", "摆长", "m"],
        ["T", "周期", "s"]
      ],
      conditions: [
        "摆角很小。",
        "测多次全振动取平均。"
      ],
      mnemonic: "测摆长、测周期，g 等于 4π²l 除 T²。",
      visual: "experiment-pendulum",
      quiz: [
        {
          type: "choice",
          q: "单摆测 g 的公式是？",
          options: ["g=4π²l/T²", "g=4π²T²/l", "g=2πl/T", "g=T²/(4π²l)"],
          answer: "g=4π²l/T²",
          why: "由 T=2π√(l/g) 变形得 g=4π²l/T²。"
        },
        {
          type: "choice",
          q: "测周期时，通常？",
          options: ["测多次全振动取平均", "只测一次", "测半次", "测摆球质量"],
          answer: "测多次全振动取平均",
          why: "测多次全振动总时间再除以次数，可减小误差。"
        },
        {
          type: "choice",
          q: "摆长 l 等于？",
          options: ["线长加摆球半径", "只有线长", "只有摆球半径", "线长减半径"],
          answer: "线长加摆球半径",
          why: "摆长是悬点到摆球球心的距离，等于线长加半径。"
        }
      ],
      source: "人教版选择性必修第一册 P48-49"
    },
    {
      id: "xx1-forced",
      title: "受迫振动",
      subtitle: "在外力驱动下振动",
      badge: "概念",
      scene: "秋千被人不断推，就是受迫振动。",
      sceneEmoji: "🎠",
      explain: [
        "受迫振动：物体在周期性驱动力作用下的振动。",
        "稳定后，受迫振动的频率等于**驱动力频率**。",
        "与物体固有频率无关。",
        "驱动力频率越接近固有频率，振幅越大。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "有周期性驱动力。",
        "稳定后频率等于驱动力频率。"
      ],
      mnemonic: "受迫振动看驱动，稳定后频率跟驱动力走。",
      visual: "resonance",
      quiz: [
        {
          type: "choice",
          q: "受迫振动稳定后的频率等于？",
          options: ["驱动力频率", "固有频率", "两者之和", "零"],
          answer: "驱动力频率",
          why: "受迫振动稳定后的频率等于驱动力频率。"
        },
        {
          type: "choice",
          q: "受迫振动需要？",
          options: ["周期性驱动力", "只有重力", "只有弹力", "没有力"],
          answer: "周期性驱动力",
          why: "受迫振动是物体在周期性驱动力作用下的振动。"
        },
        {
          type: "choice",
          q: "驱动力频率越接近固有频率，振幅？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "驱动力频率接近固有频率时，振幅增大，接近共振。"
        }
      ],
      source: "人教版选择性必修第一册 P50-57"
    },
    {
      id: "xx1-resonance",
      title: "共振",
      subtitle: "驱动力频率等于固有频率",
      badge: "概念",
      scene: "士兵齐步过桥可能引起桥梁共振，所以过桥要便步走。",
      sceneEmoji: "🌉",
      explain: [
        "当驱动力频率等于物体的固有频率时，受迫振动的振幅最大，这叫**共振**。",
        "共振条件：`f驱=f固`。",
        "共振曲线在固有频率处出现峰值。",
        "共振可以利用（共振筛），也要防止（桥梁、机械）。"
      ],
      formula: {
        latex: "f_{\\mathrm{驱}} = f_{\\mathrm{固}}",
        note: "驱动力频率等于固有频率时发生共振。"
      },
      symbols: [
        ["f驱", "驱动力频率", "Hz"],
        ["f固", "固有频率", "Hz"]
      ],
      conditions: [
        "受迫振动。",
        "驱动力频率等于固有频率。"
      ],
      mnemonic: "驱动等于固有，振幅最大叫共振。",
      visual: "resonance",
      quiz: [
        {
          type: "choice",
          q: "共振的条件是？",
          options: ["驱动力频率等于固有频率", "驱动力频率大于固有频率", "驱动力频率小于固有频率", "没有驱动力"],
          answer: "驱动力频率等于固有频率",
          why: "驱动力频率等于固有频率时，振幅最大，发生共振。"
        },
        {
          type: "choice",
          q: "共振时，振幅？",
          options: ["最大", "最小", "为零", "不变"],
          answer: "最大",
          why: "共振时受迫振动振幅达到最大。"
        },
        {
          type: "choice",
          q: "士兵过桥便步走，是为了防止？",
          options: ["共振", "阻尼", "受迫振动", "重力"],
          answer: "共振",
          why: "齐步走的频率可能接近桥梁固有频率，引起共振，所以要便步走。"
        }
      ],
      source: "人教版选择性必修第一册 P50-57"
    },
    {
      id: "xx1-damping",
      title: "阻尼振动",
      subtitle: "振幅越来越小",
      badge: "概念",
      scene: "秋千不推它，会越摆越低，最后停下。",
      sceneEmoji: "🍂",
      explain: [
        "阻尼振动：振动过程中克服阻力做功，振幅逐渐减小。",
        "阻尼越小，振幅衰减越慢。",
        "阻尼振动不是简谐运动，因为振幅在变。",
        "实际振动大多有阻尼。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "存在阻力。",
        "振幅逐渐减小。"
      ],
      mnemonic: "有阻力，振幅越来越小，就是阻尼振动。",
      visual: "shm-graph",
      quiz: [
        {
          type: "choice",
          q: "阻尼振动的振幅？",
          options: ["逐渐减小", "保持不变", "逐渐增大", "为零"],
          answer: "逐渐减小",
          why: "阻尼振动克服阻力做功，振幅逐渐减小。"
        },
        {
          type: "choice",
          q: "阻尼越小，振幅衰减？",
          options: ["越慢", "越快", "不变", "为零"],
          answer: "越慢",
          why: "阻力越小，能量损耗越慢，振幅衰减越慢。"
        },
        {
          type: "choice",
          q: "阻尼振动是简谐运动吗？",
          options: ["不是", "是", "有时是", "无法判断"],
          answer: "不是",
          why: "简谐运动振幅不变，阻尼振动振幅逐渐减小。"
        }
      ],
      source: "人教版选择性必修第一册 P50-57"
    }
  ]
};