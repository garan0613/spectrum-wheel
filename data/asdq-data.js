window.ASDQ_DATA = {
  "schemaVersion": 1,
  "contentVersion": "2026-12-17-final-v5",
  "title": "谱系色环 · 成人特征自我观察",
  "subtitle": "改编自开源量表 ASDQ（39 项），绘出属于你的多维特征色环。",
  "usageBoundary": "原量表为 2 至 21 岁他评量表，本工具为未经临床验证的成人自评改编，不沿用原量表的筛查阈值、标准分或诊断解释。",
  "incompleteGroupMessage": "未完整（已答 {answered}/{total}）",
  "options": [
    {
      "value": 1,
      "label": "从不"
    },
    {
      "value": 2,
      "label": "很少"
    },
    {
      "value": 3,
      "label": "有时"
    },
    {
      "value": 4,
      "label": "经常"
    },
    {
      "value": 5,
      "label": "几乎总是"
    }
  ],
  "groups": [
    {
      "id": "basic-social-communication",
      "sourceName": "Basic Social Communication",
      "sourceZh": "基础社交沟通",
      "displayName": "基础社交沟通",
      "itemIds": [
        1,
        4,
        5,
        6,
        8,
        10,
        11
      ]
    },
    {
      "id": "affiliation",
      "sourceName": "Affiliation",
      "sourceZh": "亲和",
      "displayName": "亲近与联结",
      "itemIds": [
        2,
        3,
        15
      ]
    },
    {
      "id": "perspective-taking",
      "sourceName": "Perspective Taking",
      "sourceZh": "换位思考",
      "displayName": "换位理解",
      "itemIds": [
        7,
        12,
        13,
        14
      ]
    },
    {
      "id": "peer-relationships",
      "sourceName": "Peer Relationships",
      "sourceZh": "同伴关系",
      "displayName": "同伴关系",
      "itemIds": [
        9,
        16,
        17
      ]
    },
    {
      "id": "repetitive-motor",
      "sourceName": "Repetitive Motor Behaviors",
      "sourceZh": "重复动作",
      "displayName": "重复动作",
      "itemIds": [
        18,
        19,
        20,
        21
      ]
    },
    {
      "id": "insistence-on-sameness",
      "sourceName": "Insistence on Sameness",
      "sourceZh": "坚持一致",
      "displayName": "坚持一致与常规",
      "itemIds": [
        22,
        23,
        24,
        25
      ]
    },
    {
      "id": "sensory-sensitivities",
      "sourceName": "Sensory Sensitivities",
      "sourceZh": "感官敏感",
      "displayName": "感官敏感",
      "itemIds": [
        26,
        27,
        28
      ]
    },
    {
      "id": "sensory-interests",
      "sourceName": "Sensory Interests",
      "sourceZh": "感官兴趣",
      "displayName": "感官兴趣",
      "itemIds": [
        29,
        30,
        31
      ]
    },
    {
      "id": "restricted-interests",
      "sourceName": "Restricted Interests",
      "sourceZh": "局限兴趣",
      "displayName": "局限兴趣",
      "itemIds": [
        32,
        33,
        34,
        35
      ]
    }
  ],
  "ungrouped": {
    "displayName": "补充条目",
    "itemIds": [
      36,
      37,
      38,
      39
    ]
  },
  "items": [
    {
      "id": 1,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Start interactions with others without prompting?",
      "faithfulZh": "没人提醒，也会主动跟别人开始互动？",
      "adultSelfReportZh": "不用别人提醒，我也会主动跟人搭话或互动。",
      "adaptationNote": "改第一人称；去掉“开启互动”书面腔",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 2,
      "groupLabel": "亲和",
      "reverseScored": true,
      "sourceText": "Prefer to be with family or friends rather than alone?",
      "faithfulZh": "比起独处，更愿意跟家人或朋友待在一起？",
      "adultSelfReportZh": "比起独处，我更喜欢跟家人或朋友待在一起。",
      "adaptationNote": "改第一人称；“更喜欢”更贴合 prefer 口语表达",
      "optionalHint": null,
      "groupId": "affiliation"
    },
    {
      "id": 3,
      "groupLabel": "亲和",
      "reverseScored": true,
      "sourceText": "Try to be physically and emotionally-connected to family and friends?",
      "faithfulZh": "设法在身体和情感上跟家人朋友保持联结？",
      "adultSelfReportZh": "我会试着在肢体和情感上都跟家人朋友保持亲近。",
      "adaptationNote": "改第一人称；保留 try 译“试着”；顺滑并列语序",
      "optionalHint": null,
      "groupId": "affiliation"
    },
    {
      "id": 4,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Make expected eye contact? (not too brief, too intense, or looking past people)",
      "faithfulZh": "有合乎预期的眼神接触？（不会太短、太强烈，也不会越过对方看别处）",
      "adultSelfReportZh": "跟人交流时，我会保持恰当的眼神接触（不会一扫而过、盯得太紧，也不会越过对方看向别处）。",
      "adaptationNote": "改第一人称；纠偏“合乎场合”，还原 expected eye contact",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 5,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Use gestures to communicate? (ex. wave, point, nod, shake head)",
      "faithfulZh": "用手势交流？（例如挥手、指东西、点头、摇头）",
      "adultSelfReportZh": "跟人交流时，我会用手势配合表达（例如挥手、指东西、点头、摇头）。",
      "adaptationNote": "改第一人称；与前题节奏统一",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 6,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Communicate clearly so that other people know how they feel?",
      "faithfulZh": "表达清楚，让别人知道自己的感受？",
      "adultSelfReportZh": "我能清楚地表达自己的感受，让别人明白。",
      "adaptationNote": "改第一人称；更贴合 communicate clearly",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 7,
      "groupLabel": "换位思考",
      "reverseScored": true,
      "sourceText": "Offer comfort to others when they are upset or sick?",
      "faithfulZh": "别人难过或生病时，会去安慰对方？",
      "adultSelfReportZh": "别人难过或生病时，我会去安慰对方。",
      "adaptationNote": "改第一人称",
      "optionalHint": null,
      "groupId": "perspective-taking"
    },
    {
      "id": 8,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Share enjoyment about interests or activities with other people?",
      "faithfulZh": "跟别人分享自己在兴趣或活动里的快乐？",
      "adultSelfReportZh": "我会和别人分享自己在兴趣或活动中的乐趣。",
      "adaptationNote": "改第一人称；“乐趣”更贴合 enjoyment，精简定语",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 9,
      "groupLabel": "同伴关系",
      "reverseScored": true,
      "sourceText": "Engage in back and forth play with same-age peers? (ex: playing tag or cops-and-robbers by exchanging roles and allowing others to win OR in adolescents/adults playing turn-taking games or activities that require reciprocal give-and-take)",
      "faithfulZh": "跟同龄人有来有往地一起玩？（例如玩捉人、警察抓小偷时会轮换角色、也让别人赢；青少年或成人则是轮流进行的游戏，或需要互相配合、你来我往的活动）",
      "adultSelfReportZh": "我会跟同龄人有来有往地一起玩（例如轮流进行的游戏，或需要互相配合、彼此回应的活动）。",
      "adaptationNote": "改第一人称；保留成人示例，贴合 back and forth 与 reciprocal give-and-take",
      "optionalHint": null,
      "groupId": "peer-relationships"
    },
    {
      "id": 10,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Respond appropriately when others approach them? (ex. smiling, nodding, saying something back)",
      "faithfulZh": "别人主动靠近时，做出得体的回应？（例如微笑、点头、回一句话）",
      "adultSelfReportZh": "别人主动走近或搭话时，我会做出恰当的回应（例如微笑、点头或回一句话）。",
      "adaptationNote": "改第一人称；“走近”“恰当”更贴合 approach 与 appropriately",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 11,
      "groupLabel": "基础社交沟通",
      "reverseScored": true,
      "sourceText": "Have a back and forth conversation about another person’s interests and activities, not just their own?",
      "faithfulZh": "围绕别人的兴趣和活动来回聊，不只聊自己的？",
      "adultSelfReportZh": "聊天时，我会围绕别人的兴趣和活动有来有往地聊，不只聊自己的。",
      "adaptationNote": "改第一人称；更贴合 back and forth conversation",
      "optionalHint": null,
      "groupId": "basic-social-communication"
    },
    {
      "id": 12,
      "groupLabel": "换位思考",
      "reverseScored": true,
      "sourceText": "Read social cues? (ex. facial expressions, gestures, body language)",
      "faithfulZh": "读懂社交信号？（例如表情、手势、肢体语言）",
      "adultSelfReportZh": "我能读懂别人的社交信号（例如表情、手势、肢体语言）。",
      "adaptationNote": "改第一人称；补“别人的”使主宾自然",
      "optionalHint": null,
      "groupId": "perspective-taking"
    },
    {
      "id": 13,
      "groupLabel": "换位思考",
      "reverseScored": true,
      "sourceText": "Understand that expected behavior varies by social situation? (ex: behave differently at the library than at a party)",
      "faithfulZh": "明白不同社交场合要有不同的表现？（例如在图书馆和派对上表现不一样）",
      "adultSelfReportZh": "我明白不同社交场合该有不同的表现（例如在图书馆和聚会上举止不一样）。",
      "adaptationNote": "改第一人称；删去重复介词，口语化润色",
      "optionalHint": null,
      "groupId": "perspective-taking"
    },
    {
      "id": 14,
      "groupLabel": "换位思考",
      "reverseScored": true,
      "sourceText": "Seem to understand what others are thinking or feeling?",
      "faithfulZh": "看起来明白别人在想什么、有什么感受？",
      "adultSelfReportZh": "我能明白别人在想什么、有什么感受。",
      "adaptationNote": "改第一人称；删去旁观口吻“看起来”",
      "optionalHint": null,
      "groupId": "perspective-taking"
    },
    {
      "id": 15,
      "groupLabel": "亲和",
      "reverseScored": true,
      "sourceText": "Show that relationships are important to them?",
      "faithfulZh": "表现出人际关系对自己很重要？",
      "adultSelfReportZh": "我会让别人看出来，人际关系对我很重要。",
      "adaptationNote": "改第一人称；保留外显表达含义，精简更利落",
      "optionalHint": null,
      "groupId": "affiliation"
    },
    {
      "id": 16,
      "groupLabel": "同伴关系",
      "reverseScored": true,
      "sourceText": "Seek out playful interactions, playmates, or friendships?",
      "faithfulZh": "主动寻找玩闹互动、玩伴或友谊？",
      "adultSelfReportZh": "我会主动找人一起玩、进行轻松有趣的互动，或结交朋友。",
      "adaptationNote": "改第一人称；“轻松有趣”更贴合 playful",
      "optionalHint": null,
      "groupId": "peer-relationships"
    },
    {
      "id": 17,
      "groupLabel": "同伴关系",
      "reverseScored": true,
      "sourceText": "Engage with two or more close friends?",
      "faithfulZh": "跟两个或更多亲密朋友来往？",
      "adultSelfReportZh": "我会和两个或以上的亲密朋友保持来往。",
      "adaptationNote": "改第一人称；去掉“两位或以上”表单腔",
      "optionalHint": null,
      "groupId": "peer-relationships"
    },
    {
      "id": 18,
      "groupLabel": "重复动作",
      "reverseScored": false,
      "sourceText": "Flap or move their hands in an unusual way? (ex. claps or flaps their hands or flicks their fingers when they are excited)",
      "faithfulZh": "以不寻常的方式拍动或摆动双手？（例如兴奋时拍手、甩手或弹手指）",
      "adultSelfReportZh": "我会用不太寻常的方式摆动双手（例如兴奋时拍手、甩手或弹手指）。",
      "adaptationNote": "改第一人称；保留“摆动双手”避歧义",
      "optionalHint": null,
      "groupId": "repetitive-motor"
    },
    {
      "id": 19,
      "groupLabel": "重复动作",
      "reverseScored": false,
      "sourceText": "Repetitively jump, rock their body, spin in circles, or do other whole-body motions?",
      "faithfulZh": "反复跳、摇晃身体、转圈，或做其他全身动作？",
      "adultSelfReportZh": "我会反复跳跃、摇晃身体、转圈，或做其他全身动作。",
      "adaptationNote": "改第一人称；微调节奏",
      "optionalHint": null,
      "groupId": "repetitive-motor"
    },
    {
      "id": 20,
      "groupLabel": "重复动作",
      "reverseScored": false,
      "sourceText": "Repeat sounds, words, or lines from videos?",
      "faithfulZh": "重复某些声音、词语或视频里的台词？",
      "adultSelfReportZh": "我会重复某些声音、词语，或视频里的台词。",
      "adaptationNote": "改第一人称",
      "optionalHint": null,
      "groupId": "repetitive-motor"
    },
    {
      "id": 21,
      "groupLabel": "重复动作",
      "reverseScored": false,
      "sourceText": "Repetitively play with objects or repeat actions without a purpose? (ex. lining up toys, spinning wheels, opening and closing doors, turning lights on and off, etc.)",
      "faithfulZh": "反复摆弄物品，或没有目的地重复某个动作？（例如把玩具排成一排、转轮子、开关门、开关灯等）",
      "adultSelfReportZh": "我会反复摆弄物品，或不带特定目的地重复某个动作（例如把东西排成一排、转动轮子或滚轮、开关门或开关灯）。",
      "adaptationNote": "改第一人称；精简“实用目的”硬译，还原 spinning wheels 并适配成人场景",
      "optionalHint": null,
      "groupId": "repetitive-motor"
    },
    {
      "id": 22,
      "groupLabel": "坚持一致",
      "reverseScored": false,
      "sourceText": "Insist on keeping a consistent daily schedule? (ex. gets upset with changes in the routine)",
      "faithfulZh": "坚持每天的作息保持一致？（例如日常安排一变就不高兴）",
      "adultSelfReportZh": "我会坚持每天保持固定的作息和安排（例如日常安排一被打乱就会难受）。",
      "adaptationNote": "改第一人称；消解“每天/日常”叠义",
      "optionalHint": null,
      "groupId": "insistence-on-sameness"
    },
    {
      "id": 23,
      "groupLabel": "坚持一致",
      "reverseScored": false,
      "sourceText": "Have difficulty transitioning from one activity to another?",
      "faithfulZh": "从一件事切换到另一件事有困难？",
      "adultSelfReportZh": "从一件事切换到另一件事时，我会觉得困难。",
      "adaptationNote": "改第一人称；语序配合频率选项",
      "optionalHint": null,
      "groupId": "insistence-on-sameness"
    },
    {
      "id": 24,
      "groupLabel": "坚持一致",
      "reverseScored": false,
      "sourceText": "Want to follow strict rules, rituals, or sequences? (ex. taking the same route to a destination, touching things in a certain sequence, eating foods in a certain order, playing a game a certain way, or performing activities until they are “just right”)",
      "faithfulZh": "想要遵循严格的规则、仪式或顺序？（例如去同一个地方总走同一条路、按特定顺序碰东西、按特定顺序吃东西、按固定方式玩游戏，或把事情一直做到“刚刚好”为止）",
      "adultSelfReportZh": "我会想要严格遵循固定的规则、仪式或顺序（例如去同一个地方总走同一条路、按固定顺序碰东西或吃东西、按固定方式玩游戏，或把一件事一直做到“刚刚好”为止）。",
      "adaptationNote": "改第一人称；保留 want，去“会想”叠词",
      "optionalHint": null,
      "groupId": "insistence-on-sameness"
    },
    {
      "id": 25,
      "groupLabel": "坚持一致",
      "reverseScored": false,
      "sourceText": "Have trouble changing their mind and being flexible?",
      "faithfulZh": "难以改变主意、灵活变通？",
      "adultSelfReportZh": "改变主意或灵活变通时，我会觉得困难。",
      "adaptationNote": "改第一人称；语序配合频率选项",
      "optionalHint": null,
      "groupId": "insistence-on-sameness"
    },
    {
      "id": 26,
      "groupLabel": "感官敏感",
      "reverseScored": false,
      "sourceText": "Appear overly sensitive to loud noises?",
      "faithfulZh": "对很响的声音显得过于敏感？",
      "adultSelfReportZh": "我对嘈杂或响亮的声音很敏感。",
      "adaptationNote": "改第一人称；按 Garan 拍板润色为自然口语表达",
      "optionalHint": null,
      "groupId": "sensory-sensitivities"
    },
    {
      "id": 27,
      "groupLabel": "感官敏感",
      "reverseScored": false,
      "sourceText": "Get upset in crowded or busy places?",
      "faithfulZh": "在拥挤或人来人往的地方会难受？",
      "adultSelfReportZh": "在拥挤或人来人往的地方，我会觉得烦躁难受。",
      "adaptationNote": "改第一人称；busy places 译“人来人往”避免与声音敏感重叠",
      "optionalHint": null,
      "groupId": "sensory-sensitivities"
    },
    {
      "id": 28,
      "groupLabel": "感官敏感",
      "reverseScored": false,
      "sourceText": "Dislike certain lights, sounds, textures, foods, or smells?",
      "faithfulZh": "不喜欢某些光线、声音、触感、食物或气味？",
      "adultSelfReportZh": "我不喜欢某些光线、声音、触感、食物或气味。",
      "adaptationNote": "改第一人称；textures 统一译“触感”",
      "optionalHint": null,
      "groupId": "sensory-sensitivities"
    },
    {
      "id": 29,
      "groupLabel": "感官兴趣",
      "reverseScored": false,
      "sourceText": "Prefer to engage with specific parts of objects rather than the whole object? (ex. parts of a toy, small pieces of a game, or parts of electrical equipment)",
      "faithfulZh": "比起整个物品，更喜欢摆弄它的某些部分？（例如玩具的部件、游戏里的小零件、电器的零部件）",
      "adultSelfReportZh": "比起整个物品，我更喜欢关注或摆弄它的某个部分（例如玩具或游戏里的小零件、电器的零部件）。",
      "adaptationNote": "改第一人称；合并示例并统一用“小零件”",
      "optionalHint": null,
      "groupId": "sensory-interests"
    },
    {
      "id": 30,
      "groupLabel": "感官兴趣",
      "reverseScored": false,
      "sourceText": "Appear fascinated by sensory experiences? (ex. staring at lights, fans, running water, symmetrical patterns, street signs, falling or dangling objects, textures, smells, etc.)",
      "faithfulZh": "显得对感官体验着迷？（例如盯着灯光、风扇、流水、对称图案、路牌、落下或吊着晃动的东西看，着迷于触感、气味等）",
      "adultSelfReportZh": "我会对某些感官体验着迷（例如盯着灯光、风扇、流水、对称图案、路牌、掉落或垂吊晃动的东西看，或迷上某种触感、气味）。",
      "adaptationNote": "改第一人称；删去“显得”；润顺“掉落或垂吊晃动”",
      "optionalHint": null,
      "groupId": "sensory-interests"
    },
    {
      "id": 31,
      "groupLabel": "感官兴趣",
      "reverseScored": false,
      "sourceText": "Become preoccupied with visual patterns or sounds? (ex. fascination with the way something looks or moves, excessive focus on certain sounds or videos)",
      "faithfulZh": "心思被视觉图案或声音占住？（例如对某样东西的样子或动起来的样子着迷，过度专注于某些声音或视频）",
      "adultSelfReportZh": "我的注意力会被某些视觉图案或声音牢牢吸住（例如着迷于某样东西的样子或动态，对某些声音或视频格外专注）。",
      "adaptationNote": "改第一人称；去“外观”书面腔；括号 excessive 中性化为“格外”",
      "optionalHint": null,
      "groupId": "sensory-interests"
    },
    {
      "id": 32,
      "groupLabel": "局限兴趣",
      "reverseScored": false,
      "sourceText": "Think or talk about the same topic over and over?",
      "faithfulZh": "一遍又一遍地想或谈同一个话题？",
      "adultSelfReportZh": "我容易反复思考或谈论同一个话题。",
      "adaptationNote": "改第一人称；按 Garan 拍板润色为自然中文表达",
      "optionalHint": null,
      "groupId": "restricted-interests"
    },
    {
      "id": 33,
      "groupLabel": "局限兴趣",
      "reverseScored": false,
      "sourceText": "Seem overly fixated on one interest or activity?",
      "faithfulZh": "显得过度执着于某一个兴趣或活动？",
      "adultSelfReportZh": "我对某一特定兴趣或活动有强烈的执着专注。",
      "adaptationNote": "改第一人称；按 Garan 拍板润色为自然中文表达",
      "optionalHint": null,
      "groupId": "restricted-interests"
    },
    {
      "id": 34,
      "groupLabel": "局限兴趣",
      "reverseScored": false,
      "sourceText": "Spend too much time on a game or subject that is not interesting to others?",
      "faithfulZh": "在别人不感兴趣的游戏或主题上花太多时间？",
      "adultSelfReportZh": "我会在别人不感兴趣的游戏或主题上投入很多时间。",
      "adaptationNote": "改第一人称；too much 中性化为“很多”",
      "optionalHint": null,
      "groupId": "restricted-interests"
    },
    {
      "id": 35,
      "groupLabel": "局限兴趣",
      "reverseScored": false,
      "sourceText": "Seem too focused on an interest that is highly specific or narrow in scope?",
      "faithfulZh": "显得过于专注某个非常具体或范围很窄的兴趣？",
      "adultSelfReportZh": "我会高度专注于某个非常细分、范围很窄的兴趣。",
      "adaptationNote": "改第一人称；删去“显得”；“细分”更贴合 highly specific；too 中性化为“高度”",
      "optionalHint": null,
      "groupId": "restricted-interests"
    },
    {
      "id": 36,
      "groupLabel": "未归入分量表",
      "reverseScored": false,
      "sourceText": "Prefer to make lists, memorize facts, or learn about technical subjects?",
      "faithfulZh": "偏爱列清单、记住各种事实，或钻研技术性的主题？",
      "adultSelfReportZh": "我偏爱列清单、记住各种事实信息，或钻研技术类主题。",
      "adaptationNote": "改第一人称；保留 prefer 译“偏爱”、memorize 译“记住”；补“信息”并顺滑“技术类主题”",
      "optionalHint": null,
      "groupId": null
    },
    {
      "id": 37,
      "groupLabel": "未归入分量表",
      "reverseScored": false,
      "sourceText": "Stand too close or show unexpected body language when interacting with others? (ex: a facial expression that doesn’t match what the person is saying or having their body turned away during conversation)",
      "faithfulZh": "跟人互动时站得太近，或肢体语言出乎预期？（例如表情跟说的话对不上，或聊天时身体背对着对方）",
      "adultSelfReportZh": "跟人互动时，我会站得太近，或表现出不太寻常的肢体语言（例如表情和说的话对不上，或聊天时身体转开、没有面向对方）。",
      "adaptationNote": "改第一人称；对照原文重译 unexpected body language 与 turned away",
      "optionalHint": null,
      "groupId": null
    },
    {
      "id": 38,
      "groupLabel": "未归入分量表",
      "reverseScored": false,
      "sourceText": "Take things too literally? (ex: not understanding when people are sarcastic, joking, or using figures of speech such as “It’s raining cats and dogs!” Or “A leopard can’t change his spots!”)",
      "faithfulZh": "把话理解得太字面？（例如听不出别人在挖苦、开玩笑，或在用比喻、俗语，如英文“It’s raining cats and dogs!”（倾盆大雨）或“A leopard can’t change his spots!”（本性难移））",
      "adultSelfReportZh": "我容易只按字面意思理解别人的话（例如没听出别人在挖苦、开玩笑，或把“太阳打西边出来了”“给你点颜色看看”当成字面意思来听）。",
      "adaptationNote": "改第一人称；去掉“理解得太字面”直译腔，保留中文非字面例子",
      "optionalHint": null,
      "groupId": null
    },
    {
      "id": 39,
      "groupLabel": "未归入分量表",
      "reverseScored": false,
      "sourceText": "Speak with an unusual volume, tone, rhythm, or rate of speech?",
      "faithfulZh": "说话的音量、语调、节奏或语速不寻常？",
      "adultSelfReportZh": "我说话的音量、语调、节奏或语速跟一般人不太一样。",
      "adaptationNote": "改第一人称",
      "optionalHint": null,
      "groupId": null
    }
  ],
  "attribution": {
    "instrument": "Autism Symptom Dimensions Questionnaire (ASDQ)",
    "authors": "Thomas W. Frazier et al.",
    "year": 2023,
    "doi": "10.1111/dmcn.15497",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Autism_Symptom_Dimensions_Questionnaire_(ASDQ).pdf",
    "changes": [
      "独立译为简体中文",
      "由 2 至 21 岁他评改为成人第一人称自评",
      "调整题干人称并替换部分儿童示例",
      "将 26、31、33、34、35 题中的部分程度词调为中性表述",
      "将原表六栏选项简化为 1 至 5 五档频率，第五档 Very Often 译作“几乎总是”",
      "省略原表第 18 题前的分隔语",
      "图表视觉与交互为原创设计"
    ]
  }
};
