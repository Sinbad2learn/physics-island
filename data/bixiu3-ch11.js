window.PHYSICS_BOOK3_CH11 = {
  id: "b3ch11",
  number: "第十一章",
  title: "电路及其应用",
  blurb: "电流、电阻、串并联、电表改装和实验电路。",
  color: "sky",
  cards: [
    {
      id: "b3-current",
      title: "电源和电流",
      subtitle: "电荷的定向移动形成电流",
      badge: "公式",
      scene: "电池让灯泡持续发光，导线里的电荷在定向移动。",
      sceneEmoji: "🔋",
      explain: [
        "电荷的定向移动形成**电流**。",
        "电源的作用是维持两极间的电势差，使电路中持续有电流。",
        "电流方向规定为**正电荷定向移动的方向**；负电荷定向移动方向与电流方向相反。",
        "`I=q/t`，单位安培（A），1 A=1 C/s。"
      ],
      formula: {
        latex: "I = \\frac{q}{t}",
        note: "q 是通过横截面的电荷量，t 是时间。"
      },
      symbols: [
        ["I", "电流", "A"],
        ["q", "电荷量", "C"],
        ["t", "时间", "s"]
      ],
      conditions: [
        "电流方向为正电荷定向移动方向。",
        "电源维持电势差，形成持续电流。"
      ],
      mnemonic: "电流等于电荷除时间，方向跟正电荷走。",
      visual: "circuit",
      quiz: [
        {
          type: "choice",
          q: "电流的方向规定为？",
          options: ["正电荷定向移动方向", "负电荷定向移动方向", "电子运动方向", "电场方向"],
          answer: "正电荷定向移动方向",
          why: "电流方向规定为正电荷定向移动的方向。"
        },
        {
          type: "choice",
          q: "电流的定义式是？",
          options: ["I=q/t", "I=t/q", "I=qt", "I=q/t²"],
          answer: "I=q/t",
          why: "电流等于通过横截面的电荷量除以时间。"
        },
        {
          type: "choice",
          q: "电源的作用是？",
          options: ["维持电势差", "产生电荷", "消耗电荷", "产生质量"],
          answer: "维持电势差",
          why: "电源维持两极间的电势差，使电路中持续有电流。"
        }
      ],
      source: "人教版必修第三册 P53-56"
    },
    {
      id: "b3-current-micro",
      title: "电流的微观表达式",
      subtitle: "I = nqSv",
      badge: "公式",
      scene: "水管越粗、水流越快，单位时间流过的水越多；导线里的电荷也一样。",
      sceneEmoji: "🚿",
      explain: [
        "`I=nqSv`，n 是单位体积内的自由电荷数。",
        "q 是每个自由电荷的电荷量，S 是导线横截面积。",
        "v 是自由电荷定向移动的平均速率。",
        "导线越粗、电荷密度越大、定向移动越快，电流越大。"
      ],
      formula: {
        latex: "I = nqSv",
        note: "n 是自由电荷数密度，v 是定向移动速率。"
      },
      symbols: [
        ["I", "电流", "A"],
        ["n", "自由电荷数密度", "个/m³"],
        ["q", "每个电荷的电荷量", "C"],
        ["S", "横截面积", "m²"],
        ["v", "定向移动速率", "m/s"]
      ],
      conditions: [
        "适用于金属导体等载流子定向移动的情况。",
        "v 是定向移动速率，不是热运动速率。"
      ],
      mnemonic: "电流等于 n q S v，导线越粗电流越大。",
      visual: "micro-current",
      quiz: [
        {
          type: "choice",
          q: "电流的微观表达式是？",
          options: ["I=nqSv", "I=nqS/v", "I=nqv/S", "I=qSv/n"],
          answer: "I=nqSv",
          why: "电流的微观表达式为 I=nqSv。"
        },
        {
          type: "choice",
          q: "导线横截面积越大，电流？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "I=nqSv，S 越大，电流越大。"
        },
        {
          type: "choice",
          q: "v 表示？",
          options: ["自由电荷定向移动速率", "热运动速率", "光速", "电场传播速度"],
          answer: "自由电荷定向移动速率",
          why: "v 是自由电荷定向移动的平均速率。"
        }
      ],
      source: "人教版必修第三册 P53-56"
    },
    {
      id: "b3-resistance",
      title: "电阻",
      subtitle: "R = U/I",
      badge: "公式",
      scene: "不同导体对电流的阻碍作用不同，电阻大的导体电流小。",
      sceneEmoji: "🚧",
      explain: [
        "电阻 `R=U/I`，表示导体对电流的阻碍作用。",
        "单位欧姆（Ω），1 Ω=1 V/A。",
        "电阻是导体本身的性质，与 U、I 无关。",
        "伏安特性曲线可以描述导体的 U-I 关系。"
      ],
      formula: {
        latex: "R = \\frac{U}{I}",
        note: "R 由导体本身决定，与 U、I 无关。"
      },
      symbols: [
        ["R", "电阻", "Ω"],
        ["U", "电压", "V"],
        ["I", "电流", "A"]
      ],
      conditions: [
        "R 是导体本身的性质。",
        "欧姆定律适用于金属、电解液等线性导体。"
      ],
      mnemonic: "电阻等于电压除电流，由导体本身决定。",
      visual: "resistor",
      quiz: [
        {
          type: "choice",
          q: "电阻的定义式是？",
          options: ["R=U/I", "R=I/U", "R=UI", "R=U/I²"],
          answer: "R=U/I",
          why: "电阻等于电压与电流的比值。"
        },
        {
          type: "choice",
          q: "电阻的单位是？",
          options: ["欧姆", "安培", "伏特", "瓦特"],
          answer: "欧姆",
          why: "电阻的单位是欧姆（Ω）。"
        },
        {
          type: "choice",
          q: "电阻由什么决定？",
          options: ["导体本身", "电压", "电流", "时间"],
          answer: "导体本身",
          why: "电阻是导体本身的性质，与电压、电流无关。"
        }
      ],
      source: "人教版必修第三册 P57-61"
    },
    {
      id: "b3-resistivity",
      title: "电阻定律",
      subtitle: "R = ρl/S",
      badge: "公式",
      scene: "长导线电阻大，粗导线电阻小；不同材料电阻也不同。",
      sceneEmoji: "🧵",
      explain: [
        "`R=ρl/S`，ρ 是电阻率，l 是长度，S 是横截面积。",
        "电阻与长度成正比，与横截面积成反比。",
        "电阻率 ρ 与材料和温度有关。",
        "金属的电阻率随温度升高而增大。"
      ],
      formula: {
        latex: "R = \\rho\\frac{l}{S}",
        note: "ρ 是电阻率，与材料和温度有关。"
      },
      symbols: [
        ["R", "电阻", "Ω"],
        ["ρ", "电阻率", "Ω·m"],
        ["l", "导体长度", "m"],
        ["S", "横截面积", "m²"]
      ],
      conditions: [
        "适用于均匀导体。",
        "ρ 与材料、温度有关。"
      ],
      mnemonic: "越长越电阻大，越粗越电阻小。",
      visual: "resistor",
      quiz: [
        {
          type: "choice",
          q: "电阻定律的表达式是？",
          options: ["R=ρl/S", "R=ρS/l", "R=l/(ρS)", "R=ρlS"],
          answer: "R=ρl/S",
          why: "电阻与长度成正比、与横截面积成反比。"
        },
        {
          type: "choice",
          q: "导体越长，电阻？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "R 与长度 l 成正比。"
        },
        {
          type: "choice",
          q: "金属的电阻率随温度升高通常？",
          options: ["增大", "减小", "不变", "变为零"],
          answer: "增大",
          why: "金属的电阻率随温度升高而增大。"
        }
      ],
      source: "人教版必修第三册 P57-61"
    },
    {
      id: "b3-resistivity-experiment",
      title: "实验：测量电阻率",
      subtitle: "ρ = RS/l",
      badge: "实验",
      scene: "测一段合金丝的长度、直径和电阻，就能算出电阻率。",
      sceneEmoji: "🧪",
      explain: [
        "用刻度尺测长度 l，用螺旋测微器测直径 d。",
        "横截面积 `S=πd²/4`。",
        "用伏安法测电阻 R。",
        "由 `ρ=RS/l` 算出电阻率。"
      ],
      formula: {
        latex: "\\rho = \\frac{RS}{l} = \\frac{\\pi d^2 R}{4l}",
        note: "d 是导线直径，S=πd²/4。"
      },
      symbols: [
        ["ρ", "电阻率", "Ω·m"],
        ["R", "电阻", "Ω"],
        ["S", "横截面积", "m²"],
        ["l", "长度", "m"],
        ["d", "直径", "m"]
      ],
      conditions: [
        "导线粗细均匀。",
        "直径用螺旋测微器测量更准确。"
      ],
      mnemonic: "测长、测径、测电阻，再算 ρ=RS/l。",
      visual: "resistor",
      quiz: [
        {
          type: "choice",
          q: "测电阻率需要测哪些量？",
          options: ["长度、直径、电阻", "质量、速度、时间", "电压、电流、功率", "重力、支持力、摩擦"],
          answer: "长度、直径、电阻",
          why: "由 ρ=RS/l，需要长度、横截面积（直径）和电阻。"
        },
        {
          type: "choice",
          q: "横截面积 S 等于？",
          options: ["πd²/4", "πd/4", "πd²", "2πd"],
          answer: "πd²/4",
          why: "圆截面直径 d，面积 S=πd²/4。"
        },
        {
          type: "choice",
          q: "测直径常用？",
          options: ["螺旋测微器", "天平", "秒表", "弹簧测力计"],
          answer: "螺旋测微器",
          why: "螺旋测微器可以较精确地测量导线直径。"
        }
      ],
      source: "人教版必修第三册 P62-67"
    },
    {
      id: "b3-series",
      title: "串联电路",
      subtitle: "电流相同，电压相加",
      badge: "公式",
      scene: "一串小灯泡首尾相接，一个坏了整串都不亮。",
      sceneEmoji: "🎄",
      explain: [
        "串联电路中，各处的**电流相同**。",
        "总电压等于各部分电压之和：`U=U1+U2+…`。",
        "总电阻等于各电阻之和：`R=R1+R2+…`。",
        "电压分配与电阻成正比：`U1/U2=R1/R2`。"
      ],
      formula: {
        latex: "\\begin{aligned} I &= I_1 = I_2 \\\\ U &= U_1 + U_2 \\\\ R &= R_1 + R_2 \\end{aligned}",
        note: "串联电流相同，电压、电阻相加。"
      },
      symbols: [
        ["I", "电流", "A"],
        ["U", "总电压", "V"],
        ["R", "总电阻", "Ω"]
      ],
      conditions: [
        "串联电路电流处处相同。",
        "电压分配与电阻成正比。"
      ],
      mnemonic: "串联电流一样，电压电阻相加。",
      visual: "series",
      quiz: [
        {
          type: "choice",
          q: "串联电路中，各处电流？",
          options: ["相同", "不同", "越往后越小", "越往后越大"],
          answer: "相同",
          why: "串联电路只有一条路径，电流处处相同。"
        },
        {
          type: "choice",
          q: "串联总电阻等于？",
          options: ["各电阻之和", "各电阻倒数之和", "各电阻之积", "最大电阻"],
          answer: "各电阻之和",
          why: "串联总电阻 R=R1+R2+…。"
        },
        {
          type: "choice",
          q: "串联电路中，电阻越大，分到的电压？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "串联电压分配与电阻成正比。"
        }
      ],
      source: "人教版必修第三册 P68-71"
    },
    {
      id: "b3-parallel",
      title: "并联电路",
      subtitle: "电压相同，电流相加",
      badge: "公式",
      scene: "家里的电器并联，各自独立工作，一个坏了其他还能用。",
      sceneEmoji: "🏠",
      explain: [
        "并联电路中，各支路**电压相同**。",
        "总电流等于各支路电流之和：`I=I1+I2+…`。",
        "总电阻的倒数等于各电阻倒数之和：`1/R=1/R1+1/R2+…`。",
        "电流分配与电阻成反比：`I1/I2=R2/R1`。"
      ],
      formula: {
        latex: "\\begin{aligned} U &= U_1 = U_2 \\\\ I &= I_1 + I_2 \\\\ \\frac{1}{R} &= \\frac{1}{R_1} + \\frac{1}{R_2} \\end{aligned}",
        note: "并联电压相同，电流相加。"
      },
      symbols: [
        ["U", "电压", "V"],
        ["I", "总电流", "A"],
        ["R", "总电阻", "Ω"]
      ],
      conditions: [
        "并联各支路电压相同。",
        "总电阻小于任一支路电阻。"
      ],
      mnemonic: "并联电压一样，电流相加，电阻越并越小。",
      visual: "parallel",
      quiz: [
        {
          type: "choice",
          q: "并联电路中，各支路电压？",
          options: ["相同", "不同", "越往后越小", "越往后越大"],
          answer: "相同",
          why: "并联各支路两端电压相同。"
        },
        {
          type: "choice",
          q: "并联总电阻与任一支路电阻相比？",
          options: ["更小", "更大", "相等", "无法确定"],
          answer: "更小",
          why: "并联相当于增大了横截面积，总电阻小于任一支路电阻。"
        },
        {
          type: "choice",
          q: "并联电路中，电阻越大的支路电流？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "并联电流分配与电阻成反比。"
        }
      ],
      source: "人教版必修第三册 P68-71"
    },
    {
      id: "b3-meter-modification",
      title: "电表的改装",
      subtitle: "小表头改成电压表或电流表",
      badge: "公式",
      scene: "表头只能测很小的电流，加一个电阻就能改成电压表或电流表。",
      sceneEmoji: "🔧",
      explain: [
        "表头有内阻 Rg 和满偏电流 Ig。",
        "改装成电压表：**串联**一个大电阻，分担多余电压。",
        "改装成电流表：**并联**一个小电阻，分流多余电流。",
        "串联电阻 `Rs=U/Ig-Rg`；并联电阻 `Rp=IgRg/(I-Ig)`。"
      ],
      formula: {
        latex: "\\begin{aligned} R_s &= \\frac{U}{I_g} - R_g \\\\ R_p &= \\frac{I_gR_g}{I-I_g} \\end{aligned}",
        note: "电压表串联大电阻，电流表并联小电阻。"
      },
      symbols: [
        ["R_g", "表头内阻", "Ω"],
        ["I_g", "满偏电流", "A"],
        ["R_s", "串联电阻", "Ω"],
        ["R_p", "并联电阻", "Ω"]
      ],
      conditions: [
        "电压表改装：串联分压。",
        "电流表改装：并联分流。"
      ],
      mnemonic: "电压表串大电阻，电流表并小电阻。",
      visual: "meter",
      quiz: [
        {
          type: "choice",
          q: "表头改装成电压表，应？",
          options: ["串联大电阻", "并联大电阻", "串联小电阻", "并联小电阻"],
          answer: "串联大电阻",
          why: "电压表需要串联大电阻分担电压。"
        },
        {
          type: "choice",
          q: "表头改装成电流表，应？",
          options: ["并联小电阻", "串联小电阻", "并联大电阻", "串联大电阻"],
          answer: "并联小电阻",
          why: "电流表需要并联小电阻分流。"
        },
        {
          type: "choice",
          q: "改装成电压表后，量程？",
          options: ["变大", "变小", "不变", "为零"],
          answer: "变大",
          why: "串联电阻后，表头能承受更大的电压。"
        }
      ],
      source: "人教版必修第三册 P68-77"
    },
    {
      id: "b3-multimeter",
      title: "多用电表",
      subtitle: "测电压、电流、电阻",
      badge: "实验",
      scene: "一个表能测电压、电流和电阻，维修电路常用。",
      sceneEmoji: "🧰",
      explain: [
        "多用电表可以测电压、电流和电阻。",
        "测电阻时用欧姆档，内部有电源，红黑表笔接电阻两端。",
        "换欧姆档倍率后要重新**欧姆调零**。",
        "测电阻时不能带电测量；指针偏转太大或太小都要换档。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "测电阻时不能带电。",
        "换欧姆档倍率后重新欧姆调零。"
      ],
      mnemonic: "测电阻先调零，换档要重调；带电不能测。",
      visual: "multimeter",
      quiz: [
        {
          type: "choice",
          q: "多用电表测电阻时，使用哪个档？",
          options: ["欧姆档", "电压档", "电流档", "频率档"],
          answer: "欧姆档",
          why: "测电阻使用欧姆档，内部有电源。"
        },
        {
          type: "choice",
          q: "换欧姆档倍率后，应该？",
          options: ["重新欧姆调零", "直接测量", "换表笔", "关电源"],
          answer: "重新欧姆调零",
          why: "换倍率后内部电路改变，需要重新欧姆调零。"
        },
        {
          type: "choice",
          q: "测电阻时，电路应该？",
          options: ["断电", "通电", "短路", "接电源"],
          answer: "断电",
          why: "测电阻不能带电测量，必须断电。"
        }
      ],
      source: "人教版必修第三册 P72-77"
    },
    {
      id: "b3-volt-ampere",
      title: "伏安法测电阻",
      subtitle: "大内偏大，小外偏小",
      badge: "方法",
      scene: "用电压表和电流表测电阻，接法不同误差不同。",
      sceneEmoji: "📐",
      explain: [
        "伏安法测电阻：`R=U/I`。",
        "电流表内接：电流表分压，测量值偏大，适合大电阻。",
        "电流表外接：电压表分流，测量值偏小，适合小电阻。",
        "口诀：大内偏大，小外偏小。"
      ],
      formula: {
        latex: "R_x = \\frac{U}{I}",
        note: "大电阻用内接，小电阻用外接。"
      },
      symbols: [
        ["R_x", "待测电阻", "Ω"],
        ["U", "电压", "V"],
        ["I", "电流", "A"]
      ],
      conditions: [
        "大电阻用电流表内接。",
        "小电阻用电流表外接。"
      ],
      mnemonic: "大内偏大，小外偏小。",
      visual: "meter",
      quiz: [
        {
          type: "choice",
          q: "伏安法测电阻的原理是？",
          options: ["R=U/I", "R=I/U", "R=UI", "R=U/I²"],
          answer: "R=U/I",
          why: "伏安法通过测电压和电流，用 R=U/I 求电阻。"
        },
        {
          type: "choice",
          q: "大电阻适合用？",
          options: ["电流表内接", "电流表外接", "不用电表", "串联电源"],
          answer: "电流表内接",
          why: "大电阻用内接法，测量值偏大但误差较小。"
        },
        {
          type: "choice",
          q: "小电阻适合用？",
          options: ["电流表外接", "电流表内接", "不用电表", "并联电源"],
          answer: "电流表外接",
          why: "小电阻用外接法，测量值偏小但误差较小。"
        }
      ],
      source: "人教版必修第三册 P62-77"
    },
    {
      id: "b3-rheostat",
      title: "滑动变阻器的接法",
      subtitle: "限流与分压",
      badge: "实验",
      scene: "滑动变阻器既能限流，也能分压，接法不同作用不同。",
      sceneEmoji: "🎛️",
      explain: [
        "限流接法：滑动变阻器与用电器串联，调节电流。",
        "分压接法：滑动变阻器与用电器并联，电压可以从 0 开始调。",
        "需要电压从 0 开始调、或调节范围大时，用分压接法。",
        "限流接法简单、能耗小；分压接法范围大、电路复杂。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "需要从 0 调压时用分压接法。",
        "限流接法不能把电压调到 0。"
      ],
      mnemonic: "要从零调压用分压，否则限流更简单。",
      visual: "rheostat",
      quiz: [
        {
          type: "choice",
          q: "需要电压从 0 开始调节，应使用？",
          options: ["分压接法", "限流接法", "串联接法", "并联电源"],
          answer: "分压接法",
          why: "分压接法可以把用电器电压从 0 开始调节。"
        },
        {
          type: "choice",
          q: "限流接法的滑动变阻器与用电器？",
          options: ["串联", "并联", "混联", "无关"],
          answer: "串联",
          why: "限流接法把滑动变阻器串联在电路中。"
        },
        {
          type: "choice",
          q: "限流接法的优点？",
          options: ["简单、能耗小", "电压可调范围大", "能从 0 调压", "不需要电源"],
          answer: "简单、能耗小",
          why: "限流接法电路简单、能耗较小，但调节范围有限。"
        }
      ],
      source: "人教版必修第三册 P62-77"
    },
    {
      id: "b3-circuit-fault",
      title: "电路故障分析",
      subtitle: "断路还是短路",
      badge: "方法",
      scene: "灯泡不亮，是灯丝断了，还是被导线短接了？",
      sceneEmoji: "🔍",
      explain: [
        "断路：电路某处断开，电流为零，断开处两端有电压。",
        "短路：某元件被导线短接，该元件不工作，电流绕过它。",
        "用电压表测：断路处两端有电压；短路处两端电压为零。",
        "分析时先看电流表/灯泡是否工作，再逐段测电压。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "断路处电流为零，两端可能有电压。",
        "短路处电压为零，电流绕过元件。"
      ],
      mnemonic: "断路有电压，短路无电压。",
      visual: "fault",
      quiz: [
        {
          type: "choice",
          q: "断路时，电路中的电流？",
          options: ["为零", "最大", "不变", "反向"],
          answer: "为零",
          why: "断路处电路断开，电流为零。"
        },
        {
          type: "choice",
          q: "某元件被短路时，它两端的电压？",
          options: ["为零", "最大", "不变", "等于电源电压"],
          answer: "为零",
          why: "短路时导线电阻很小，元件两端电压近似为零。"
        },
        {
          type: "choice",
          q: "用电压表判断断路，通常看？",
          options: ["断路处两端有电压", "断路处电压为零", "电流最大", "电阻为零"],
          answer: "断路处两端有电压",
          why: "断路处两端有电势差，电压表会有示数。"
        }
      ],
      source: "人教版必修第三册 P68-77"
    }
  ]
};