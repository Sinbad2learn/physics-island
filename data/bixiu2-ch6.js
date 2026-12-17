window.PHYSICS_BOOK2_CH6 = {
  id: "b2ch6",
  number: "第六章",
  title: "圆周运动",
  blurb: "线速度、角速度、向心力，还有生活里的转弯和过山车。",
  color: "sky",
  cards: [
    {
      id: "b2-circular-velocity",
      title: "线速度",
      subtitle: "单位时间走过的弧长",
      badge: "公式",
      scene: "摩天轮边缘的一点，转一圈走过的弧长是 2πr。",
      sceneEmoji: "🎡",
      explain: [
        "线速度大小 `v = Δs/Δt`，Δs 是物体走过的**弧长**。",
        "线速度方向沿圆周的**切线方向**，时刻在变。",
        "匀速圆周运动只是“匀速率”，速度方向不断改变，所以它是**变速运动**。",
        "转一圈弧长是 2πr，时间是周期 T，所以 `v = 2πr/T`。"
      ],
      formula: {
        latex: "v = \\frac{\\Delta s}{\\Delta t} = \\frac{2\\pi r}{T}",
        note: "v 是线速度大小；方向沿圆周切线。"
      },
      symbols: [
        ["v", "线速度", "m/s"],
        ["Δs", "弧长", "m"],
        ["r", "半径", "m"],
        ["T", "周期", "s"]
      ],
      conditions: [
        "圆周运动；v 指线速度大小。",
        "匀速圆周运动速度方向不断变，是变速运动。"
      ],
      mnemonic: "弧长除以时间，方向沿切线。",
      visual: "circle-motion",
      quiz: [
        {
          type: "choice",
          q: "线速度的方向沿？",
          options: ["圆周切线", "半径方向", "指向圆心", "竖直向下"],
          answer: "圆周切线",
          why: "圆周运动某点的线速度方向沿圆周在该点的切线方向。"
        },
        {
          type: "choice",
          q: "匀速圆周运动是？",
          options: ["匀速运动", "变速运动", "匀加速直线运动", "静止"],
          answer: "变速运动",
          why: "速度方向不断改变，速度是矢量，所以是变速运动。"
        },
        {
          type: "choice",
          q: "转一圈的弧长是？",
          options: ["πr", "2πr", "πr²", "2r"],
          answer: "2πr",
          why: "圆周长是 2πr，转一圈走过的弧长就是 2πr。"
        }
      ],
      source: "人教版必修第二册 P23-26"
    },
    {
      id: "b2-angular-velocity",
      title: "角速度",
      subtitle: "单位时间转过的角度",
      badge: "公式",
      scene: "风扇叶片每秒转过多少角度，用角速度描述。",
      sceneEmoji: "🌀",
      explain: [
        "角速度 `ω = Δθ/Δt`，单位是 rad/s。",
        "转一圈转过的角度是 2π rad，时间是 T，所以 `ω = 2π/T`。",
        "角速度描述转动的快慢。",
        "同一转轴上，各点的角速度相同。"
      ],
      formula: {
        latex: "\\omega = \\frac{\\Delta\\theta}{\\Delta t} = \\frac{2\\pi}{T}",
        note: "角度用弧度制；转一圈是 2π rad。"
      },
      symbols: [
        ["ω", "角速度", "rad/s"],
        ["Δθ", "转过的角度", "rad"],
        ["T", "周期", "s"]
      ],
      conditions: [
        "角度必须用弧度制。",
        "同轴转动各点角速度相同。"
      ],
      mnemonic: "角度除以时间，转一圈 2π。",
      visual: "circle-motion",
      quiz: [
        {
          type: "choice",
          q: "角速度的单位是？",
          options: ["m/s", "rad/s", "m/s²", "N"],
          answer: "rad/s",
          why: "角速度是角度除以时间，单位是弧度每秒。"
        },
        {
          type: "choice",
          q: "转一圈转过的角度是？",
          options: ["π rad", "2π rad", "360 rad", "1 rad"],
          answer: "2π rad",
          why: "一圈是 360°，对应 2π 弧度。"
        },
        {
          type: "choice",
          q: "同一转轴上，各点的角速度？",
          options: ["相同", "半径大的大", "半径小的大", "无法确定"],
          answer: "相同",
          why: "同轴转动时，各点转过的角度相同，角速度相同。"
        }
      ],
      source: "人教版必修第二册 P23-26"
    },
    {
      id: "b2-period-speed",
      title: "周期与转速",
      subtitle: "转一圈多久，每秒转几圈",
      badge: "公式",
      scene: "洗衣机脱水桶铭牌上写着每分钟 1200 转。",
      sceneEmoji: "🧺",
      explain: [
        "**周期 T**：转一圈所用的时间。",
        "**转速 n**：单位时间转过的圈数，常用 r/s 或 r/min。",
        "**频率 f**：单位时间转过的圈数，f = 1/T。",
        "转速用 r/s 时，`T = 1/n`；转速越大，周期越小。"
      ],
      formula: {
        latex: "T = \\frac{1}{n}",
        note: "n 的单位用 r/s；如果给的是 r/min，先除以 60。"
      },
      symbols: [
        ["T", "周期", "s"],
        ["n", "转速", "r/s"],
        ["f", "频率", "Hz"]
      ],
      conditions: [
        "转速单位要统一成 r/s 再取倒数。",
        "周期越小，转动越快。"
      ],
      mnemonic: "转一圈是周期，每秒几圈是转速；互为倒数。",
      visual: "circle-motion",
      quiz: [
        {
          type: "choice",
          q: "周期 T 表示？",
          options: ["转一圈的时间", "每秒转几圈", "转过的角度", "线速度"],
          answer: "转一圈的时间",
          why: "周期就是完成一次完整圆周运动所用的时间。"
        },
        {
          type: "choice",
          q: "转速 n 用 r/s 时，T 等于？",
          options: ["n", "1/n", "2πn", "n²"],
          answer: "1/n",
          why: "每秒转 n 圈，转一圈的时间就是 1/n 秒。"
        },
        {
          type: "choice",
          q: "转速越大，周期？",
          options: ["越大", "越小", "不变", "先大后小"],
          answer: "越小",
          why: "转得越快，转一圈用的时间越短，周期越小。"
        }
      ],
      source: "人教版必修第二册 P23-26"
    },
    {
      id: "b2-v-omega",
      title: "线速度与角速度的关系",
      subtitle: "v = ωr，半径越大线速度越大",
      badge: "公式",
      scene: "同轴转动的风扇，叶片尖端比靠近中心处转得快。",
      sceneEmoji: "🪭",
      explain: [
        "同一转轴上，各点角速度 ω 相同。",
        "线速度 `v = ωr`，半径越大，线速度越大。",
        "转一圈 `v = 2πr/T`，`ω = 2π/T`，所以 `v = ωr`。",
        "皮带、齿轮传动时，边缘线速度相同，但角速度不同。"
      ],
      formula: {
        latex: "v = \\omega r",
        note: "同轴转动 ω 相同；皮带传动边缘 v 相同。"
      },
      symbols: [
        ["v", "线速度", "m/s"],
        ["ω", "角速度", "rad/s"],
        ["r", "半径", "m"]
      ],
      conditions: [
        "同轴转动：ω 相同，v 与 r 成正比。",
        "皮带/齿轮传动：边缘 v 相同，ω 与 r 成反比。"
      ],
      mnemonic: "同轴角速度一样，半径越大线速度越大。",
      visual: "gear",
      quiz: [
        {
          type: "choice",
          q: "同轴转动时，各点的角速度？",
          options: ["相同", "半径大的大", "半径小的大", "无法确定"],
          answer: "相同",
          why: "同轴转动各点一起转，角速度相同。"
        },
        {
          type: "choice",
          q: "v = ωr 说明，ω 相同时半径越大？",
          options: ["线速度越大", "线速度越小", "线速度不变", "角速度变大"],
          answer: "线速度越大",
          why: "v 与 r 成正比，角速度相同时半径越大线速度越大。"
        },
        {
          type: "choice",
          q: "皮带传动时，两个轮子边缘的？",
          options: ["线速度相同", "角速度相同", "周期相同", "向心力相同"],
          answer: "线速度相同",
          why: "皮带不打滑时，边缘各点线速度大小相同。"
        }
      ],
      source: "人教版必修第二册 P23-26"
    },
    {
      id: "b2-centripetal-accel",
      title: "向心加速度",
      subtitle: "指向圆心，只改方向",
      badge: "公式",
      scene: "小球在绳子上转圈，绳子一直把它拉向圆心。",
      sceneEmoji: "🪀",
      explain: [
        "匀速圆周运动的加速度指向圆心，叫**向心加速度**。",
        "向心加速度只改变速度方向，不改变速度大小。",
        "`a = v²/r = ω²r = 4π²r/T²`。",
        "向心加速度方向时刻在变，所以匀速圆周运动是变加速运动。"
      ],
      formula: {
        latex: "a = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}",
        note: "向心加速度方向始终指向圆心。"
      },
      symbols: [
        ["a", "向心加速度", "m/s²"],
        ["v", "线速度", "m/s"],
        ["ω", "角速度", "rad/s"],
        ["r", "半径", "m"],
        ["T", "周期", "s"]
      ],
      conditions: [
        "匀速圆周运动；a 指向圆心。",
        "只改变速度方向，不改变速度大小。"
      ],
      mnemonic: "向心加速度，指向圆心；只改方向，不改快慢。",
      visual: "centripetal",
      quiz: [
        {
          type: "choice",
          q: "向心加速度的方向？",
          options: ["沿切线", "指向圆心", "背离圆心", "竖直向下"],
          answer: "指向圆心",
          why: "向心加速度始终指向圆心，所以叫“向心”。"
        },
        {
          type: "choice",
          q: "向心加速度改变速度的？",
          options: ["大小", "方向", "大小和方向", "都不改变"],
          answer: "方向",
          why: "向心加速度只改变速度方向，不改变速度大小。"
        },
        {
          type: "choice",
          q: "向心加速度公式 a =？",
          options: ["v²/r", "vr", "v/r", "r/v"],
          answer: "v²/r",
          why: "向心加速度 a = v²/r，也可以写成 ω²r。"
        }
      ],
      source: "人教版必修第二册 P31-34"
    },
    {
      id: "b2-centripetal-force",
      title: "向心力",
      subtitle: "指向圆心的合力",
      badge: "公式",
      scene: "绳拴小球转圈，绳的拉力提供向心力。",
      sceneEmoji: "🪢",
      explain: [
        "向心力：使物体做圆周运动的合力，方向指向圆心。",
        "`F = mv²/r = mω²r = m4π²r/T²`。",
        "向心力是**效果力**，不是新的性质力；可以由重力、弹力、摩擦力等提供。",
        "向心力只改变速度方向，不改变速度大小。"
      ],
      formula: {
        latex: "F = m\\frac{v^2}{r} = m\\omega^2 r",
        note: "F 是沿半径指向圆心的合力。"
      },
      symbols: [
        ["F", "向心力", "N"],
        ["m", "质量", "kg"],
        ["v", "线速度", "m/s"],
        ["ω", "角速度", "rad/s"],
        ["r", "半径", "m"]
      ],
      conditions: [
        "向心力是合力，不是单独存在的力。",
        "方向指向圆心，只改变速度方向。"
      ],
      mnemonic: "向心力指向圆心，不是新的力。",
      visual: "centripetal",
      quiz: [
        {
          type: "choice",
          q: "向心力的方向？",
          options: ["沿切线", "指向圆心", "背离圆心", "竖直向上"],
          answer: "指向圆心",
          why: "向心力是使物体做圆周运动的合力，方向指向圆心。"
        },
        {
          type: "choice",
          q: "向心力是？",
          options: ["一种新的性质力", "效果力", "重力", "支持力"],
          answer: "效果力",
          why: "向心力是效果力，可以由重力、弹力、摩擦力等合力提供。"
        },
        {
          type: "choice",
          q: "向心力公式 F =？",
          options: ["mv²/r", "mvr", "mv/r", "mr/v"],
          answer: "mv²/r",
          why: "向心力 F = mv²/r，也可以写成 mω²r。"
        }
      ],
      source: "人教版必修第二册 P27-30"
    },
    {
      id: "b2-centripetal-source",
      title: "向心力的来源",
      subtitle: "谁提供，谁就是向心力",
      badge: "方法",
      scene: "转弯的汽车靠静摩擦，转动的绳子靠拉力，卫星靠万有引力。",
      sceneEmoji: "🚗",
      explain: [
        "向心力不是独立存在的力，是某个力或几个力的合力。",
        "水平转盘：静摩擦力提供向心力。",
        "绳拴小球：绳的拉力提供向心力。",
        "卫星绕地球：万有引力提供向心力。",
        "受力分析时，不要额外画一个“向心力”。"
      ],
      formula: {
        latex: "F = m\\frac{v^2}{r}",
        note: "先受力分析，再找指向圆心的合力。"
      },
      symbols: [
        ["F", "指向圆心的合力", "N"],
        ["m", "质量", "kg"],
        ["v", "线速度", "m/s"],
        ["r", "半径", "m"]
      ],
      conditions: [
        "先受力分析，再找指向圆心的合力。",
        "不要额外添加一个“向心力”。"
      ],
      mnemonic: "向心力是效果，别多画一个力。",
      visual: "centripetal-source",
      quiz: [
        {
          type: "choice",
          q: "水平转盘上的物体，向心力由什么提供？",
          options: ["重力", "支持力", "静摩擦力", "拉力"],
          answer: "静摩擦力",
          why: "水平转盘上，静摩擦力指向圆心，提供向心力。"
        },
        {
          type: "choice",
          q: "卫星绕地球做圆周运动，向心力由什么提供？",
          options: ["重力", "万有引力", "支持力", "摩擦力"],
          answer: "万有引力",
          why: "地球对卫星的万有引力指向地心，提供向心力。"
        },
        {
          type: "choice",
          q: "受力分析时，应该怎样处理向心力？",
          options: ["额外画一个向心力", "找指向圆心的合力", "忽略所有力", "只画重力"],
          answer: "找指向圆心的合力",
          why: "向心力是效果力，不是额外存在的力，应该找现有力的合力。"
        }
      ],
      source: "人教版必修第二册 P27-30"
    },
    {
      id: "b2-coaxial-belt",
      title: "同轴转动与皮带传动",
      subtitle: "谁相同，看连接方式",
      badge: "方法",
      scene: "自行车前后齿轮用链条连接；风扇叶片同轴转动。",
      sceneEmoji: "🚲",
      explain: [
        "**同轴转动**：各点角速度 ω 相同，线速度 `v = ωr` 不同。",
        "**皮带/链条传动**：边缘线速度 v 相同，角速度 `ω = v/r` 不同。",
        "**齿轮传动**：边缘线速度相同。",
        "解题先判断“同轴还是皮带”，再决定谁相同。"
      ],
      formula: {
        latex: "v = \\omega r",
        note: "同轴 ω 相同；皮带/齿轮边缘 v 相同。"
      },
      symbols: [
        ["v", "线速度", "m/s"],
        ["ω", "角速度", "rad/s"],
        ["r", "半径", "m"]
      ],
      conditions: [
        "同轴转动：ω 相同。",
        "皮带/链条不打滑：边缘 v 相同。"
      ],
      mnemonic: "同轴 ω 相同，皮带 v 相同。",
      visual: "gear",
      quiz: [
        {
          type: "choice",
          q: "同轴转动的两个轮子，什么相同？",
          options: ["线速度", "角速度", "向心力", "周期不同"],
          answer: "角速度",
          why: "同轴转动各点一起转，角速度相同。"
        },
        {
          type: "choice",
          q: "皮带传动时，两个轮子边缘的什么相同？",
          options: ["线速度", "角速度", "半径", "向心力"],
          answer: "线速度",
          why: "皮带不打滑时，边缘线速度大小相同。"
        },
        {
          type: "choice",
          q: "同轴转动时，半径大的轮子边缘线速度？",
          options: ["更大", "更小", "相同", "无法判断"],
          answer: "更大",
          why: "v = ωr，ω 相同，半径越大线速度越大。"
        }
      ],
      source: "人教版必修第二册 P23-26"
    },
    {
      id: "b2-turn",
      title: "水平面内的转弯",
      subtitle: "静摩擦提供向心力",
      badge: "公式",
      scene: "汽车在平路上转弯，速度太快会向外滑。",
      sceneEmoji: "🚙",
      explain: [
        "汽车转弯时，静摩擦力提供向心力：`f = mv²/r`。",
        "速度越大、半径越小，需要的向心力越大。",
        "最大静摩擦力有限，所以有最大安全速度 `v_max = sqrt(μgr)`。",
        "转弯要减速，或增大转弯半径。"
      ],
      formula: {
        latex: "f = m\\frac{v^2}{r}, \\quad v_{\\max} = \\sqrt{\\mu g r}",
        note: "水平路面，静摩擦力提供向心力；μ 近似取最大静摩擦因数。"
      },
      symbols: [
        ["f", "静摩擦力", "N"],
        ["m", "质量", "kg"],
        ["v", "速度", "m/s"],
        ["r", "转弯半径", "m"],
        ["μ", "摩擦因数", "无单位"]
      ],
      conditions: [
        "水平路面，静摩擦力提供向心力。",
        "最大速度受最大静摩擦力限制。"
      ],
      mnemonic: "转弯靠摩擦，速度大、半径小，容易滑。",
      visual: "turn",
      quiz: [
        {
          type: "choice",
          q: "水平路面转弯时，向心力由什么提供？",
          options: ["重力", "支持力", "静摩擦力", "牵引力"],
          answer: "静摩擦力",
          why: "水平路面上，静摩擦力指向圆心，提供转弯所需的向心力。"
        },
        {
          type: "choice",
          q: "转弯半径越小，需要的向心力？",
          options: ["越大", "越小", "不变", "无法判断"],
          answer: "越大",
          why: "f = mv²/r，速度相同时半径越小，需要的向心力越大。"
        },
        {
          type: "choice",
          q: "最大安全速度 v_max 等于？",
          options: ["√(μgr)", "μgr", "√(gr/μ)", "μgr²"],
          answer: "√(μgr)",
          why: "最大静摩擦力 μmg 提供向心力，μmg = mv²/r，得 v = √(μgr)。"
        }
      ],
      source: "人教版必修第二册 P35-42"
    },
    {
      id: "b2-conical-pendulum",
      title: "圆锥摆",
      subtitle: "绳子拉着小球转圈",
      badge: "拓展",
      scene: "绳一端固定，小球在水平面内转圈，绳扫出一个圆锥面。",
      sceneEmoji: "🎪",
      explain: [
        "小球受重力 mg 和绳拉力 T，合力指向圆心。",
        "竖直方向平衡：`T cosθ = mg`。",
        "水平方向提供向心力：`T sinθ = mv²/r`。",
        "两式相除，得 `tanθ = v²/(rg) = ω²r/g`。"
      ],
      formula: {
        latex: "\\tan\\theta = \\frac{v^2}{rg} = \\frac{\\omega^2 r}{g}",
        note: "θ 是绳与竖直方向的夹角，r 是圆周半径。"
      },
      symbols: [
        ["θ", "绳与竖直方向夹角", "°"],
        ["r", "圆周半径", "m"],
        ["v", "线速度", "m/s"],
        ["ω", "角速度", "rad/s"]
      ],
      conditions: [
        "圆锥摆；竖直方向平衡。",
        "r 是圆周半径，不是绳长。"
      ],
      mnemonic: "竖直平衡，水平向心；tanθ = v²/rg。",
      visual: "conical",
      quiz: [
        {
          type: "choice",
          q: "圆锥摆竖直方向平衡，满足？",
          options: ["T cosθ = mg", "T sinθ = mg", "T = mg", "T cosθ = mv²/r"],
          answer: "T cosθ = mg",
          why: "绳拉力的竖直分量与重力平衡，所以 T cosθ = mg。"
        },
        {
          type: "choice",
          q: "圆锥摆的向心力由什么提供？",
          options: ["绳拉力的水平分量", "重力", "绳拉力的竖直分量", "支持力"],
          answer: "绳拉力的水平分量",
          why: "绳拉力的水平分量指向圆心，提供向心力。"
        },
        {
          type: "choice",
          q: "tanθ 等于？",
          options: ["v²/(rg)", "rg/v²", "v/(rg)", "r/(vg)"],
          answer: "v²/(rg)",
          why: "由 T sinθ = mv²/r 和 T cosθ = mg 相除得到 tanθ = v²/(rg)。"
        }
      ],
      source: "人教版必修第二册 P35-42"
    },
    {
      id: "b2-vertical-circle",
      title: "竖直面内的圆周运动",
      subtitle: "最高点、最低点分开算",
      badge: "公式",
      scene: "过山车在竖直圆轨道里转一圈，最高点最危险。",
      sceneEmoji: "🎢",
      explain: [
        "最高点：重力 mg 和支持力/拉力 N 都向下，`mg + N = mv²/r`。",
        "最低点：支持力向上、重力向下，`N - mg = mv²/r`。",
        "绳模型/内轨道最高点临界：N=0，`v_min = sqrt(gr)`。",
        "低于这个速度，物体会脱离圆轨道。"
      ],
      formula: {
        latex: "\\begin{aligned} mg + N &= m\\frac{v^2}{r} \\\\ N - mg &= m\\frac{v^2}{r} \\\\ v_{\\min} &= \\sqrt{gr} \\end{aligned}",
        note: "第一行最高点，第二行最低点，第三行最高点临界速度。"
      },
      symbols: [
        ["N", "支持力/拉力", "N"],
        ["m", "质量", "kg"],
        ["v", "线速度", "m/s"],
        ["r", "半径", "m"]
      ],
      conditions: [
        "竖直面内的圆周运动。",
        "最高点临界条件是 N=0；绳模型和内轨道适用。"
      ],
      mnemonic: "最高点重力也帮忙，最低点支持力扛；临界速度根号 gr。",
      visual: "vertical-circle",
      quiz: [
        {
          type: "choice",
          q: "竖直面圆周最高点，向心力由什么提供？",
          options: ["重力加支持力/拉力", "只有支持力", "只有重力", "摩擦力"],
          answer: "重力加支持力/拉力",
          why: "最高点重力和支持力/拉力都向下，共同提供向心力。"
        },
        {
          type: "choice",
          q: "绳模型最高点临界速度 v_min 等于？",
          options: ["√(gr)", "√(2gr)", "gr", "2gr"],
          answer: "√(gr)",
          why: "最高点 N=0 时，mg = mv²/r，得 v = √(gr)。"
        },
        {
          type: "choice",
          q: "竖直面圆周最低点，支持力和重力关系？",
          options: ["N - mg = mv²/r", "mg - N = mv²/r", "N = mg", "N = 0"],
          answer: "N - mg = mv²/r",
          why: "最低点支持力向上、重力向下，合力提供向心力，N - mg = mv²/r。"
        }
      ],
      source: "人教版必修第二册 P35-42"
    },
    {
      id: "b2-centrifugal",
      title: "离心运动",
      subtitle: "提供的力不够，物体向外跑",
      badge: "概念",
      scene: "转盘上的水滴被甩出去；洗衣机脱水桶把水甩走。",
      sceneEmoji: "💧",
      explain: [
        "当提供的合力突然消失或不足以提供所需向心力时，物体做**离心运动**。",
        "合力消失：物体沿切线飞出；合力不足：轨迹半径变大。",
        "离心运动不是受到“离心力”；是向心力不足的结果。",
        "应用：脱水桶、离心机；防止：汽车转弯限速、砂轮加防护罩。"
      ],
      formula: {
        latex: "F < m\\frac{v^2}{r}",
        note: "提供的合力小于所需向心力时，物体做离心运动。"
      },
      symbols: [
        ["F", "实际提供的合力", "N"],
        ["m", "质量", "kg"],
        ["v", "线速度", "m/s"],
        ["r", "半径", "m"]
      ],
      conditions: [
        "向心力不足或突然消失。",
        "离心运动不是受到“离心力”。"
      ],
      mnemonic: "向心力不够，物体往外跑；不是有离心力。",
      visual: "centrifugal",
      quiz: [
        {
          type: "choice",
          q: "物体做离心运动的原因？",
          options: ["受到离心力", "向心力不足或消失", "重力消失", "速度太小"],
          answer: "向心力不足或消失",
          why: "向心力不足或突然消失，物体才做离心运动；并不存在“离心力”。"
        },
        {
          type: "choice",
          q: "向心力突然消失时，物体沿什么方向运动？",
          options: ["切线方向", "半径方向", "指向圆心", "竖直向下"],
          answer: "切线方向",
          why: "合力消失后，物体保持原来的速度方向，沿切线飞出。"
        },
        {
          type: "choice",
          q: "洗衣机脱水桶利用了什么？",
          options: ["离心运动", "向心运动", "自由落体", "平抛运动"],
          answer: "离心运动",
          why: "水与衣服的附着力不足，水做离心运动被甩出。"
        }
      ],
      source: "人教版必修第二册 P35-42"
    },
    {
      id: "b2-circular-life",
      title: "生活中的圆周运动",
      subtitle: "拱桥、凹桥、脱水桶",
      badge: "应用",
      scene: "汽车过拱桥时感觉轻，过凹桥时感觉重；脱水桶把水甩出去。",
      sceneEmoji: "🌉",
      explain: [
        "拱桥最高点：重力向下、支持力向上，`mg - N = mv²/r`，所以 N<mg，失重。",
        "凹桥最低点：`N - mg = mv²/r`，N>mg，超重。",
        "脱水桶：水与衣服的附着力不足，水做离心运动被甩出。",
        "火车转弯：外轨略高于内轨，支持力和重力的合力提供向心力。"
      ],
      formula: {
        latex: "\\begin{aligned} mg - N &= m\\frac{v^2}{r} \\\\ N - mg &= m\\frac{v^2}{r} \\end{aligned}",
        note: "第一行拱桥最高点（失重），第二行凹桥最低点（超重）。"
      },
      symbols: [
        ["N", "支持力", "N"],
        ["m", "质量", "kg"],
        ["v", "速度", "m/s"],
        ["r", "桥面半径", "m"]
      ],
      conditions: [
        "拱桥最高点、凹桥最低点。",
        "火车转弯靠外轨高于内轨，重力与支持力的合力提供向心力。"
      ],
      mnemonic: "拱桥失重，凹桥超重；脱水靠离心。",
      visual: "circular-life",
      quiz: [
        {
          type: "choice",
          q: "汽车过拱桥最高点时，支持力 N 和重力 mg 的关系？",
          options: ["N < mg", "N > mg", "N = mg", "N = 0"],
          answer: "N < mg",
          why: "拱桥最高点 mg - N = mv²/r，所以 N = mg - mv²/r < mg，失重。"
        },
        {
          type: "choice",
          q: "汽车过凹桥最低点时，处于？",
          options: ["失重", "超重", "完全失重", "平衡"],
          answer: "超重",
          why: "凹桥最低点 N - mg = mv²/r，N > mg，是超重。"
        },
        {
          type: "choice",
          q: "火车转弯时，外轨略高于内轨，是为了？",
          options: ["让重力与支持力的合力提供向心力", "增大摩擦", "减小速度", "让火车停下"],
          answer: "让重力与支持力的合力提供向心力",
          why: "外轨高于内轨，支持力倾斜，重力与支持力的合力指向圆心，提供向心力。"
        }
      ],
      source: "人教版必修第二册 P35-42"
    }
  ]
};