window.PHYSICS_BOOK3_CH10 = {
  id: "b3ch10",
  number: "第十章",
  title: "静电场中的能量",
  blurb: "电势能、电势、电势差、电容器，还有带电粒子怎么被加速和偏转。",
  color: "coral",
  cards: [
    {
      id: "b3-electric-field-work",
      title: "电场力做功",
      subtitle: "只看起点和终点",
      badge: "公式",
      scene: "电荷在电场中从 A 移到 B，走不同路径，电场力做功一样。",
      sceneEmoji: "🛤️",
      explain: [
        "电场力做功与路径无关，只看初末位置。",
        "`W_AB=qU_AB`，U_AB 是 A、B 两点电势差。",
        "正电荷沿电场方向移动，电场力做正功；逆着电场方向做负功。",
        "电场力做正功，电势能减少。"
      ],
      formula: {
        latex: "W_{AB} = qU_{AB}",
        note: "U_AB = φ_A − φ_B；做功与路径无关。"
      },
      symbols: [
        ["W_AB", "电场力做的功", "J"],
        ["q", "电荷量", "C"],
        ["U_AB", "A、B 间电势差", "V"]
      ],
      conditions: [
        "电场力做功与路径无关。",
        "q 带正负号，U_AB 也有正负。"
      ],
      mnemonic: "电场力做功看首尾，W=qU。",
      visual: "work-electric",
      quiz: [
        {
          type: "choice",
          q: "电场力做功与什么有关？",
          options: ["初末位置", "路径", "速度", "时间"],
          answer: "初末位置",
          why: "电场力做功与路径无关，只与初末位置的电势差有关。"
        },
        {
          type: "choice",
          q: "电场力做功公式是？",
          options: ["W=qU", "W=UI", "W=Fs", "W=½mv²"],
          answer: "W=qU",
          why: "电场力做功 W=qU，U 是两点间电势差。"
        },
        {
          type: "choice",
          q: "电场力做正功时，电势能？",
          options: ["减少", "增加", "不变", "先增后减"],
          answer: "减少",
          why: "电场力做正功，电势能减少。"
        }
      ],
      source: "人教版必修第三册 P26-30"
    },
    {
      id: "b3-potential-energy",
      title: "电势能",
      subtitle: "Ep = qφ",
      badge: "公式",
      scene: "电荷在电场中某点具有的能量，像物体在高处有重力势能。",
      sceneEmoji: "🔋",
      explain: [
        "电荷在电场中具有的势能叫**电势能**。",
        "`Ep=qφ`，φ 是该点电势。",
        "电势能是标量，有正负；零势能点可以任选。",
        "电场力做正功，电势能减少；做负功，电势能增加。"
      ],
      formula: {
        latex: "E_p = q\\varphi",
        note: "φ 是该点电势；零势能点可任选。"
      },
      symbols: [
        ["E_p", "电势能", "J"],
        ["q", "电荷量", "C"],
        ["φ", "电势", "V"]
      ],
      conditions: [
        "零势能点要先选定。",
        "电荷正负会影响电势能的正负。"
      ],
      mnemonic: "电势能等于电荷乘电势，正负看电荷和电势。",
      visual: "potential-energy",
      quiz: [
        {
          type: "choice",
          q: "电势能公式是？",
          options: ["Ep=qφ", "Ep=q/φ", "Ep=φ/q", "Ep=qφ²"],
          answer: "Ep=qφ",
          why: "电势能等于电荷量乘该点电势。"
        },
        {
          type: "choice",
          q: "电场力做负功时，电势能？",
          options: ["增加", "减少", "不变", "先减后增"],
          answer: "增加",
          why: "电场力做负功，电势能增加。"
        },
        {
          type: "choice",
          q: "电势能的正负与什么有关？",
          options: ["电荷正负和电势正负", "速度", "质量", "时间"],
          answer: "电荷正负和电势正负",
          why: "Ep=qφ，q 和 φ 的正负都会影响电势能的正负。"
        }
      ],
      source: "人教版必修第三册 P26-30"
    },
    {
      id: "b3-potential",
      title: "电势",
      subtitle: "φ = Ep/q",
      badge: "公式",
      scene: "电场中不同位置，电势不同；正电荷从高电势到低电势，电势能减少。",
      sceneEmoji: "📉",
      explain: [
        "电势 `φ=Ep/q`，是描述电场能的性质的物理量。",
        "电势是标量，有正负；零电势点可以任选。",
        "沿电场线方向，电势逐渐降低。",
        "电势由电场本身决定，与试探电荷无关。"
      ],
      formula: {
        latex: "\\varphi = \\frac{E_p}{q}",
        note: "电势由电场本身决定，与试探电荷无关。"
      },
      symbols: [
        ["φ", "电势", "V"],
        ["E_p", "电势能", "J"],
        ["q", "电荷量", "C"]
      ],
      conditions: [
        "零电势点要先选定。",
        "沿电场线方向电势降低。"
      ],
      mnemonic: "沿电场线，电势降低。",
      visual: "potential-energy",
      quiz: [
        {
          type: "choice",
          q: "电势的定义式是？",
          options: ["φ=Ep/q", "φ=q/Ep", "φ=Epq", "φ=qEp"],
          answer: "φ=Ep/q",
          why: "电势等于电势能与电荷量的比值。"
        },
        {
          type: "choice",
          q: "沿电场线方向，电势？",
          options: ["降低", "升高", "不变", "先升后降"],
          answer: "降低",
          why: "沿电场线方向，电势逐渐降低。"
        },
        {
          type: "choice",
          q: "电势由什么决定？",
          options: ["电场本身", "试探电荷", "电荷速度", "电荷质量"],
          answer: "电场本身",
          why: "电势是描述电场性质的物理量，由电场本身决定。"
        }
      ],
      source: "人教版必修第三册 P26-30"
    },
    {
      id: "b3-equipotential",
      title: "等势面",
      subtitle: "电势相同的点组成的面",
      badge: "概念",
      scene: "地图上的等高线，类似电场中的等势面。",
      sceneEmoji: "🗺️",
      explain: [
        "电场中电势相同的点组成**等势面**。",
        "等势面与电场线**垂直**。",
        "沿等势面移动电荷，电场力不做功。",
        "等势面越密，电场越强。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "等势面与电场线垂直。",
        "沿等势面移动电荷，电场力不做功。"
      ],
      mnemonic: "等势面垂直电场线，沿等势面不做功。",
      visual: "equipotential",
      quiz: [
        {
          type: "choice",
          q: "等势面与电场线的关系？",
          options: ["垂直", "平行", "斜交", "重合"],
          answer: "垂直",
          why: "等势面与电场线处处垂直。"
        },
        {
          type: "choice",
          q: "沿等势面移动电荷，电场力做功？",
          options: ["为零", "最大", "为负", "无法确定"],
          answer: "为零",
          why: "等势面上电势差为零，W=qU=0。"
        },
        {
          type: "choice",
          q: "等势面越密，电场？",
          options: ["越强", "越弱", "不变", "为零"],
          answer: "越强",
          why: "等势面越密，说明相同距离电势变化越大，电场越强。"
        }
      ],
      source: "人教版必修第三册 P26-30"
    },
    {
      id: "b3-potential-difference",
      title: "电势差",
      subtitle: "U_AB = φ_A − φ_B",
      badge: "公式",
      scene: "两点之间电势的差值，就是电压。",
      sceneEmoji: "🔌",
      explain: [
        "电势差 `U_AB=φ_A-φ_B`，也叫电压。",
        "`U_AB=W_AB/q`，电场力做功与电荷量之比。",
        "电势差是标量，有正负；`U_AB=-U_BA`。",
        "电势差与零电势点的选择无关。"
      ],
      formula: {
        latex: "U_{AB} = \\varphi_A - \\varphi_B = \\frac{W_{AB}}{q}",
        note: "U_AB = −U_BA；与零电势点选择无关。"
      },
      symbols: [
        ["U_AB", "A、B 间电势差", "V"],
        ["φ_A", "A 点电势", "V"],
        ["φ_B", "B 点电势", "V"],
        ["W_AB", "电场力做功", "J"]
      ],
      conditions: [
        "电势差与零电势点选择无关。",
        "U_AB = −U_BA。"
      ],
      mnemonic: "电势差就是电压，A 减 B，做功除电荷。",
      visual: "equipotential",
      quiz: [
        {
          type: "choice",
          q: "电势差 U_AB 等于？",
          options: ["φ_A − φ_B", "φ_B − φ_A", "φ_A + φ_B", "φ_A φ_B"],
          answer: "φ_A − φ_B",
          why: "U_AB 等于 A 点电势减 B 点电势。"
        },
        {
          type: "choice",
          q: "U_AB 与 U_BA 的关系？",
          options: ["U_AB = −U_BA", "相等", "互为倒数", "无关"],
          answer: "U_AB = −U_BA",
          why: "交换起点和终点，电势差变号。"
        },
        {
          type: "choice",
          q: "电势差与零电势点的选择？",
          options: ["无关", "有关", "必须选零点", "无法确定"],
          answer: "无关",
          why: "电势差是两点电势之差，与零电势点选择无关。"
        }
      ],
      source: "人教版必修第三册 P31-34"
    },
    {
      id: "b3-e-u-d",
      title: "电势差与电场强度的关系",
      subtitle: "E = U/d",
      badge: "公式",
      scene: "平行板电容器之间，电势差越大、距离越小，电场越强。",
      sceneEmoji: "📏",
      explain: [
        "匀强电场中，`E=U/d`。",
        "d 是沿电场方向两点间的距离。",
        "电势差越大，电场越强；距离越大，电场越弱。",
        "只适用于匀强电场。"
      ],
      formula: {
        latex: "E = \\frac{U}{d}",
        note: "d 是沿电场方向的距离；只适用于匀强电场。"
      },
      symbols: [
        ["E", "电场强度", "V/m"],
        ["U", "电势差", "V"],
        ["d", "沿电场方向的距离", "m"]
      ],
      conditions: [
        "匀强电场。",
        "d 必须是沿电场方向的距离。"
      ],
      mnemonic: "匀强电场，E 等于 U 除 d。",
      visual: "capacitor",
      quiz: [
        {
          type: "choice",
          q: "匀强电场中 E 等于？",
          options: ["U/d", "Ud", "d/U", "U/d²"],
          answer: "U/d",
          why: "匀强电场中 E=U/d。"
        },
        {
          type: "choice",
          q: "公式 E=U/d 中的 d 指？",
          options: ["沿电场方向的距离", "任意距离", "板长", "半径"],
          answer: "沿电场方向的距离",
          why: "d 必须是沿电场方向两点间的距离。"
        },
        {
          type: "choice",
          q: "E=U/d 适用于？",
          options: ["匀强电场", "点电荷电场", "任意电场", "磁场"],
          answer: "匀强电场",
          why: "E=U/d 只适用于匀强电场。"
        }
      ],
      source: "人教版必修第三册 P35-37"
    },
    {
      id: "b3-capacitor",
      title: "电容器与电容",
      subtitle: "C = Q/U",
      badge: "公式",
      scene: "两块平行金属板，中间绝缘，能储存电荷。",
      sceneEmoji: "🔋",
      explain: [
        "电容器：两个彼此绝缘又互相靠近的导体，可以储存电荷。",
        "电容 `C=Q/U`，表示电容器容纳电荷的本领。",
        "单位法拉（F），1 F=1 C/V。",
        "电容由电容器本身决定，与 Q、U 无关。"
      ],
      formula: {
        latex: "C = \\frac{Q}{U}",
        note: "电容由电容器本身决定，与 Q、U 无关。"
      },
      symbols: [
        ["C", "电容", "F"],
        ["Q", "一个极板的电荷量", "C"],
        ["U", "两极板间电势差", "V"]
      ],
      conditions: [
        "C 由电容器本身决定。",
        "Q 是一个极板所带电荷量的绝对值。"
      ],
      mnemonic: "电容等于电荷除电压，由电容器本身决定。",
      visual: "capacitor",
      quiz: [
        {
          type: "choice",
          q: "电容的定义式是？",
          options: ["C=Q/U", "C=U/Q", "C=QU", "C=Q/U²"],
          answer: "C=Q/U",
          why: "电容等于一个极板电荷量与两极板电势差的比值。"
        },
        {
          type: "choice",
          q: "电容的单位是？",
          options: ["法拉", "伏特", "库仑", "欧姆"],
          answer: "法拉",
          why: "电容的单位是法拉，1 F=1 C/V。"
        },
        {
          type: "choice",
          q: "电容由什么决定？",
          options: ["电容器本身", "电荷量", "电压", "电流"],
          answer: "电容器本身",
          why: "电容由电容器的结构、介质等本身因素决定，与 Q、U 无关。"
        }
      ],
      source: "人教版必修第三册 P38-43"
    },
    {
      id: "b3-parallel-capacitor",
      title: "平行板电容器",
      subtitle: "C = εS/(4πkd)",
      badge: "公式",
      scene: "两块平行金属板，正对面积越大、距离越小，电容越大。",
      sceneEmoji: "🧇",
      explain: [
        "平行板电容器电容 `C=εS/(4πkd)`。",
        "S 是正对面积，d 是板间距离，ε 是介电常数。",
        "正对面积越大、距离越小、介电常数越大，电容越大。",
        "插入电介质会增大电容。"
      ],
      formula: {
        latex: "C = \\frac{\\varepsilon S}{4\\pi k d}",
        note: "S 是正对面积，d 是板间距离，ε 是介电常数。"
      },
      symbols: [
        ["C", "电容", "F"],
        ["ε", "介电常数", "F/m"],
        ["S", "正对面积", "m²"],
        ["d", "板间距离", "m"]
      ],
      conditions: [
        "平行板电容器。",
        "S 是两极板正对面积。"
      ],
      mnemonic: "面积大、距离小、介质好，电容大。",
      visual: "capacitor",
      quiz: [
        {
          type: "choice",
          q: "平行板电容器，正对面积越大，电容？",
          options: ["越大", "越小", "不变", "无法确定"],
          answer: "越大",
          why: "C 与正对面积 S 成正比。"
        },
        {
          type: "choice",
          q: "板间距离越大，电容？",
          options: ["越大", "越小", "不变", "先大后小"],
          answer: "越小",
          why: "C 与板间距离 d 成反比。"
        },
        {
          type: "choice",
          q: "插入电介质，电容通常？",
          options: ["增大", "减小", "不变", "变为零"],
          answer: "增大",
          why: "介电常数变大，电容增大。"
        }
      ],
      source: "人教版必修第三册 P38-43"
    },
    {
      id: "b3-charge-discharge",
      title: "电容器的充放电",
      subtitle: "充电储电荷，放电放电荷",
      badge: "概念",
      scene: "给电容器接电源，极板带电；断开电源接用电器，电容器放电。",
      sceneEmoji: "⚡",
      explain: [
        "充电：电源使两极板带等量异种电荷，电容器储存电场能。",
        "放电：两极板电荷中和，电场能转化为其他形式能。",
        "充电时电流逐渐减小到零；放电时电流也逐渐减小。",
        "电容器在电路中“通交流、隔直流”。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "充电时极板带等量异种电荷。",
        "放电时电场能转化为其他形式能。"
      ],
      mnemonic: "充电储电荷，放电放能量；直流隔断，交流通过。",
      visual: "capacitor",
      quiz: [
        {
          type: "choice",
          q: "电容器充电时，极板带？",
          options: ["等量异种电荷", "等量同种电荷", "不带电", "只有正电荷"],
          answer: "等量异种电荷",
          why: "充电时两极板带等量异种电荷。"
        },
        {
          type: "choice",
          q: "电容器放电时，电场能转化为？",
          options: ["其他形式能", "电荷", "质量", "重力"],
          answer: "其他形式能",
          why: "放电时电场能转化为其他形式的能。"
        },
        {
          type: "choice",
          q: "电容器对直流电？",
          options: ["隔断", "通过", "放大", "不变"],
          answer: "隔断",
          why: "电容器“通交流、隔直流”。"
        }
      ],
      source: "人教版必修第三册 P38-43"
    },
    {
      id: "b3-accelerate",
      title: "带电粒子在电场中的加速",
      subtitle: "qU = ½mv²",
      badge: "公式",
      scene: "电子在加速电场中从静止加速，电场力做正功，动能增加。",
      sceneEmoji: "🚀",
      explain: [
        "带电粒子在电场中加速，电场力做功 `W=qU`。",
        "由动能定理 `qU=½mv²`。",
        "从静止开始：`v=sqrt(2qU/m)`。",
        "适用于初速度为零或初末速度已知的情况。"
      ],
      formula: {
        latex: "qU = \\frac{1}{2}mv^2",
        note: "从静止加速时 v=√(2qU/m)。"
      },
      symbols: [
        ["q", "电荷量", "C"],
        ["U", "加速电压", "V"],
        ["m", "质量", "kg"],
        ["v", "末速度", "m/s"]
      ],
      conditions: [
        "电场力做正功，粒子加速。",
        "通常忽略重力（带电粒子如电子、质子）。"
      ],
      mnemonic: "电场加速，qU 变动能。",
      visual: "particle-accelerate",
      quiz: [
        {
          type: "choice",
          q: "带电粒子从静止加速，qU 等于？",
          options: ["½mv²", "mv", "mgh", "Fv"],
          answer: "½mv²",
          why: "电场力做功等于动能增加，qU=½mv²。"
        },
        {
          type: "choice",
          q: "从静止加速，末速度 v 等于？",
          options: ["√(2qU/m)", "2qU/m", "qU/m", "√(qU/m)"],
          answer: "√(2qU/m)",
          why: "由 qU=½mv² 得 v=√(2qU/m)。"
        },
        {
          type: "choice",
          q: "加速电压越大，末速度？",
          options: ["越大", "越小", "不变", "先大后小"],
          answer: "越大",
          why: "v 与 √U 成正比，电压越大末速度越大。"
        }
      ],
      source: "人教版必修第三册 P44-51"
    },
    {
      id: "b3-deflect",
      title: "带电粒子在电场中的偏转",
      subtitle: "像平抛一样，水平匀速、竖直加速",
      badge: "公式",
      scene: "电子水平进入平行板电场，一边前进一边偏转，轨迹是抛物线。",
      sceneEmoji: "🎯",
      explain: [
        "水平方向：匀速直线运动，`L=v0t`。",
        "竖直方向：初速度为 0 的匀加速运动，`a=qU/(md)`。",
        "偏转位移 `y=½at²=qUL²/(2mdv0²)`。",
        "偏转角 `tanθ=vy/v0=qUL/(mdv0²)`。"
      ],
      formula: {
        latex: "\\begin{aligned} t &= \\frac{L}{v_0} \\\\ a &= \\frac{qU}{md} \\\\ y &= \\frac{qUL^2}{2mdv_0^2} \\\\ \\tan\\theta &= \\frac{qUL}{mdv_0^2} \\end{aligned}",
        note: "水平匀速、竖直匀加速；L 是板长，d 是板间距。"
      },
      symbols: [
        ["L", "板长", "m"],
        ["d", "板间距", "m"],
        ["U", "偏转电压", "V"],
        ["v₀", "初速度", "m/s"],
        ["y", "偏转位移", "m"],
        ["θ", "偏转角", "°"]
      ],
      conditions: [
        "粒子垂直电场方向进入匀强电场。",
        "忽略重力；水平方向匀速，竖直方向匀加速。"
      ],
      mnemonic: "水平匀速，竖直加速；偏转像平抛。",
      visual: "particle-deflect",
      quiz: [
        {
          type: "choice",
          q: "带电粒子在偏转电场中，水平方向做什么运动？",
          options: ["匀速直线运动", "自由落体", "匀加速", "圆周运动"],
          answer: "匀速直线运动",
          why: "水平方向不受力，做匀速直线运动。"
        },
        {
          type: "choice",
          q: "偏转位移 y 等于？",
          options: ["qUL²/(2mdv0²)", "qUL/(mdv0²)", "½qU", "L/v0"],
          answer: "qUL²/(2mdv0²)",
          why: "y=½at²，代入 a=qU/(md)、t=L/v0 得到。"
        },
        {
          type: "choice",
          q: "偏转角 tanθ 等于？",
          options: ["qUL/(mdv0²)", "qUL²/(2mdv0²)", "L/v0", "qU/md"],
          answer: "qUL/(mdv0²)",
          why: "tanθ=vy/v0=qUL/(mdv0²)。"
        }
      ],
      source: "人教版必修第三册 P44-51"
    },
    {
      id: "b3-deflect-conclusion",
      title: "偏转的推论",
      subtitle: "速度反向延长线过板长中点",
      badge: "公式",
      scene: "电子飞出偏转电场后，速度方向的反向延长线好像从板长中点射出。",
      sceneEmoji: "📐",
      explain: [
        "偏转位移 y，偏转角 θ。",
        "速度反向延长线过水平位移的中点。",
        "`tanθ=2y/L`。",
        "这个推论可快速判断粒子从哪“射出”。"
      ],
      formula: {
        latex: "\\tan\\theta = \\frac{2y}{L}",
        note: "速度反向延长线过板长中点。"
      },
      symbols: [
        ["θ", "偏转角", "°"],
        ["y", "偏转位移", "m"],
        ["L", "板长", "m"]
      ],
      conditions: [
        "粒子垂直进入匀强偏转电场。",
        "从板间飞出时适用。"
      ],
      mnemonic: "速度反向延长，过板长中点。",
      visual: "particle-deflect",
      quiz: [
        {
          type: "choice",
          q: "偏转推论 tanθ 等于？",
          options: ["2y/L", "y/L", "L/2y", "2L/y"],
          answer: "2y/L",
          why: "速度反向延长线过板长中点，所以 tanθ=2y/L。"
        },
        {
          type: "choice",
          q: "速度反向延长线过哪里？",
          options: ["板长中点", "板长起点", "板长终点", "无穷远"],
          answer: "板长中点",
          why: "这是带电粒子偏转的重要推论。"
        },
        {
          type: "choice",
          q: "这个推论适用于？",
          options: ["垂直进入匀强偏转电场", "任意电场", "磁场", "重力场"],
          answer: "垂直进入匀强偏转电场",
          why: "推论基于水平匀速、竖直匀加速的偏转模型。"
        }
      ],
      source: "人教版必修第三册 P44-51"
    },
    {
      id: "b3-electric-energy",
      title: "电场中的功能关系",
      subtitle: "电场力做功等于电势能减少",
      badge: "方法",
      scene: "电荷在电场中运动，动能、电势能相互转化。",
      sceneEmoji: "🔁",
      explain: [
        "电场力做正功，电势能减少；做负功，电势能增加。",
        "`W_E=-ΔEp`（W_E 是电场力做功）。",
        "只有电场力做功时，动能和电势能之和守恒。",
        "有重力时，机械能与电势能之和守恒。"
      ],
      formula: {
        latex: "W_E = -\\Delta E_p",
        note: "W_E 是电场力做的功；电场力做正功，电势能减少。"
      },
      symbols: [
        ["W_E", "电场力做功", "J"],
        ["ΔE_p", "电势能变化", "J"]
      ],
      conditions: [
        "电场力做正功，电势能减少。",
        "只有电场力做功时，动能与电势能之和守恒。"
      ],
      mnemonic: "电场力做正功，电势能减少。",
      visual: "energy-electric",
      quiz: [
        {
          type: "choice",
          q: "电场力做正功时，电势能？",
          options: ["减少", "增加", "不变", "先增后减"],
          answer: "减少",
          why: "W_E=-ΔEp，电场力做正功，电势能减少。"
        },
        {
          type: "choice",
          q: "只有电场力做功时，什么守恒？",
          options: ["动能与电势能之和", "只有动能", "只有电势能", "机械能"],
          answer: "动能与电势能之和",
          why: "只有电场力做功时，动能和电势能相互转化，总和守恒。"
        },
        {
          type: "choice",
          q: "同时有重力和电场力做功时，什么守恒？",
          options: ["机械能与电势能之和", "只有动能", "只有重力势能", "只有电势能"],
          answer: "机械能与电势能之和",
          why: "重力和电场力做功，机械能与电势能之和守恒。"
        }
      ],
      source: "人教版必修第三册 P26-51"
    },
    {
      id: "b3-oscilloscope",
      title: "示波管与电场综合",
      subtitle: "加速、偏转、打在荧光屏上",
      badge: "应用",
      scene: "示波器里的电子束先加速，再偏转，最后打在荧光屏上形成亮点。",
      sceneEmoji: "📺",
      explain: [
        "电子枪加速：`qU1=½mv0²`。",
        "偏转电场：水平匀速、竖直加速，出射有偏转角。",
        "荧光屏上亮点位置由偏转电压决定。",
        "解题分三段：加速 → 偏转 → 匀速直线到屏。"
      ],
      formula: {
        latex: "qU_1 = \\frac{1}{2}mv_0^2",
        note: "先加速，再偏转，最后匀速到屏。"
      },
      symbols: [
        ["U₁", "加速电压", "V"],
        ["v₀", "进入偏转电场的速度", "m/s"],
        ["m", "电子质量", "kg"]
      ],
      conditions: [
        "电子先被加速，再进入偏转电场。",
        "忽略重力；偏转后做匀速直线运动。"
      ],
      mnemonic: "先加速，再偏转，最后直线到屏。",
      visual: "oscilloscope",
      quiz: [
        {
          type: "choice",
          q: "示波管中电子先经过？",
          options: ["加速电场", "偏转电场", "荧光屏", "磁场"],
          answer: "加速电场",
          why: "电子枪先把电子加速，再进入偏转电场。"
        },
        {
          type: "choice",
          q: "电子在偏转电场中做什么运动？",
          options: ["类平抛运动", "匀速圆周运动", "自由落体", "匀减速直线运动"],
          answer: "类平抛运动",
          why: "水平匀速、竖直匀加速，类似平抛运动。"
        },
        {
          type: "choice",
          q: "荧光屏上亮点位置由什么决定？",
          options: ["偏转电压", "电子质量", "重力", "时间"],
          answer: "偏转电压",
          why: "偏转电压越大，偏转位移越大，亮点位置改变。"
        }
      ],
      source: "人教版必修第三册 P44-51"
    }
  ]
};