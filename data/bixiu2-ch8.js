window.PHYSICS_BOOK2_CH8 = {
  id: "b2ch8",
  number: "第八章",
  title: "机械能守恒定律",
  blurb: "功、功率、势能、动能，再到机械能守恒。",
  color: "mint",
  cards: [
    {
      id: "b2-work",
      title: "功",
      subtitle: "力乘位移，再乘夹角余弦",
      badge: "公式",
      scene: "推箱子时，力斜向上，箱子沿水平方向移动。",
      sceneEmoji: "📦",
      explain: [
        "功 `W = Fl cosα`，α 是力与位移的夹角。",
        "单位是焦耳（J），1 J = 1 N·m。",
        "功是标量，但有正负；正负表示动力做功还是阻力做功。",
        "力和位移垂直时，这个力不做功。"
      ],
      formula: {
        latex: "W = Fl\\cos\\alpha",
        note: "α 是力与位移的夹角；l 是位移大小。"
      },
      symbols: [
        ["W", "功", "J"],
        ["F", "力", "N"],
        ["l", "位移", "m"],
        ["α", "力与位移夹角", "°"]
      ],
      conditions: [
        "适用于恒力做功。",
        "l 是物体位移，α 是力与位移的夹角。"
      ],
      mnemonic: "力乘位移，再乘夹角余弦。",
      visual: "work",
      quiz: [
        {
          type: "choice",
          q: "功的公式 W =？",
          options: ["Flcosα", "Flsinα", "Fl", "F/l"],
          answer: "Flcosα",
          why: "功等于力、位移、力与位移夹角余弦的乘积。"
        },
        {
          type: "choice",
          q: "功的单位是？",
          options: ["牛顿", "焦耳", "瓦特", "米"],
          answer: "焦耳",
          why: "功的单位是焦耳，1 J = 1 N·m。"
        },
        {
          type: "choice",
          q: "力和位移垂直时，这个力做功？",
          options: ["最大", "为零", "为负", "无法确定"],
          answer: "为零",
          why: "α=90°，cos90°=0，所以 W=0。"
        }
      ],
      source: "人教版必修第二册 P74-78"
    },
    {
      id: "b2-work-sign",
      title: "正功和负功",
      subtitle: "动力做正功，阻力做负功",
      badge: "概念",
      scene: "推箱子前进，推力做正功；摩擦力阻碍运动，做负功。",
      sceneEmoji: "➕",
      explain: [
        "α < 90°：cosα > 0，力做**正功**，这个力是动力。",
        "α = 90°：cosα = 0，力不做功。",
        "α > 90°：cosα < 0，力做**负功**，这个力是阻力。",
        "正负不表示方向，只表示这个力对物体运动是促进还是阻碍。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "看力与位移的夹角 α。",
        "正功、负功不表示功的方向。"
      ],
      mnemonic: "锐角正功，直角不做，钝角负功。",
      visual: "work",
      quiz: [
        {
          type: "choice",
          q: "力与位移夹角小于 90° 时，力做？",
          options: ["正功", "负功", "不做功", "无法判断"],
          answer: "正功",
          why: "α<90°，cosα>0，W=Flcosα>0，做正功。"
        },
        {
          type: "choice",
          q: "摩擦力阻碍物体运动时，做？",
          options: ["正功", "负功", "不做功", "无法判断"],
          answer: "负功",
          why: "摩擦力方向与位移方向相反，夹角大于 90°，做负功。"
        },
        {
          type: "choice",
          q: "功的正负表示？",
          options: ["方向", "动力做功还是阻力做功", "大小", "时间"],
          answer: "动力做功还是阻力做功",
          why: "功是标量，正负表示这个力是动力还是阻力对物体做功。"
        }
      ],
      source: "人教版必修第二册 P74-78"
    },
    {
      id: "b2-total-work",
      title: "总功",
      subtitle: "各力做功的代数和",
      badge: "方法",
      scene: "箱子同时受推力、摩擦力和重力，总功怎么算？",
      sceneEmoji: "🧮",
      explain: [
        "总功等于各力做功的**代数和**：`W = W1 + W2 + …`。",
        "也可以先求合力，再用 `W = F合 l cosα`。",
        "注意正负号：正功加，负功减。",
        "总功决定动能变化。"
      ],
      formula: {
        latex: "W = W_1 + W_2 + \\cdots",
        note: "各力做功要带正负号相加。"
      },
      symbols: [
        ["W", "总功", "J"],
        ["W₁", "力 1 做的功", "J"],
        ["W₂", "力 2 做的功", "J"]
      ],
      conditions: [
        "各力做功必须相对同一段位移。",
        "正功取正，负功取负。"
      ],
      mnemonic: "总功就是代数和，正功加、负功减。",
      visual: "work",
      quiz: [
        {
          type: "choice",
          q: "总功等于？",
          options: ["各力做功的代数和", "各力大小的和", "最大力做的功", "重力做的功"],
          answer: "各力做功的代数和",
          why: "总功是各力做功的代数和，正功加、负功减。"
        },
        {
          type: "choice",
          q: "推力做功 50 J，摩擦力做功 -20 J，总功？",
          options: ["30 J", "70 J", "-30 J", "20 J"],
          answer: "30 J",
          why: "总功 = 50 + (-20) = 30 J。"
        },
        {
          type: "choice",
          q: "总功也可以怎样求？",
          options: ["先求合力再算功", "只看重力", "只看摩擦力", "用时间乘质量"],
          answer: "先求合力再算功",
          why: "先求合力，再用 W = F合 l cosα 也能求总功。"
        }
      ],
      source: "人教版必修第二册 P74-78"
    },
    {
      id: "b2-power",
      title: "功率",
      subtitle: "做功的快慢",
      badge: "公式",
      scene: "两台起重机把同样的货物吊到同一高度，快的功率大。",
      sceneEmoji: "🏗️",
      explain: [
        "功率 `P = W/t`，表示做功的快慢。",
        "单位是瓦特（W），1 W = 1 J/s。",
        "功率大不代表做功多，还要看时间。",
        "平均功率对应一段时间。"
      ],
      formula: {
        latex: "P = \\frac{W}{t}",
        note: "P 是平均功率；W 是这段时间内做的功。"
      },
      symbols: [
        ["P", "功率", "W"],
        ["W", "功", "J"],
        ["t", "时间", "s"]
      ],
      conditions: [
        "P = W/t 求平均功率。",
        "单位换算：1 kW = 1000 W。"
      ],
      mnemonic: "功除以时间，就是功率。",
      visual: "power",
      quiz: [
        {
          type: "choice",
          q: "功率表示？",
          options: ["做功多少", "做功快慢", "力的大小", "位移大小"],
          answer: "做功快慢",
          why: "功率是功与时间的比值，表示做功的快慢。"
        },
        {
          type: "choice",
          q: "功率的单位是？",
          options: ["焦耳", "瓦特", "牛顿", "米每秒"],
          answer: "瓦特",
          why: "功率的单位是瓦特，1 W = 1 J/s。"
        },
        {
          type: "choice",
          q: "做功 100 J，用时 10 s，功率？",
          options: ["10 W", "100 W", "1000 W", "0.1 W"],
          answer: "10 W",
          why: "P = W/t = 100 ÷ 10 = 10 W。"
        }
      ],
      source: "人教版必修第二册 P74-78"
    },
    {
      id: "b2-instant-power",
      title: "瞬时功率",
      subtitle: "P = Fvcosα",
      badge: "公式",
      scene: "汽车爬坡时换低档，速度慢但牵引力大。",
      sceneEmoji: "🚗",
      explain: [
        "瞬时功率 `P = Fv cosα`，α 是力与速度的夹角。",
        "力与速度同向时，`P = Fv`。",
        "功率一定时，速度越小，牵引力越大，所以爬坡要换低档。",
        "速度越大，同一力对应的瞬时功率越大。"
      ],
      formula: {
        latex: "P = Fv\\cos\\alpha",
        note: "α 是力与速度的夹角；同向时 P = Fv。"
      },
      symbols: [
        ["P", "瞬时功率", "W"],
        ["F", "力", "N"],
        ["v", "速度", "m/s"],
        ["α", "力与速度夹角", "°"]
      ],
      conditions: [
        "求某一时刻的瞬时功率。",
        "力与速度同向时简化为 P=Fv。"
      ],
      mnemonic: "力乘速度，夹角余弦；爬坡换低档。",
      visual: "power",
      quiz: [
        {
          type: "choice",
          q: "力与速度同向时，瞬时功率 P =？",
          options: ["Fv", "F/v", "v/F", "Fv²"],
          answer: "Fv",
          why: "α=0°，cosα=1，所以 P=Fv。"
        },
        {
          type: "choice",
          q: "汽车爬坡换低档，是为了？",
          options: ["增大牵引力", "增大速度", "减小功率", "减小摩擦"],
          answer: "增大牵引力",
          why: "功率一定时，速度越小牵引力越大，爬坡更有力。"
        },
        {
          type: "choice",
          q: "功率一定时，速度越小，牵引力？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "P=Fv，P 一定时，v 越小 F 越大。"
        }
      ],
      source: "人教版必修第二册 P74-78"
    },
    {
      id: "b2-gravitational-pe",
      title: "重力势能",
      subtitle: "Ep = mgh",
      badge: "公式",
      scene: "放在高处的花盆，掉下来能砸坏东西，因为它有重力势能。",
      sceneEmoji: "🪴",
      explain: [
        "重力势能 `Ep = mgh`，h 是相对零势能面的高度。",
        "重力势能是标量，但有正负；零势能面以上为正，以下为负。",
        "零势能面可以任选，但同一问题中要统一。",
        "质量越大、高度越高，重力势能越大。"
      ],
      formula: {
        latex: "E_p = mgh",
        note: "h 是相对零势能面的高度；零势能面可任选。"
      },
      symbols: [
        ["E_p", "重力势能", "J"],
        ["m", "质量", "kg"],
        ["g", "重力加速度", "m/s²"],
        ["h", "高度", "m"]
      ],
      conditions: [
        "h 相对同一零势能面。",
        "重力势能的正负表示在零势能面上方还是下方。"
      ],
      mnemonic: "质量乘 g 乘高度，零势能面先选好。",
      visual: "potential",
      quiz: [
        {
          type: "choice",
          q: "重力势能公式 Ep =？",
          options: ["mgh", "½mv²", "Flcosα", "kx"],
          answer: "mgh",
          why: "重力势能等于质量乘重力加速度乘高度。"
        },
        {
          type: "choice",
          q: "重力势能的大小与什么有关？",
          options: ["质量和高度", "速度和时间", "力和位移", "功率和时间"],
          answer: "质量和高度",
          why: "Ep=mgh，与质量、g、高度有关。"
        },
        {
          type: "choice",
          q: "零势能面以下的重力势能？",
          options: ["为正", "为负", "为零", "无法确定"],
          answer: "为负",
          why: "零势能面以下 h 为负，所以重力势能为负。"
        }
      ],
      source: "人教版必修第二册 P79-83"
    },
    {
      id: "b2-gravity-work",
      title: "重力做功与路径无关",
      subtitle: "只看高度差",
      badge: "公式",
      scene: "物体从高处沿不同路径落到低处，重力做功一样。",
      sceneEmoji: "🛝",
      explain: [
        "重力做功只与初末位置的高度差有关，与路径无关。",
        "`W_G = mgh1 - mgh2 = Ep1 - Ep2`。",
        "下降时重力做正功，上升时重力做负功。",
        "重力做正功，重力势能减少；重力做负功，重力势能增加。"
      ],
      formula: {
        latex: "W_G = E_{p1} - E_{p2}",
        note: "重力做功等于初重力势能减末重力势能。"
      },
      symbols: [
        ["W_G", "重力做的功", "J"],
        ["E_p1", "初重力势能", "J"],
        ["E_p2", "末重力势能", "J"]
      ],
      conditions: [
        "重力做功与路径无关。",
        "重力做正功，势能减少；做负功，势能增加。"
      ],
      mnemonic: "重力做功看高度差，不管走哪条路。",
      visual: "potential",
      quiz: [
        {
          type: "choice",
          q: "重力做功与什么有关？",
          options: ["路径", "高度差", "速度", "时间"],
          answer: "高度差",
          why: "重力做功只与初末位置的高度差有关，与路径无关。"
        },
        {
          type: "choice",
          q: "物体下降时，重力做？",
          options: ["正功", "负功", "不做功", "无法判断"],
          answer: "正功",
          why: "重力向下、位移向下，夹角为 0，重力做正功。"
        },
        {
          type: "choice",
          q: "重力做正功时，重力势能？",
          options: ["增加", "减少", "不变", "先增后减"],
          answer: "减少",
          why: "重力做正功，重力势能减少，W_G = Ep1 - Ep2。"
        }
      ],
      source: "人教版必修第二册 P79-83"
    },
    {
      id: "b2-elastic-pe",
      title: "弹性势能",
      subtitle: "形变越大，能量越大",
      badge: "概念",
      scene: "拉开的弓、压缩的弹簧，都能把物体弹出去。",
      sceneEmoji: "🏹",
      explain: [
        "物体发生**弹性形变**而具有的能，叫弹性势能。",
        "弹性势能与形变量、劲度系数有关；形变量越大，弹性势能越大。",
        "弹簧伸长或压缩，都能储存弹性势能。",
        "弹力做正功，弹性势能减少；弹力做负功，弹性势能增加。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "物体发生弹性形变。",
        "形变量越大，弹性势能越大。"
      ],
      mnemonic: "形变越大，弹性势能越大。",
      visual: "spring-energy",
      quiz: [
        {
          type: "choice",
          q: "弹性势能与什么有关？",
          options: ["形变量", "速度", "时间", "质量"],
          answer: "形变量",
          why: "弹性势能与形变量和劲度系数有关，形变量越大，弹性势能越大。"
        },
        {
          type: "choice",
          q: "弹簧被压缩时，有没有弹性势能？",
          options: ["有", "没有", "只有伸长才有", "无法确定"],
          answer: "有",
          why: "弹簧伸长或压缩都发生弹性形变，都具有弹性势能。"
        },
        {
          type: "choice",
          q: "弹力做正功时，弹性势能？",
          options: ["增加", "减少", "不变", "先增后减"],
          answer: "减少",
          why: "弹力做正功，弹性势能减少；弹力做负功，弹性势能增加。"
        }
      ],
      source: "人教版必修第二册 P79-83"
    },
    {
      id: "b2-kinetic-energy",
      title: "动能",
      subtitle: "Ek = ½mv²",
      badge: "公式",
      scene: "速度越快、质量越大的车，刹车距离越长。",
      sceneEmoji: "🚚",
      explain: [
        "动能 `Ek = ½mv²`，单位是焦耳（J）。",
        "动能是标量，只有大小，没有方向。",
        "动能与质量、速度的平方有关；速度翻倍，动能变 4 倍。",
        "动能变化用末动能减初动能。"
      ],
      formula: {
        latex: "E_k = \\frac{1}{2}mv^2",
        note: "动能是标量；速度平方，速度翻倍动能变 4 倍。"
      },
      symbols: [
        ["E_k", "动能", "J"],
        ["m", "质量", "kg"],
        ["v", "速度", "m/s"]
      ],
      conditions: [
        "v 是瞬时速度。",
        "动能是标量，没有方向。"
      ],
      mnemonic: "二分之一 m v 方，速度翻倍四倍能。",
      visual: "kinetic",
      quiz: [
        {
          type: "choice",
          q: "动能公式 Ek =？",
          options: ["½mv²", "mv²", "½mv", "mgh"],
          answer: "½mv²",
          why: "动能等于二分之一乘质量乘速度的平方。"
        },
        {
          type: "choice",
          q: "速度翻倍，动能变为原来的？",
          options: ["2 倍", "4 倍", "不变", "一半"],
          answer: "4 倍",
          why: "Ek 与 v² 成正比，速度翻倍，动能变 4 倍。"
        },
        {
          type: "choice",
          q: "动能是？",
          options: ["标量", "矢量", "有方向的", "单位是牛顿"],
          answer: "标量",
          why: "动能只有大小，没有方向，是标量。"
        }
      ],
      source: "人教版必修第二册 P84-88"
    },
    {
      id: "b2-kinetic-theorem",
      title: "动能定理",
      subtitle: "合力做的功等于动能变化",
      badge: "公式",
      scene: "汽车刹车时，摩擦力做负功，动能减少直到停下。",
      sceneEmoji: "🛑",
      explain: [
        "动能定理：合力做的功等于动能的变化。",
        "`W = ΔEk = Ek2 - Ek1`。",
        "合力做正功，动能增加；合力做负功，动能减少。",
        "W 是**合力**做的功，不是某一个力做的功。"
      ],
      formula: {
        latex: "W = \\Delta E_k = E_{k2} - E_{k1}",
        note: "W 是合力做的功；ΔEk 是末动能减初动能。"
      },
      symbols: [
        ["W", "合力做的功", "J"],
        ["ΔE_k", "动能变化", "J"],
        ["E_k1", "初动能", "J"],
        ["E_k2", "末动能", "J"]
      ],
      conditions: [
        "W 必须是合力做的功。",
        "动能定理适用于恒力、变力做功。"
      ],
      mnemonic: "合力做功看动能，正功增、负功减。",
      visual: "kinetic",
      quiz: [
        {
          type: "choice",
          q: "动能定理中 W 指？",
          options: ["某一个力的功", "合力做的功", "重力做的功", "摩擦力的功"],
          answer: "合力做的功",
          why: "动能定理中的 W 是合力做的功。"
        },
        {
          type: "choice",
          q: "合力做正功时，动能？",
          options: ["增加", "减少", "不变", "先增后减"],
          answer: "增加",
          why: "W = ΔEk，合力做正功，ΔEk>0，动能增加。"
        },
        {
          type: "choice",
          q: "动能定理 W =？",
          options: ["Ek2 - Ek1", "Ek1 - Ek2", "Ek2 + Ek1", "mgh"],
          answer: "Ek2 - Ek1",
          why: "动能定理是合力做功等于末动能减初动能。"
        }
      ],
      source: "人教版必修第二册 P84-88"
    },
    {
      id: "b2-kinetic-application",
      title: "动能定理的应用",
      subtitle: "不涉及时间时很好用",
      badge: "方法",
      scene: "已知初末速度和位移，求摩擦力做的功，不用先求时间。",
      sceneEmoji: "🧰",
      explain: [
        "动能定理不涉及时间，已知初末速度、位移、力时很方便。",
        "步骤：选研究对象 → 受力分析 → 求各力做功 → 求总功 → 等于动能变化。",
        "摩擦力做负功，要带负号。",
        "也可以由动能变化反求某个力或位移。"
      ],
      formula: {
        latex: "W = \\frac{1}{2}mv_2^2 - \\frac{1}{2}mv_1^2",
        note: "W 是合力做的功；减速时 W 为负。"
      },
      symbols: [
        ["W", "合力做的功", "J"],
        ["m", "质量", "kg"],
        ["v₁", "初速度", "m/s"],
        ["v₂", "末速度", "m/s"]
      ],
      conditions: [
        "先求合力做的总功。",
        "不涉及时间时优先考虑动能定理。"
      ],
      mnemonic: "不碰时间用动能，初末速度定变化。",
      visual: "kinetic",
      quiz: [
        {
          type: "choice",
          q: "不涉及时间时，优先考虑？",
          options: ["动能定理", "牛顿第二定律", "运动学公式", "万有引力"],
          answer: "动能定理",
          why: "动能定理不涉及时间，已知初末速度和功时很方便。"
        },
        {
          type: "choice",
          q: "摩擦力做负功，代入动能定理时？",
          options: ["取负值", "取正值", "忽略", "取平方"],
          answer: "取负值",
          why: "摩擦力做负功，W 要带负号。"
        },
        {
          type: "choice",
          q: "动能定理的第一步通常是？",
          options: ["受力分析求总功", "直接代数字", "求时间", "求加速度"],
          answer: "受力分析求总功",
          why: "先分析受力，求各力做功的代数和，再等于动能变化。"
        }
      ],
      source: "人教版必修第二册 P84-88"
    },
    {
      id: "b2-mechanical-condition",
      title: "机械能守恒的条件",
      subtitle: "只有重力或弹力做功",
      badge: "概念",
      scene: "过山车下滑时，如果没有摩擦，机械能保持不变。",
      sceneEmoji: "🎢",
      explain: [
        "机械能 = 动能 + 势能（重力势能 + 弹性势能）。",
        "机械能守恒的条件：**只有重力或弹力做功**。",
        "其他力不做功，或做功为零，机械能也守恒。",
        "有摩擦力做功时，机械能通常不守恒，部分转化为内能。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "只有重力或弹力做功。",
        "其他力不做功或做功代数和为零。"
      ],
      mnemonic: "只有重力弹力做功，机械能才守恒。",
      visual: "conservation",
      quiz: [
        {
          type: "choice",
          q: "机械能守恒的条件是？",
          options: ["只有重力或弹力做功", "有摩擦力做功", "合力为零", "速度不变"],
          answer: "只有重力或弹力做功",
          why: "只有重力或弹力做功时，机械能守恒。"
        },
        {
          type: "choice",
          q: "有摩擦力做功时，机械能通常？",
          options: ["守恒", "不守恒", "增加", "不变"],
          answer: "不守恒",
          why: "摩擦力做负功，部分机械能转化为内能，机械能不守恒。"
        },
        {
          type: "choice",
          q: "机械能包括？",
          options: ["动能和势能", "只有动能", "只有重力势能", "内能"],
          answer: "动能和势能",
          why: "机械能是动能、重力势能和弹性势能的总和。"
        }
      ],
      source: "人教版必修第二册 P89-94"
    },
    {
      id: "b2-mechanical-law",
      title: "机械能守恒定律",
      subtitle: "Ek1 + Ep1 = Ek2 + Ep2",
      badge: "公式",
      scene: "自由下落的物体，重力势能减少多少，动能就增加多少。",
      sceneEmoji: "⚖️",
      explain: [
        "在只有重力或弹力做功的物体系统内，动能和势能可以相互转化，但总机械能保持不变。",
        "`Ek1 + Ep1 = Ek2 + Ep2`。",
        "减少的重力势能等于增加的动能。",
        "先选零势能面，再列初末机械能相等。"
      ],
      formula: {
        latex: "E_{k1} + E_{p1} = E_{k2} + E_{p2}",
        note: "零势能面要统一；只有重力或弹力做功。"
      },
      symbols: [
        ["E_k1", "初动能", "J"],
        ["E_p1", "初势能", "J"],
        ["E_k2", "末动能", "J"],
        ["E_p2", "末势能", "J"]
      ],
      conditions: [
        "只有重力或弹力做功。",
        "零势能面在同一问题中要统一。"
      ],
      mnemonic: "初机械能等于末机械能，势能减少多少动能增加多少。",
      visual: "conservation",
      quiz: [
        {
          type: "choice",
          q: "机械能守恒定律的表达式是？",
          options: ["Ek1+Ep1=Ek2+Ep2", "Ek1-Ep1=Ek2-Ep2", "Ek1+Ep2=Ek2+Ep1", "Ek1=Ep2"],
          answer: "Ek1+Ep1=Ek2+Ep2",
          why: "初状态机械能等于末状态机械能。"
        },
        {
          type: "choice",
          q: "自由下落时，重力势能减少多少，动能？",
          options: ["增加多少", "减少多少", "不变", "变为零"],
          answer: "增加多少",
          why: "机械能守恒，减少的重力势能转化为动能。"
        },
        {
          type: "choice",
          q: "使用机械能守恒定律前，首先要？",
          options: ["判断是否只有重力或弹力做功", "求时间", "求加速度", "求质量"],
          answer: "判断是否只有重力或弹力做功",
          why: "先判断机械能是否守恒，再列式。"
        }
      ],
      source: "人教版必修第二册 P89-94"
    },
    {
      id: "b2-mechanical-experiment",
      title: "实验：验证机械能守恒定律",
      subtitle: "mgh = ½mv²",
      badge: "实验",
      scene: "重物自由下落，打点计时器记录轨迹，验证重力势能减少等于动能增加。",
      sceneEmoji: "🧪",
      explain: [
        "实验装置：铁架台、打点计时器、重物、纸带。",
        "验证 `mgh = ½mv²`，质量 m 可以约掉，变成 `gh = ½v²`。",
        "先接通电源，再释放重物。",
        "重物选质量大、体积小的，减小空气阻力影响。"
      ],
      formula: {
        latex: "gh = \\frac{1}{2}v^2",
        note: "m 约掉；h 是下落高度，v 是该点速度。"
      },
      symbols: [
        ["g", "重力加速度", "m/s²"],
        ["h", "下落高度", "m"],
        ["v", "速度", "m/s"]
      ],
      conditions: [
        "重物自由下落，忽略空气阻力。",
        "先接通电源，再释放重物。"
      ],
      mnemonic: "质量约掉，验证 gh 等于 ½v²。",
      visual: "experiment-energy",
      quiz: [
        {
          type: "choice",
          q: "验证机械能守恒，质量 m 可以？",
          options: ["约掉", "必须测量", "忽略重力", "变成速度"],
          answer: "约掉",
          why: "mgh = ½mv² 两边都有 m，可以约掉，得到 gh = ½v²。"
        },
        {
          type: "choice",
          q: "实验时应该先？",
          options: ["接通电源再释放重物", "释放重物再接通电源", "只释放重物", "只接通电源"],
          answer: "接通电源再释放重物",
          why: "先接通电源，打点计时器稳定工作后再释放重物。"
        },
        {
          type: "choice",
          q: "重物应选？",
          options: ["质量大、体积小", "质量小、体积大", "质量小、体积小", "任意"],
          answer: "质量大、体积小",
          why: "质量大、体积小可以减小空气阻力的影响。"
        }
      ],
      source: "人教版必修第二册 P95-101"
    },
    {
      id: "b2-energy-conservation",
      title: "能量守恒定律",
      subtitle: "能量不会消失，只会转化",
      badge: "概念",
      scene: "摩擦生热、电池发光、食物提供能量，能量在转化中总量不变。",
      sceneEmoji: "🔋",
      explain: [
        "能量既不会凭空消灭，也不会凭空创生，只会从一种形式转化为另一种形式，或从一个物体转移到另一个物体。",
        "在转化或转移过程中，能量的总量保持不变。",
        "机械能守恒是能量守恒的特例。",
        "摩擦生热、发电、燃烧都遵循能量守恒。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "所有能量转化过程都遵守。",
        "机械能守恒只是其中一种特殊情况。"
      ],
      mnemonic: "能量不会消失，只会换形式；总量不变。",
      visual: "energy",
      quiz: [
        {
          type: "choice",
          q: "能量守恒定律说，能量？",
          options: ["会消失", "会创生", "总量不变", "只能增加"],
          answer: "总量不变",
          why: "能量只会转化或转移，总量保持不变。"
        },
        {
          type: "choice",
          q: "机械能守恒是？",
          options: ["能量守恒的特例", "能量守恒的反例", "与能量守恒无关", "只适用于重力"],
          answer: "能量守恒的特例",
          why: "机械能守恒是能量守恒在只有重力或弹力做功时的特例。"
        },
        {
          type: "choice",
          q: "摩擦生热过程中，能量？",
          options: ["消失", "转化为内能", "创生", "变为零"],
          answer: "转化为内能",
          why: "克服摩擦力做功，机械能转化为内能，总能量仍守恒。"
        }
      ],
      source: "人教版必修第二册 P89-101"
    }
  ]
};