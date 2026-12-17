// 修改作品标题、短说明和素材路径时，保留引号和逗号即可。
window.portfolio = {
  name: "刘伊云",
  chapters: [
    {title:"关于我", page:"about.html"},
    {title:"新媒体内容策划与制作", page:"media.html"},
    {title:"AI 辅助交互与视觉创作", page:"visual.html"},
    {title:"数字课程设计与制作", page:"course.html"}
  ],
  profile: {
    school:"武汉轻工大学 · 汉语言文学本科",
    intro:"积极乐观，执行力强。",
    education:"绩点年级前 10% · 连续获一等学业奖学金",
    internships:[
      {name:"科大讯飞", logos:[["logo-iflytek.jpg","科大讯飞"]], role:"中文资源工程师助理", period:"2025.12–2026.02"},
      {name:"中国青年网", logos:[["logo-cyd.png","中国青年报"],["logo-cyn.png","中国青年网"]], role:"视频策划与运营实习生", period:"2026.04–2026.09"},
      {name:"湖北泛雅（超星）", logos:[["logo-fanya.png","湖北泛雅（超星）"]], role:"课程制作师", period:"2026.07–2026.09"}
    ],
    honors:[
      ["好创意设计大赛","省级三等奖 4 项"],
      ["第十八届计算机设计大赛","省级三等奖"],
      ["第十九届计算机设计大赛","省级一等奖"],
      ["「诗教中国」","省级优秀奖（10%）"]
    ],
    skills:[
      "英语四六级 · 普通话二甲",
      "Word · Excel · PPT 排版与动画",
      "即梦 · GPT · QoderWork · Work Buddy"
    ]
  },
  groups:[
    {title:"AIGC 创作", cases:["jiang","graduation"]},
    {title:"视频剪辑", cases:["roots","wang"]}
  ],
  cases:{
    jiang:{
      title:"江小e的普法小剧场",
      subtitle:"第二集 · 网络安全篇",
      category:"普法类 AIGC 短剧",
      cardLine:"全国网络法治主题宣传江西站",
      cover:"assets/jiang.jpg",
      media:"assets/jiang.mp4",
      context:"2026 年「E法同行·赣鄱红韵」全国网络法治主题宣传江西站。中共江西省委网信办、江西省司法厅出品，中国青年网制作。",
      tags:["即梦 AI","策划 · 画面生成 · 剪辑"],
      images:[
        {src:"assets/jiang-event-1.jpg",label:"全国网络法治主题宣传江西站 · 活动现场"},
        {src:"assets/jiang-event-2.jpg",label:"活动现场 · 大屏与角色"},
        {src:"assets/jiang-design.png",label:"博物馆场景 · 画面设计"}
      ],
      links:[
        ["查看短剧发布","https://fazhi.youth.cn/xwk/202605/t20260530_16688843.html"],
        ["查看活动报道","https://www.cac.gov.cn/2026-05/26/c_1781537525925279.htm"]
      ]
    },
    graduation:{
      title:"毕业季互动影游",
      category:"毕业季科普",
      cardLine:"劳动合同篇 · 医保篇",
      cover:"assets/grad-contract.png",
      context:"中国青年网毕业季科普项目，观众从求职、签约和参保等选择进入不同剧情分支。",
      tags:["独立策划","即梦 AI","分支脚本 · 宣发文案"],
      episodes:[
        {
          title:"刚毕业签合同，这些法律要点得知道",
          images:[{src:"assets/grad-contract.png",label:"二选一 · 签合同"},{src:"assets/grad-flow.png",label:"劳动合同篇 · 剧情流程"}],
          links:[["中国青年网","https://news.youth.cn/jsxw/202607/t20260710_16757995.htm"],["B 站互动版","https://www.bilibili.com/video/BV1uVNn6XE6z"]]
        },
        {
          title:"毕业了，医保怎么续？",
          images:[{src:"assets/grad-health.png",label:"医保接续 · 剧情画面"},{src:"assets/grad-health-flow.jpg",label:"医保篇 · 策划脑图"}],
          links:[["中国青年网","https://news.youth.cn/gn/202608/t20260813_16813625.htm"]]
        }
      ]
    },
    roots:{
      title:"Z时代的文化寻根",
      category:"个人短片",
      cardLine:"民俗表演 · 非遗工艺",
      cover:"assets/roots.jpg",
      media:"assets/roots.mp4",
      context:"以民俗表演和传统工艺为线索，记录这一代青年的文化寻根。",
      tags:["独立策划","剪辑","配音"]
    },
    wang:{
      title:"让更多人找到自己喜欢的那杯酒",
      subtitle:"王旭亮人物专访",
      cardTitle:"王旭亮人物专访",
      category:"中国青年网 · 人物访谈",
      cardLine:"长视频策划与剪辑",
      cover:"assets/wang.jpg",
      media:"assets/wang.mp4",
      context:"国家一级品酒师王旭亮专访，从入行经历谈到酿造技术与白酒风味。",
      tags:["专访策划","长视频剪辑"],
      images:[{src:"assets/wang-outline.png",label:"成片画面 · AI 生成的手绘风工艺过场"}]
    }
  },

  archives:[
    {
      title:"重大节点策划",
      cover:"assets/dragon-9.jpg",
      projects:[
        {
          title:"端午节九宫格",
          plan:"用佩香囊、竞龙舟、挂艾草等习俗串起九宫格，以诗句配画，最后邀请读者讨论「甜粽还是咸粽」。",
          images:[9,1,2,3,4,5,6,7,8].map(number=>({src:"assets/dragon-"+number+".jpg", label:"端午海报 "+number}))
        },
        {
          title:"五四青年节短视频",
          plan:"用「躺平」「垮掉」等标签开场，按「有理想、敢担当、能吃苦、肯奋斗」组织人物片段与原声。",
          images:[{src:"assets/five-four-frame.jpg",label:"成片画面 · 人物蒙版"},{src:"assets/five-four.png",label:"中国青年网发布"}],
          links:[["查看五四成片发布","https://news.youth.cn/jsxw/202605/t20260504_16642144.htm"]]
        }
      ]
    },
    {
      title:"青春华章 · 安徽",
      cover:"assets/anhui-1.png",
      copy:"「开局之年看中国·日新江淮」网络主题宣传活动（滁州站）",
      plan:"从全柴动力和意特利的长采访中提炼短视频选题。一个聚焦为提升 1% 做上百个方案，另一个从进口设备与国产机床切入。",
      images:[{src:"assets/anhui-1.png",label:"全柴动力 · 发布画面"},{src:"assets/anhui-2.png",label:"意特利 · 发布画面"}],
      links:[["全柴动力报道","https://news.youth.cn/jsxw/202609/t20260904_16851436.htm"],["意特利报道","https://news.youth.cn/jsxw/202609/t20260904_16852665.htm"]]
    },
    {
      title:"古今同窗 · 刘柳篇",
      cover:"assets/classics.jpg",
      copy:"中国青年网 · 「古今同窗」AIGC 小组作业篇",
      plan:"柳宗元为小组作业的截止时间发愁，刘禹锡用诗句化解慌乱。",
      media:"assets/classics-liuliu.mp4"
    },
    {
      title:"无烟高校活动采访",
      cover:"assets/smoke-frame.jpg",
      copy:"「清朗校园 无烟相伴」青少年控烟行动主题分享会",
      images:[{src:"assets/smoke-frame.jpg",label:"采访切片 · 林楠"},{src:"assets/smoke.png",label:"中国青年网活动报道"}],
      links:[["查看活动报道","https://gy.youth.cn/gywz/202608/t20260819_16823165.htm"]]
    },
    {
      title:"李长文采访",
      cover:"assets/guotai-frame.jpg",
      copy:"中青网抖音发布",
      plan:"国台总工程师李长文谈品饮文化与年轻消费场景。",
      media:"assets/guotai-lichangwen.mp4",
      links:[["查看抖音发布","https://v.douyin.com/MyZe48yWlpM/"]]
    },
    {
      title:"中青网微博运营",
      cover:"assets/weibo.png",
      copy:"热点新闻与节日节点内容的编辑、策划和发布",
      overlap:true,
      images:[
        {src:"assets/weibo/2026-05-06.png",label:"微博内容编辑 · 5 月 6 日"},
        {src:"assets/weibo/2026-05-20.png",label:"微博内容后台 · 5 月 20 日"},
        {src:"assets/weibo.png",label:"官方微博 · 五四内容发布"},
        {src:"assets/weibo/2026-05-22.png",label:"微博内容后台 · 5 月 22 日"},
        {src:"assets/weibo/dragon-editor.png",label:"端午九宫格 · 微博内容编辑"}
      ]
    }
  ]
};

// 第三章与第四章
window.portfolio.visual = {
  cases: {
    pagoda: {
      title: "叠木成塔",
      type: "数字展览 · 三维交互",
      cover: "assets/visual/pagoda-cover.jpg",
      media: "assets/visual/pagoda.mp4",
      demo: "demos/pagoda/index.html",
      copy: "以应县木塔为主题，通过三维模型、斗拱展示和纹样探索呈现木构细节。",
      images: [
        {src:"assets/visual/pagoda-board-1.jpg", label:"数字展板 · 设计总览"},
        {src:"assets/visual/pagoda-board-2.jpg", label:"数字展板 · 榫卯拆解"}
      ]
    },
    swallow: {
      title: "祥纹春燕",
      type: "传统纹样 · 交互设计",
      cover: "assets/visual/swallow-cover.jpg",
      media: "assets/visual/swallow.mp4",
      demo: "demos/swallow/index.html",
      copy: "把燕子造型与传统纹样做成可探索的互动网页，展示纹样细节与动态效果。",
      images: [{src:"assets/visual/swallow-detail.jpg", label:"交互页面"}]
    },
    red: {
      title: "红土地的一叶三餐",
      type: "红区文创 · 产品设计",
      cover: "assets/visual/red-cover.png",
      copy: "围绕红区文化与饮食记忆开发文创系列，从核心产品延伸到包装和文旅体验。",
      images: [
        {src:"assets/visual/red-product.png", label:"核心产品"},
        {src:"assets/visual/red-experience.png", label:"文旅体验"}
      ]
    },
    jinci: {
      title: "晋祠小札",
      type: "古建故事 · 绘本",
      cover: "assets/visual/jinci-cover.jpg",
      copy: "把晋祠古建与人文故事做成绘本，展示角色、故事画面和内页设计。",
      images: [
        {src:"assets/visual/jinci-detail-1.jpg", label:"绘本展板 · 故事与角色"},
        {src:"assets/visual/jinci-detail-2.jpg", label:"绘本展板 · 内页设计"}
      ]
    },
    reverse: {
      title: "反向点击",
      type: "网络安全 · 海报",
      cover: "assets/visual/reverse-cover.png",
      copy: "以一次「点击」为视觉线索，把网络安全提醒做成海报。"
    }
  },
  extra: [
    {src:"assets/visual/jinci-six-02.png", label:"晋祠六相 · IP 设计"},
    {src:"assets/visual/suchao-cover.png", label:"苏超互动 H5"},
    {src:"assets/visual/courtyard-cover.png", label:"一院生色 · 文创"},
    {src:"assets/visual/shanxi-cover.png", label:"晋地流彩 · 古建插画"},
    {src:"assets/visual/duck-cover.png", label:"一只鸭的前世今生 · 海报"}
  ]
};

window.portfolio.course = {
  title: "《儿科学》",
  organization: "湖北泛雅（超星）",
  copy: "根据教材、课件和教师反馈搭建学习通课程。用 AI 整理教学资料、制作知识图谱，设计课程小助手和病例学习任务。",
  images: [
    {src:"assets/course/course-map.png", label:"课程导览"},
    {src:"assets/course/course-home.png", label:"课程首页与 AI 小助手"},
    {src:"assets/course/knowledge-map.png", label:"知识图谱"},
    {src:"assets/course/question-map.png", label:"问题图谱"}
  ],
  skills: [
    {src:"assets/course/skill-knowledge.png", label:"知识图谱 Skill 说明摘页"},
    {src:"assets/course/skill-task.png", label:"任务引擎 Skill 说明摘页"}
  ]
};
