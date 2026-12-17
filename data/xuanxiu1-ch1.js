window.PHYSICS_BOOK4_CH1 = {
  id: "xx1ch1",
  number: "第一章",
  title: "动量守恒定律",
  blurb: "动量、冲量、碰撞、反冲和火箭。",
  color: "mint",
  cards: [
    {
      id: "xx1-momentum",
      title: "动量",
      subtitle: "p = mv",
      badge: "公式",
      scene: "同样速度下，卡车比自行车更难停下，因为卡车动量大。",
      sceneEmoji: "🚚",
      explain: [
        "动量 `p=mv`，是描述物体运动状态的物理量。",
        "动量是矢量，方向与速度方向相同。",
        "单位千克米每秒（kg·m/s）。",
        "质量越大、速度越大，动量越大。"
      ],
      formula: {
        latex: "p = mv",
        note: "动量是矢量，方向与速度方向相同。"
      },
      symbols: [
        ["p", "动量", "kg·m/s"],
        ["m", "质量", "kg"],
        ["v", "速度", "m/s"]
      ],
      conditions: [
        "动量是矢量，方向与速度相同。",
        "速度变化，动量也变化。"
      ],
      mnemonic: "动量等于质量乘速度，方向跟速度走。",
      visual: "momentum",
      quiz: [
        {
          type: "choice",
          q: "动量的公式是？",
          options: ["p=mv", "p=m/v", "p=v/m", "p=mv²"],
          answer: "p=mv",
          why: "动量等于质量乘速度。"
        },
        {
          type: "choice",
          q: "动量的方向？",
          options: ["与速度方向相同", "与速度方向相反", "竖直向下", "没有方向"],
          answer: "与速度方向相同",
          why: "动量是矢量，方向与速度方向相同。"
        },
        {
          type: "choice",
          q: "动量越大，物体？",
          options: ["越难停下", "越容易停下", "速度一定小", "质量一定小"],
          answer: "越难停下",
          why: "动量越大，改变运动状态越困难。"
        }
      ],
      source: "人教版选择性必修第一册 P2-5"
    },
    {
      id: "xx1-impulse",
      title: "冲量",
      subtitle: "I = Ft",
      badge: "公式",
      scene: "同样一脚，踢得越久，球飞得越快。",
      sceneEmoji: "⚽",
      explain: [
        "冲量 `I=Ft`，是力在时间上的积累。",
        "冲量是矢量，方向与力的方向相同。",
        "单位牛秒（N·s）。",
        "力越大、作用时间越长，冲量越大。"
      ],
      formula: {
        latex: "I = Ft",
        note: "冲量是矢量，方向与力相同。"
      },
      symbols: [
        ["I", "冲量", "N·s"],
        ["F", "力", "N"],
        ["t", "时间", "s"]
      ],
      conditions: [
        "冲量是矢量，方向与力相同。",
        "恒力冲量直接用 I=Ft。"
      ],
      mnemonic: "冲量等于力乘时间，方向跟力走。",
      visual: "impulse",
      quiz: [
        {
          type: "choice",
          q: "冲量的公式是？",
          options: ["I=Ft", "I=F/t", "I=t/F", "I=Ft²"],
          answer: "I=Ft",
          why: "冲量等于力乘作用时间。"
        },
        {
          type: "choice",
          q: "冲量的方向？",
          options: ["与力方向相同", "与速度方向相同", "竖直向下", "没有方向"],
          answer: "与力方向相同",
          why: "冲量是矢量，方向与力的方向相同。"
        },
        {
          type: "choice",
          q: "冲量的单位是？",
          options: ["N·s", "kg·m/s", "J", "W"],
          answer: "N·s",
          why: "冲量的单位是牛秒（N·s），与 kg·m/s 等价。"
        }
      ],
      source: "人教版选择性必修第一册 P6-10"
    },
    {
      id: "xx1-momentum-theorem",
      title: "动量定理",
      subtitle: "I = Δp",
      badge: "公式",
      scene: "安全气囊让人的速度慢慢减到 0，作用时间变长，力就变小。",
      sceneEmoji: "🎈",
      explain: [
        "动量定理：合外力的冲量等于物体动量的变化。",
        "`I=Δp=mv2-mv1`。",
        "冲量是矢量，方向和动量变化方向相同。",
        "动量定理对恒力、变力都适用。"
      ],
      formula: {
        latex: "I = \\Delta p = mv_2 - mv_1",
        note: "I 是合外力的冲量；方向与 Δp 相同。"
      },
      symbols: [
        ["I", "合外力的冲量", "N·s"],
        ["Δp", "动量变化", "kg·m/s"],
        ["m", "质量", "kg"],
        ["v₁", "初速度", "m/s"],
        ["v₂", "末速度", "m/s"]
      ],
      conditions: [
        "I 是合外力的冲量。",
        "适用于恒力和变力。"
      ],
      mnemonic: "合外力冲量等于动量变化。",
      visual: "impulse",
      quiz: [
        {
          type: "choice",
          q: "动量定理的表达式是？",
          options: ["I=Δp", "I=p", "I=Δp²", "I=p/t"],
          answer: "I=Δp",
          why: "合外力的冲量等于动量变化。"
        },
        {
          type: "choice",
          q: "动量定理中的 I 指？",
          options: ["合外力的冲量", "某一个力的冲量", "重力", "支持力"],
          answer: "合外力的冲量",
          why: "动量定理中的 I 是合外力的冲量。"
        },
        {
          type: "choice",
          q: "动量变化的方向与什么相同？",
          options: ["合外力冲量方向", "速度方向", "位移方向", "重力方向"],
          answer: "合外力冲量方向",
          why: "I=Δp，冲量方向与动量变化方向相同。"
        }
      ],
      source: "人教版选择性必修第一册 P6-10"
    },
    {
      id: "xx1-cushion",
      title: "动量定理的应用",
      subtitle: "延长作用时间，减小作用力",
      badge: "方法",
      scene: "跳远落在沙坑里、汽车有安全气囊、鸡蛋落在海绵上。",
      sceneEmoji: "🥚",
      explain: [
        "动量变化一定时，作用时间越长，作用力越小。",
        "`F=Δp/t`，t 越大，F 越小。",
        "安全气囊、沙坑、海绵都是延长作用时间，减小冲击力。",
        "反过来，要获得很大的力，可以缩短作用时间。"
      ],
      formula: {
        latex: "F = \\frac{\\Delta p}{t}",
        note: "Δp 一定时，t 越长，F 越小。"
      },
      symbols: [
        ["F", "平均作用力", "N"],
        ["Δp", "动量变化", "kg·m/s"],
        ["t", "作用时间", "s"]
      ],
      conditions: [
        "动量变化一定。",
        "常用于缓冲、碰撞问题。"
      ],
      mnemonic: "动量变化一样，时间越长力越小。",
      visual: "impulse",
      quiz: [
        {
          type: "choice",
          q: "安全气囊的作用是？",
          options: ["延长作用时间，减小力", "增大冲量", "增大动量", "减小质量"],
          answer: "延长作用时间，减小力",
          why: "气囊延长碰撞时间，在动量变化一定时减小冲击力。"
        },
        {
          type: "choice",
          q: "动量变化一定时，作用时间越长，作用力？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "F=Δp/t，t 越大，F 越小。"
        },
        {
          type: "choice",
          q: "跳远落在沙坑里，是为了？",
          options: ["延长作用时间", "增大冲量", "增大速度", "减小质量"],
          answer: "延长作用时间",
          why: "沙坑延长作用时间，减小地面对人的冲击力。"
        }
      ],
      source: "人教版选择性必修第一册 P6-10"
    },
    {
      id: "xx1-conservation-condition",
      title: "动量守恒的条件",
      subtitle: "系统合外力为零",
      badge: "概念",
      scene: "冰面上两个人互推，没人受外力，总动量保持不变。",
      sceneEmoji: "⛸️",
      explain: [
        "系统不受外力，或所受合外力为零时，系统总动量守恒。",
        "内力远大于外力时，可以近似认为动量守恒，如碰撞、爆炸。",
        "某一方向合外力为零时，该方向动量守恒。",
        "动量守恒是矢量式，要规定正方向。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "系统合外力为零，或内力远大于外力。",
        "某一方向合外力为零，该方向动量守恒。"
      ],
      mnemonic: "合外力为零，总动量不变；某一方向也可以单独守恒。",
      visual: "collision",
      quiz: [
        {
          type: "choice",
          q: "动量守恒的条件是？",
          options: ["系统合外力为零", "系统内力为零", "速度不变", "质量不变"],
          answer: "系统合外力为零",
          why: "系统不受外力或合外力为零时，总动量守恒。"
        },
        {
          type: "choice",
          q: "碰撞过程中，为什么常认为动量守恒？",
          options: ["内力远大于外力", "没有内力", "速度不变", "质量消失"],
          answer: "内力远大于外力",
          why: "碰撞时间极短，内力远大于外力，可近似认为动量守恒。"
        },
        {
          type: "choice",
          q: "某一方向合外力为零时？",
          options: ["该方向动量守恒", "所有方向都守恒", "动量不守恒", "动能守恒"],
          answer: "该方向动量守恒",
          why: "动量守恒是矢量式，某一方向合外力为零，该方向动量守恒。"
        }
      ],
      source: "人教版选择性必修第一册 P11-15"
    },
    {
      id: "xx1-conservation-law",
      title: "动量守恒定律",
      subtitle: "m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′",
      badge: "公式",
      scene: "两个冰壶碰撞前后，总动量保持不变。",
      sceneEmoji: "🥌",
      explain: [
        "系统相互作用前的总动量等于相互作用后的总动量。",
        "`m1v1+m2v2=m1v1′+m2v2′`。",
        "动量是矢量，速度要带正负号。",
        "先规定正方向，再代入公式。"
      ],
      formula: {
        latex: "m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'",
        note: "速度要带正负号，先规定正方向。"
      },
      symbols: [
        ["m₁", "物体 1 质量", "kg"],
        ["v₁", "物体 1 初速度", "m/s"],
        ["v₁′", "物体 1 末速度", "m/s"],
        ["m₂", "物体 2 质量", "kg"],
        ["v₂", "物体 2 初速度", "m/s"],
        ["v₂′", "物体 2 末速度", "m/s"]
      ],
      conditions: [
        "系统合外力为零或近似为零。",
        "速度带正负号。"
      ],
      mnemonic: "碰前总动量等于碰后总动量。",
      visual: "collision",
      quiz: [
        {
          type: "choice",
          q: "动量守恒定律的表达式是？",
          options: ["m1v1+m2v2=m1v1′+m2v2′", "m1v1=m2v2", "m1v1²+m2v2²=...", "F=ma"],
          answer: "m1v1+m2v2=m1v1′+m2v2′",
          why: "系统碰前总动量等于碰后总动量。"
        },
        {
          type: "choice",
          q: "使用动量守恒定律时，速度要？",
          options: ["带正负号", "只取大小", "都取正", "都取负"],
          answer: "带正负号",
          why: "动量是矢量，速度要带正负号。"
        },
        {
          type: "choice",
          q: "动量守恒定律适用于？",
          options: ["合外力为零的系统", "任何系统", "只有弹性碰撞", "只有静止物体"],
          answer: "合外力为零的系统",
          why: "系统合外力为零或近似为零时，动量守恒。"
        }
      ],
      source: "人教版选择性必修第一册 P11-15"
    },
    {
      id: "xx1-elastic-collision",
      title: "弹性碰撞",
      subtitle: "动量守恒，动能也守恒",
      badge: "公式",
      scene: "台球相撞，碰撞前后总动能基本不变。",
      sceneEmoji: "🎱",
      explain: [
        "弹性碰撞：动量守恒，动能也守恒。",
        "一维弹性碰撞公式可联立动量守恒和动能守恒求出。",
        "质量相等的两个物体弹性碰撞，会交换速度。",
        "弹性碰撞没有机械能损失。"
      ],
      formula: {
        latex: "\\begin{aligned} m_1v_1 + m_2v_2 &= m_1v_1' + m_2v_2' \\\\ \\frac{1}{2}m_1v_1^2 + \\frac{1}{2}m_2v_2^2 &= \\frac{1}{2}m_1v_1'^2 + \\frac{1}{2}m_2v_2'^2 \\end{aligned}",
        note: "弹性碰撞：动量和动能都守恒。"
      },
      symbols: [
        ["m₁", "物体 1 质量", "kg"],
        ["m₂", "物体 2 质量", "kg"],
        ["v", "速度", "m/s"]
      ],
      conditions: [
        "弹性碰撞。",
        "一维碰撞，速度带正负号。"
      ],
      mnemonic: "弹性碰撞，动量动能都守恒；质量相等换速度。",
      visual: "collision",
      quiz: [
        {
          type: "choice",
          q: "弹性碰撞中，哪些量守恒？",
          options: ["动量和动能", "只有动量", "只有动能", "都不守恒"],
          answer: "动量和动能",
          why: "弹性碰撞中动量和动能都守恒。"
        },
        {
          type: "choice",
          q: "质量相等的两个物体弹性碰撞，会？",
          options: ["交换速度", "都停下", "速度都翻倍", "粘在一起"],
          answer: "交换速度",
          why: "质量相等的弹性碰撞，两个物体会交换速度。"
        },
        {
          type: "choice",
          q: "弹性碰撞有机械能损失吗？",
          options: ["没有", "有", "损失最大", "无法判断"],
          answer: "没有",
          why: "弹性碰撞动能守恒，没有机械能损失。"
        }
      ],
      source: "人教版选择性必修第一册 P20-23"
    },
    {
      id: "xx1-inelastic-collision",
      title: "完全非弹性碰撞",
      subtitle: "碰后粘在一起，动能损失最大",
      badge: "公式",
      scene: "两辆玩具车撞后粘在一起，一起向前运动。",
      sceneEmoji: "🚗",
      explain: [
        "完全非弹性碰撞：碰后两物体粘在一起，以共同速度运动。",
        "动量守恒：`m1v1+m2v2=(m1+m2)v`。",
        "这种碰撞动能损失最大。",
        "损失的动能转化为内能等。"
      ],
      formula: {
        latex: "m_1v_1 + m_2v_2 = (m_1 + m_2)v",
        note: "碰后共同速度为 v；动能损失最大。"
      },
      symbols: [
        ["m₁", "物体 1 质量", "kg"],
        ["m₂", "物体 2 质量", "kg"],
        ["v", "碰后共同速度", "m/s"]
      ],
      conditions: [
        "碰后两物体粘在一起。",
        "动量守恒，动能不守恒。"
      ],
      mnemonic: "粘在一起，动量守恒，动能损失最大。",
      visual: "collision",
      quiz: [
        {
          type: "choice",
          q: "完全非弹性碰撞的特点是？",
          options: ["碰后粘在一起", "碰后分开", "动能守恒", "动量不守恒"],
          answer: "碰后粘在一起",
          why: "完全非弹性碰撞后两物体粘在一起，以共同速度运动。"
        },
        {
          type: "choice",
          q: "完全非弹性碰撞的动量守恒式是？",
          options: ["m1v1+m2v2=(m1+m2)v", "m1v1=m2v2", "m1v1²=...", "F=ma"],
          answer: "m1v1+m2v2=(m1+m2)v",
          why: "碰后共同速度为 v，总质量相加。"
        },
        {
          type: "choice",
          q: "完全非弹性碰撞的动能损失？",
          options: ["最大", "为零", "最小", "不确定"],
          answer: "最大",
          why: "完全非弹性碰撞动能损失最大。"
        }
      ],
      source: "人教版选择性必修第一册 P20-23"
    },
    {
      id: "xx1-collision-check",
      title: "碰撞可能性判断",
      subtitle: "动量、动能、速度顺序都要看",
      badge: "方法",
      scene: "判断一个碰撞结果是否可能，不能只看动量守恒。",
      sceneEmoji: "🔍",
      explain: [
        "碰撞过程动量必须守恒。",
        "碰后总动能不能大于碰前总动能。",
        "碰后速度要符合实际：后面的物体不能穿过前面的物体。",
        "三个条件都满足，碰撞才可能发生。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "动量守恒。",
        "动能不增加，速度顺序合理。"
      ],
      mnemonic: "动量守恒、动能不增、速度不穿。",
      visual: "collision",
      quiz: [
        {
          type: "choice",
          q: "判断碰撞是否可能，首先要看？",
          options: ["动量是否守恒", "质量是否相等", "速度是否为零", "温度"],
          answer: "动量是否守恒",
          why: "碰撞过程动量必须守恒。"
        },
        {
          type: "choice",
          q: "碰后总动能与碰前相比？",
          options: ["不能增加", "必须增加", "必须相等", "必须为零"],
          answer: "不能增加",
          why: "碰撞中总动能不能增加，最多不变（弹性碰撞）。"
        },
        {
          type: "choice",
          q: "碰后速度还要满足？",
          options: ["后面的物体不能穿过前面的", "都必须为零", "都必须相同", "都必须反向"],
          answer: "后面的物体不能穿过前面的",
          why: "实际碰撞中，后面的物体不能穿过前面的物体。"
        }
      ],
      source: "人教版选择性必修第一册 P20-23"
    },
    {
      id: "xx1-recoil",
      title: "反冲现象",
      subtitle: "两部分向相反方向运动",
      badge: "公式",
      scene: "放炮时，炮身后退；滑冰的人推开对方，自己也会后退。",
      sceneEmoji: "🎆",
      explain: [
        "反冲：系统在内力作用下，一部分向某方向运动，另一部分向相反方向运动。",
        "反冲过程动量守恒，通常初动量为零。",
        "`0=m1v1+m2v2`，两部分速度方向相反。",
        "质量小的部分速度大，质量大的部分速度小。"
      ],
      formula: {
        latex: "0 = m_1v_1 + m_2v_2",
        note: "初动量为零时，两部分速度方向相反。"
      },
      symbols: [
        ["m₁", "部分 1 质量", "kg"],
        ["v₁", "部分 1 速度", "m/s"],
        ["m₂", "部分 2 质量", "kg"],
        ["v₂", "部分 2 速度", "m/s"]
      ],
      conditions: [
        "系统合外力为零。",
        "初动量通常为零。"
      ],
      mnemonic: "反冲两部分，方向相反，动量守恒。",
      visual: "recoil",
      quiz: [
        {
          type: "choice",
          q: "反冲过程中，系统动量？",
          options: ["守恒", "增加", "减少", "为零"],
          answer: "守恒",
          why: "反冲是内力作用，系统动量守恒。"
        },
        {
          type: "choice",
          q: "初动量为零时，反冲两部分速度方向？",
          options: ["相反", "相同", "垂直", "都为零"],
          answer: "相反",
          why: "0=m1v1+m2v2，两部分速度方向相反。"
        },
        {
          type: "choice",
          q: "反冲中质量小的部分速度？",
          options: ["较大", "较小", "为零", "不变"],
          answer: "较大",
          why: "动量大小相等，质量小的速度大。"
        }
      ],
      source: "人教版选择性必修第一册 P24-30"
    },
    {
      id: "xx1-rocket",
      title: "火箭",
      subtitle: "靠喷出气体获得反冲",
      badge: "应用",
      scene: "火箭向下喷出高温气体，自身向上加速。",
      sceneEmoji: "🚀",
      explain: [
        "火箭靠向后喷出气体，获得向前的反冲力。",
        "火箭不需要空气，可以在真空中飞行。",
        "喷出气体的速度越大、质量越大，火箭获得的推力越大。",
        "火箭飞行遵循动量守恒。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "靠反冲，不需要空气。",
        "系统动量守恒。"
      ],
      mnemonic: "向下喷气，向上飞；真空也能飞。",
      visual: "rocket",
      quiz: [
        {
          type: "choice",
          q: "火箭靠什么获得推力？",
          options: ["反冲", "空气浮力", "摩擦力", "重力"],
          answer: "反冲",
          why: "火箭向后喷气，靠反冲获得向前推力。"
        },
        {
          type: "choice",
          q: "火箭能在真空中飞行吗？",
          options: ["能", "不能", "只能低空", "只能高空"],
          answer: "能",
          why: "火箭不需要空气，可以在真空中靠反冲飞行。"
        },
        {
          type: "choice",
          q: "火箭飞行遵循？",
          options: ["动量守恒", "能量消失", "电荷守恒", "欧姆定律"],
          answer: "动量守恒",
          why: "火箭喷气过程系统动量守恒。"
        }
      ],
      source: "人教版选择性必修第一册 P24-30"
    },
    {
      id: "xx1-momentum-experiment",
      title: "实验：验证动量守恒",
      subtitle: "测质量和速度",
      badge: "实验",
      scene: "两辆小车在气垫导轨上碰撞，测碰前碰后的速度。",
      sceneEmoji: "🧪",
      explain: [
        "实验目的：验证碰撞前后系统总动量相等。",
        "需要测两车的质量和碰前、碰后速度。",
        "用光电门或打点计时器测速度。",
        "验证 `m1v1+m2v2=m1v1′+m2v2′`。"
      ],
      formula: {
        latex: "m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'",
        note: "测质量与速度，代入验证。"
      },
      symbols: [
        ["m₁", "小车 1 质量", "kg"],
        ["m₂", "小车 2 质量", "kg"],
        ["v", "速度", "m/s"]
      ],
      conditions: [
        "气垫导轨减小摩擦。",
        "速度带方向。"
      ],
      mnemonic: "测质量、测速度，代入动量守恒式。",
      visual: "experiment-momentum",
      quiz: [
        {
          type: "choice",
          q: "验证动量守恒需要测哪些量？",
          options: ["质量和速度", "质量和温度", "力和时间", "电压和电流"],
          answer: "质量和速度",
          why: "动量 p=mv，需要测质量和速度。"
        },
        {
          type: "choice",
          q: "气垫导轨的作用是？",
          options: ["减小摩擦", "增大质量", "产生电流", "改变重力"],
          answer: "减小摩擦",
          why: "气垫导轨减小摩擦，使系统更接近合外力为零。"
        },
        {
          type: "choice",
          q: "验证的表达式是？",
          options: ["m1v1+m2v2=m1v1′+m2v2′", "F=ma", "I=Δp", "E=mc²"],
          answer: "m1v1+m2v2=m1v1′+m2v2′",
          why: "验证碰撞前后总动量相等。"
        }
      ],
      source: "人教版选择性必修第一册 P16-19"
    },
    {
      id: "xx1-momentum-energy",
      title: "动量与能量综合",
      subtitle: "碰撞题的两把钥匙",
      badge: "方法",
      scene: "子弹打木块、滑块撞弹簧，既要用动量，也要用能量。",
      sceneEmoji: "🔑",
      explain: [
        "碰撞类问题先判断动量是否守恒。",
        "弹性碰撞再用动能守恒；非弹性碰撞用能量损失。",
        "完全非弹性碰撞碰后共速，动能损失最大。",
        "列式时先规定正方向，速度带正负号。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "动量守恒判断合外力。",
        "能量守恒判断碰撞类型。"
      ],
      mnemonic: "先动量，后能量；弹性动能守恒，非弹性有损失。",
      visual: "collision",
      quiz: [
        {
          type: "choice",
          q: "碰撞问题首先判断？",
          options: ["动量是否守恒", "温度", "电阻", "电荷"],
          answer: "动量是否守恒",
          why: "碰撞类问题先判断系统动量是否守恒。"
        },
        {
          type: "choice",
          q: "弹性碰撞还要用？",
          options: ["动能守恒", "电荷守恒", "质量消失", "重力消失"],
          answer: "动能守恒",
          why: "弹性碰撞动量和动能都守恒。"
        },
        {
          type: "choice",
          q: "完全非弹性碰撞碰后？",
          options: ["共速", "交换速度", "静止", "反向"],
          answer: "共速",
          why: "完全非弹性碰撞后两物体粘在一起，以共同速度运动。"
        }
      ],
      source: "人教版选择性必修第一册 P11-30"
    }
  ]
};