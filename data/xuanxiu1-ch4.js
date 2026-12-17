window.PHYSICS_BOOK4_CH4 = {
  id: "xx1ch4",
  number: "第四章",
  title: "光",
  blurb: "折射、全反射、干涉、衍射、偏振和激光。",
  color: "lav",
  cards: [
    {
      id: "xx1-refraction",
      title: "光的折射",
      subtitle: "从一种介质进入另一种介质",
      badge: "概念",
      scene: "筷子插进水里，看起来像在水面处折断了。",
      sceneEmoji: "🥢",
      explain: [
        "光从一种介质斜射入另一种介质时，传播方向发生改变，叫**光的折射**。",
        "入射光线、折射光线和法线在同一平面内。",
        "入射光线和折射光线分居法线两侧。",
        "光从空气进入水中，折射角小于入射角。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "光斜射入不同介质。",
        "入射光线、折射光线、法线共面。"
      ],
      mnemonic: "斜射入水会拐弯，入射折射分两边。",
      visual: "refraction",
      quiz: [
        {
          type: "choice",
          q: "光的折射发生在？",
          options: ["光从一种介质进入另一种介质", "光在同种介质中", "光遇到镜面", "光通过小孔"],
          answer: "光从一种介质进入另一种介质",
          why: "光从一种介质斜射入另一种介质时，传播方向改变，叫折射。"
        },
        {
          type: "choice",
          q: "光从空气进入水中，折射角与入射角相比？",
          options: ["折射角更小", "折射角更大", "相等", "为零"],
          answer: "折射角更小",
          why: "光从空气进入水中，折射角小于入射角。"
        },
        {
          type: "choice",
          q: "入射光线、折射光线和法线？",
          options: ["在同一平面内", "不在同一平面", "互相平行", "互相垂直"],
          answer: "在同一平面内",
          why: "入射光线、折射光线和法线在同一平面内。"
        }
      ],
      source: "人教版选择性必修第一册 P80-84"
    },
    {
      id: "xx1-refraction-law",
      title: "折射定律",
      subtitle: "n = sin i / sin r",
      badge: "公式",
      scene: "光从空气斜射入玻璃，入射角和折射角满足固定比例。",
      sceneEmoji: "📐",
      explain: [
        "折射定律：`n=sin i/sin r`。",
        "i 是真空（或空气）中的入射角，r 是介质中的折射角。",
        "n 叫折射率，n>1。",
        "光从空气进入介质，折射率越大，光偏折越明显。"
      ],
      formula: {
        latex: "n = \\frac{\\sin i}{\\sin r}",
        note: "i 是真空/空气中的角，r 是介质中的角。"
      },
      symbols: [
        ["n", "折射率", "无单位"],
        ["i", "入射角", "°"],
        ["r", "折射角", "°"]
      ],
      conditions: [
        "光从真空/空气进入介质。",
        "n>1，折射率越大偏折越明显。"
      ],
      mnemonic: "折射率等于入射角正弦除折射角正弦。",
      visual: "refraction",
      quiz: [
        {
          type: "choice",
          q: "折射定律的表达式是？",
          options: ["n=sin i/sin r", "n=sin r/sin i", "n=i/r", "n=ri"],
          answer: "n=sin i/sin r",
          why: "折射率等于入射角正弦与折射角正弦之比。"
        },
        {
          type: "choice",
          q: "折射率 n 通常？",
          options: ["大于 1", "小于 1", "等于 1", "为零"],
          answer: "大于 1",
          why: "光从真空进入介质，折射率大于 1。"
        },
        {
          type: "choice",
          q: "折射率越大，光偏折？",
          options: ["越明显", "越不明显", "不变", "消失"],
          answer: "越明显",
          why: "折射率越大，光进入介质时偏折越明显。"
        }
      ],
      source: "人教版选择性必修第一册 P80-84"
    },
    {
      id: "xx1-refractive-index",
      title: "折射率与光速",
      subtitle: "n = c/v",
      badge: "公式",
      scene: "光在玻璃中比在真空中走得慢，所以折射率大于 1。",
      sceneEmoji: "🐢",
      explain: [
        "`n=c/v`，c 是真空中的光速，v 是介质中的光速。",
        "`c=3.0×10⁸ m/s`。",
        "光从真空进入介质，频率不变，波长变短：`λ=λ0/n`。",
        "折射率越大，光在介质中速度越小。"
      ],
      formula: {
        latex: "n = \\frac{c}{v}",
        note: "c 是真空光速，v 是介质中光速；频率不变。"
      },
      symbols: [
        ["n", "折射率", "无单位"],
        ["c", "真空光速", "m/s"],
        ["v", "介质中光速", "m/s"]
      ],
      conditions: [
        "光从真空进入介质。",
        "频率不变，波长变短。"
      ],
      mnemonic: "折射率等于光速比，介质中光速变小。",
      visual: "refraction",
      quiz: [
        {
          type: "choice",
          q: "折射率与光速的关系是？",
          options: ["n=c/v", "n=v/c", "n=cv", "n=c/v²"],
          answer: "n=c/v",
          why: "折射率等于真空光速与介质中光速之比。"
        },
        {
          type: "choice",
          q: "光进入介质后，频率？",
          options: ["不变", "变大", "变小", "为零"],
          answer: "不变",
          why: "光从一种介质进入另一种介质，频率不变。"
        },
        {
          type: "choice",
          q: "光进入介质后，波长？",
          options: ["变短", "变长", "不变", "为零"],
          answer: "变短",
          why: "频率不变、波速变小，所以波长变短。"
        }
      ],
      source: "人教版选择性必修第一册 P80-84"
    },
    {
      id: "xx1-total-reflection",
      title: "全反射",
      subtitle: "光全部返回原介质",
      badge: "概念",
      scene: "光从水中射向空气，角度很大时，水面像镜子一样反光。",
      sceneEmoji: "🪞",
      explain: [
        "光从**光密介质**射入**光疏介质**时，入射角增大到某一角度，折射光完全消失，只剩反射光，叫**全反射**。",
        "条件一：光从光密介质射入光疏介质。",
        "条件二：入射角大于或等于临界角。",
        "全反射时，反射光能量最强。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "光密→光疏。",
        "入射角 ≥ 临界角。"
      ],
      mnemonic: "密到疏，角度够大，光全反回来。",
      visual: "total-reflection",
      quiz: [
        {
          type: "choice",
          q: "全反射发生在光从？",
          options: ["光密介质射入光疏介质", "光疏介质射入光密介质", "真空射入介质", "同种介质"],
          answer: "光密介质射入光疏介质",
          why: "全反射条件是光从光密介质射入光疏介质。"
        },
        {
          type: "choice",
          q: "全反射的第二个条件是？",
          options: ["入射角大于或等于临界角", "入射角小于临界角", "折射角为 0", "光速最大"],
          answer: "入射角大于或等于临界角",
          why: "入射角大于或等于临界角时，发生全反射。"
        },
        {
          type: "choice",
          q: "全反射时，折射光？",
          options: ["完全消失", "最强", "不变", "分成两束"],
          answer: "完全消失",
          why: "全反射时没有折射光，只有反射光。"
        }
      ],
      source: "人教版选择性必修第一册 P85-89"
    },
    {
      id: "xx1-critical-angle",
      title: "临界角",
      subtitle: "sin C = 1/n",
      badge: "公式",
      scene: "光从水射向空气，入射角大到某个角度，折射光刚好贴着水面。",
      sceneEmoji: "📐",
      explain: [
        "折射角等于 90° 时的入射角叫**临界角 C**。",
        "`sin C=1/n`。",
        "折射率越大，临界角越小，越容易发生全反射。",
        "只有光从光密介质射入光疏介质，才有临界角。"
      ],
      formula: {
        latex: "\\sin C = \\frac{1}{n}",
        note: "C 是临界角，n 是光密介质的折射率。"
      },
      symbols: [
        ["C", "临界角", "°"],
        ["n", "折射率", "无单位"]
      ],
      conditions: [
        "光从光密介质射入光疏介质。",
        "折射角等于 90°。"
      ],
      mnemonic: "临界角正弦等于 1/n。",
      visual: "total-reflection",
      quiz: [
        {
          type: "choice",
          q: "临界角 C 满足？",
          options: ["sin C=1/n", "sin C=n", "cos C=1/n", "tan C=1/n"],
          answer: "sin C=1/n",
          why: "临界角满足 sin C=1/n。"
        },
        {
          type: "choice",
          q: "折射率越大，临界角？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "sin C=1/n，n 越大，C 越小。"
        },
        {
          type: "choice",
          q: "临界角只存在于？",
          options: ["光密射入光疏", "光疏射入光密", "同种介质", "真空中"],
          answer: "光密射入光疏",
          why: "只有光从光密介质射入光疏介质，才可能发生全反射，才有临界角。"
        }
      ],
      source: "人教版选择性必修第一册 P85-89"
    },
    {
      id: "xx1-fiber",
      title: "光导纤维",
      subtitle: "让光在纤维里拐弯",
      badge: "应用",
      scene: "光纤通信靠光在纤维内不断全反射，把信息传得很远。",
      sceneEmoji: "🧵",
      explain: [
        "光导纤维由内芯和外套组成，内芯折射率大于外套。",
        "光在内芯与外套界面不断发生全反射，向前传播。",
        "光纤通信容量大、衰减小、抗干扰强。",
        "医学上的内窥镜也利用光导纤维。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "内芯折射率大于外套。",
        "光在界面发生全反射。"
      ],
      mnemonic: "内芯密、外套疏，光在里头全反射。",
      visual: "fiber",
      quiz: [
        {
          type: "choice",
          q: "光导纤维利用了什么？",
          options: ["全反射", "折射", "衍射", "干涉"],
          answer: "全反射",
          why: "光在光纤内芯与外套界面不断全反射，向前传播。"
        },
        {
          type: "choice",
          q: "光纤内芯的折射率与外套相比？",
          options: ["更大", "更小", "相等", "为零"],
          answer: "更大",
          why: "内芯是光密介质，折射率大于外套，才能发生全反射。"
        },
        {
          type: "choice",
          q: "光纤通信的优点不包括？",
          options: ["容易漏光", "容量大", "衰减小", "抗干扰强"],
          answer: "容易漏光",
          why: "光纤靠全反射传光，不容易漏光。"
        }
      ],
      source: "人教版选择性必修第一册 P85-89"
    },
    {
      id: "xx1-interference",
      title: "光的干涉",
      subtitle: "两列相干光叠加",
      badge: "概念",
      scene: "肥皂泡表面出现彩色条纹，是光的干涉。",
      sceneEmoji: "🫧",
      explain: [
        "两列频率相同、相位差恒定、振动方向相同的光叠加，形成**稳定的干涉图样**。",
        "干涉图样中出现明暗相间的条纹。",
        "明条纹是振动加强，暗条纹是振动减弱。",
        "相干光源很难获得，通常用同一光源分成两束。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "两列光频率相同、相位差恒定。",
        "振动方向相同。"
      ],
      mnemonic: "同频率、恒相差，光也能干涉出明暗条纹。",
      visual: "double-slit",
      quiz: [
        {
          type: "choice",
          q: "光的干涉条件是？",
          options: ["频率相同、相位差恒定", "频率不同", "振幅相同", "波长相同"],
          answer: "频率相同、相位差恒定",
          why: "两列光频率相同、相位差恒定、振动方向相同，才能形成稳定干涉。"
        },
        {
          type: "choice",
          q: "干涉图样是？",
          options: ["明暗相间条纹", "一条亮线", "彩色圆环", "均匀一片"],
          answer: "明暗相间条纹",
          why: "光的干涉图样是明暗相间的条纹。"
        },
        {
          type: "choice",
          q: "明条纹处，两列光？",
          options: ["振动加强", "振动减弱", "完全抵消", "没有光"],
          answer: "振动加强",
          why: "明条纹是两列光振动加强的结果。"
        }
      ],
      source: "人教版选择性必修第一册 P90-94"
    },
    {
      id: "xx1-double-slit",
      title: "双缝干涉条纹间距",
      subtitle: "Δx = Lλ/d",
      badge: "公式",
      scene: "双缝干涉实验中，条纹间距和波长、缝屏距离、缝间距有关。",
      sceneEmoji: "📏",
      explain: [
        "`Δx=Lλ/d`。",
        "L 是双缝到屏的距离，d 是双缝间距，λ 是光的波长。",
        "波长越长，条纹间距越大。",
        "缝屏距离越大、缝间距越小，条纹间距越大。"
      ],
      formula: {
        latex: "\\Delta x = \\frac{L\\lambda}{d}",
        note: "L 是缝屏距离，d 是双缝间距，λ 是波长。"
      },
      symbols: [
        ["Δx", "条纹间距", "m"],
        ["L", "缝屏距离", "m"],
        ["λ", "波长", "m"],
        ["d", "双缝间距", "m"]
      ],
      conditions: [
        "双缝干涉。",
        "L≫d，满足近轴条件。"
      ],
      mnemonic: "条纹间距等于 L 乘波长除 d。",
      visual: "double-slit",
      quiz: [
        {
          type: "choice",
          q: "双缝干涉条纹间距公式是？",
          options: ["Δx=Lλ/d", "Δx=Ld/λ", "Δx=λd/L", "Δx=L/(λd)"],
          answer: "Δx=Lλ/d",
          why: "条纹间距 Δx=Lλ/d。"
        },
        {
          type: "choice",
          q: "波长越长，条纹间距？",
          options: ["越大", "越小", "不变", "为零"],
          answer: "越大",
          why: "Δx 与 λ 成正比，波长越长条纹间距越大。"
        },
        {
          type: "choice",
          q: "双缝间距越大，条纹间距？",
          options: ["越小", "越大", "不变", "为零"],
          answer: "越小",
          why: "Δx 与 d 成反比，缝间距越大条纹间距越小。"
        }
      ],
      source: "人教版选择性必修第一册 P90-94"
    },
    {
      id: "xx1-double-slit-experiment",
      title: "实验：用双缝干涉测波长",
      subtitle: "λ = dΔx/L",
      badge: "实验",
      scene: "测出条纹间距、缝屏距离和缝间距，就能算出光的波长。",
      sceneEmoji: "🧪",
      explain: [
        "由 `Δx=Lλ/d` 得 `λ=dΔx/L`。",
        "用测量头测多条条纹的总间距，再除以条纹数，求 Δx。",
        "测 L 和 d，代入公式求波长。",
        "测多条条纹可以减小误差。"
      ],
      formula: {
        latex: "\\lambda = \\frac{d\\Delta x}{L}",
        note: "测多条条纹总间距再除以间隔数，求 Δx。"
      },
      symbols: [
        ["λ", "波长", "m"],
        ["d", "双缝间距", "m"],
        ["Δx", "条纹间距", "m"],
        ["L", "缝屏距离", "m"]
      ],
      conditions: [
        "双缝干涉。",
        "测多条条纹取平均。"
      ],
      mnemonic: "测间距、测距离，波长等于 dΔx 除 L。",
      visual: "double-slit",
      quiz: [
        {
          type: "choice",
          q: "双缝干涉测波长的公式是？",
          options: ["λ=dΔx/L", "λ=LΔx/d", "λ=dL/Δx", "λ=Δx/(dL)"],
          answer: "λ=dΔx/L",
          why: "由 Δx=Lλ/d 变形得 λ=dΔx/L。"
        },
        {
          type: "choice",
          q: "测条纹间距时，通常？",
          options: ["测多条条纹总间距再平均", "只测一条", "测缝间距", "测光速"],
          answer: "测多条条纹总间距再平均",
          why: "测多条条纹总间距再除以间隔数，可减小误差。"
        },
        {
          type: "choice",
          q: "L 表示？",
          options: ["缝屏距离", "双缝间距", "波长", "条纹间距"],
          answer: "缝屏距离",
          why: "L 是双缝到屏的距离。"
        }
      ],
      source: "人教版选择性必修第一册 P95-97"
    },
    {
      id: "xx1-thin-film",
      title: "薄膜干涉",
      subtitle: "前后表面反射光叠加",
      badge: "概念",
      scene: "肥皂泡、油膜在阳光下出现彩色条纹。",
      sceneEmoji: "🫧",
      explain: [
        "薄膜前后两个表面反射的光叠加，形成干涉。",
        "薄膜厚度不同，光程差不同，出现明暗或彩色条纹。",
        "增透膜利用薄膜干涉，减少反射、增加透射。",
        "检查平面平整度也利用薄膜干涉。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "薄膜前后表面反射光叠加。",
        "薄膜厚度与波长有关。"
      ],
      mnemonic: "薄膜两表面，反射光叠加出条纹。",
      visual: "thin-film",
      quiz: [
        {
          type: "choice",
          q: "薄膜干涉来自？",
          options: ["前后表面反射光叠加", "光的折射", "光的衍射", "光的偏振"],
          answer: "前后表面反射光叠加",
          why: "薄膜前后两个表面反射的光叠加，形成干涉。"
        },
        {
          type: "choice",
          q: "增透膜利用了什么？",
          options: ["薄膜干涉", "全反射", "衍射", "偏振"],
          answer: "薄膜干涉",
          why: "增透膜利用薄膜干涉，减少反射光，增加透射光。"
        },
        {
          type: "choice",
          q: "肥皂泡彩色条纹是？",
          options: ["薄膜干涉", "色散", "衍射", "偏振"],
          answer: "薄膜干涉",
          why: "肥皂泡表面薄膜前后反射光叠加，形成彩色干涉条纹。"
        }
      ],
      source: "人教版选择性必修第一册 P90-97"
    },
    {
      id: "xx1-diffraction",
      title: "光的衍射",
      subtitle: "光绕过障碍物继续传播",
      badge: "概念",
      scene: "透过狭缝看灯光，会看到明暗相间的条纹。",
      sceneEmoji: "🚪",
      explain: [
        "光绕过障碍物或通过小孔后继续传播，叫**光的衍射**。",
        "明显衍射条件：障碍物或孔的尺寸与光的波长差不多，或比波长小。",
        "单缝衍射图样中央亮纹最宽最亮，两侧条纹较窄较暗。",
        "衍射是波特有的现象。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "障碍物或孔尺寸与波长差不多或更小。",
        "中央亮纹最宽最亮。"
      ],
      mnemonic: "孔小光波长大，衍射明显；中央亮纹最宽。",
      visual: "diffraction-single",
      quiz: [
        {
          type: "choice",
          q: "光的衍射是？",
          options: ["光绕过障碍物继续传播", "光被反射", "光被折射", "光被吸收"],
          answer: "光绕过障碍物继续传播",
          why: "光绕过障碍物或小孔继续传播的现象叫衍射。"
        },
        {
          type: "choice",
          q: "明显衍射的条件是？",
          options: ["障碍物或孔尺寸与波长差不多或更小", "孔很大", "波长很小", "频率很高"],
          answer: "障碍物或孔尺寸与波长差不多或更小",
          why: "障碍物或孔尺寸与波长差不多或更小时，衍射明显。"
        },
        {
          type: "choice",
          q: "单缝衍射图样中，中央亮纹？",
          options: ["最宽最亮", "最窄", "最暗", "没有"],
          answer: "最宽最亮",
          why: "单缝衍射中央亮纹最宽最亮。"
        }
      ],
      source: "人教版选择性必修第一册 P98-101"
    },
    {
      id: "xx1-diffraction-vs-interference",
      title: "单缝衍射与双缝干涉",
      subtitle: "条纹不一样",
      badge: "方法",
      scene: "双缝干涉条纹等间距，单缝衍射中央亮纹特别宽。",
      sceneEmoji: "🔍",
      explain: [
        "双缝干涉：明暗条纹间距基本相等。",
        "单缝衍射：中央亮纹最宽最亮，两侧条纹不等间距。",
        "干涉是两束光叠加，衍射是同一束光绕过障碍物。",
        "两者都是波特有的现象。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "双缝干涉条纹等间距。",
        "单缝衍射中央亮纹最宽。"
      ],
      mnemonic: "双缝等间距，单缝中央宽。",
      visual: "diffraction-single",
      quiz: [
        {
          type: "choice",
          q: "双缝干涉条纹的特点是？",
          options: ["等间距", "中央最宽", "不等间距", "只有一条"],
          answer: "等间距",
          why: "双缝干涉明暗条纹间距基本相等。"
        },
        {
          type: "choice",
          q: "单缝衍射条纹的特点是？",
          options: ["中央亮纹最宽最亮", "等间距", "中央最暗", "没有条纹"],
          answer: "中央亮纹最宽最亮",
          why: "单缝衍射中央亮纹最宽最亮，两侧不等间距。"
        },
        {
          type: "choice",
          q: "干涉和衍射都是？",
          options: ["波特有的现象", "粒子特有的现象", "只有光才有", "只有声波有"],
          answer: "波特有的现象",
          why: "干涉和衍射都是波特有的现象。"
        }
      ],
      source: "人教版选择性必修第一册 P98-101"
    },
    {
      id: "xx1-polarization",
      title: "光的偏振",
      subtitle: "光是横波",
      badge: "概念",
      scene: "戴上偏振太阳镜，水面反光会变暗。",
      sceneEmoji: "🕶️",
      explain: [
        "光的偏振现象说明光是**横波**。",
        "自然光在垂直于传播方向的平面内，各方向振动都有。",
        "偏振片只允许某一方向的光振动通过。",
        "偏振光在摄影、立体电影、防眩光中有应用。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "光波是横波。",
        "偏振片只让特定方向振动通过。"
      ],
      mnemonic: "偏振说明光是横波，偏振片只放一个方向。",
      visual: "polarization",
      quiz: [
        {
          type: "choice",
          q: "光的偏振说明光是什么波？",
          options: ["横波", "纵波", "机械波", "声波"],
          answer: "横波",
          why: "只有横波才有偏振现象，所以光是一种横波。"
        },
        {
          type: "choice",
          q: "偏振片的作用是？",
          options: ["只让特定方向振动通过", "让所有光通过", "改变光速", "产生全反射"],
          answer: "只让特定方向振动通过",
          why: "偏振片只允许某一方向的光振动通过。"
        },
        {
          type: "choice",
          q: "偏振太阳镜可以减少？",
          options: ["水面反光", "光的频率", "光的波长", "光的能量总量"],
          answer: "水面反光",
          why: "水面反光部分偏振，偏振镜可以减弱它。"
        }
      ],
      source: "人教版选择性必修第一册 P102-109"
    },
    {
      id: "xx1-laser",
      title: "激光",
      subtitle: "相干性好的光",
      badge: "应用",
      scene: "激光笔射出的光又细又亮，能射很远。",
      sceneEmoji: "🔦",
      explain: [
        "激光具有相干性好、单色性好、平行度高、亮度高等特点。",
        "激光是人工产生的相干光。",
        "应用：光纤通信、激光测距、激光手术、激光切割。",
        "激光方向性强，能量集中。"
      ],
      formula: null,
      symbols: [],
      conditions: [
        "激光是相干光。",
        "方向性好、亮度高。"
      ],
      mnemonic: "激光：相干、单色、平行、高亮。",
      visual: "laser",
      quiz: [
        {
          type: "choice",
          q: "激光的特点不包括？",
          options: ["相干性差", "单色性好", "平行度高", "亮度高"],
          answer: "相干性差",
          why: "激光相干性好，不是差。"
        },
        {
          type: "choice",
          q: "激光可用于？",
          options: ["光纤通信", "只照明", "只加热", "只反射"],
          answer: "光纤通信",
          why: "激光相干性好，可用于光纤通信。"
        },
        {
          type: "choice",
          q: "激光方向性好，说明？",
          options: ["光束很集中", "光束发散大", "频率低", "波长长"],
          answer: "光束很集中",
          why: "激光平行度高，光束集中，能量不易发散。"
        }
      ],
      source: "人教版选择性必修第一册 P102-109"
    }
  ]
};