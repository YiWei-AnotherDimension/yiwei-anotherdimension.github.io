// Episode 02. Numbers follow the source manuscript. Entry 0 is the music credit.
const issue02Sections = [
  [
    "书与摄影",
    "Books & photography",
    [
      "从一本书开始",
      "Reading",
      [
        1
      ]
    ],
    [
      "母亲的照片与遗物",
      "Photography",
      [
        31,
        32
      ]
    ]
  ],
  [
    "荷尔蒙与月经周期",
    "Hormones & the menstrual cycle",
    [
      "荷尔蒙与激素",
      "Hormones",
      [
        2,
        3,
        4,
        5
      ]
    ],
    [
      "月经与身体",
      "Menstruation",
      [
        6,
        7,
        8,
        9
      ]
    ]
  ],
  [
    "月经的演化与着床",
    "Evolution & implantation",
    [
      "月经从何而来？",
      "Evolution",
      [
        10,
        11,
        12,
        13,
        14
      ]
    ],
    [
      "子宫内膜的变化",
      "Implantation",
      [
        15,
        16,
        17,
        18,
        19
      ]
    ]
  ],
  [
    "经前情绪与围绝经期",
    "Premenstrual symptoms & perimenopause",
    [
      "经前的情绪与睡眠",
      "PMS · PMDD",
      [
        20,
        21,
        22,
        24,
        25
      ]
    ],
    [
      "从记录周期到围绝经期",
      "Cycles · Perimenopause",
      [
        26,
        27,
        29,
        30
      ]
    ]
  ],
  [
    "口服避孕药与身体变化",
    "The pill & physical changes",
    [
      "一颗药片如何起效？",
      "Oral contraceptives",
      [
        33,
        34,
        36,
        37
      ]
    ],
    [
      "身体变化与血栓风险",
      "Effects · Risk",
      [
        38,
        39,
        40,
        41
      ]
    ]
  ],
  [
    "幸福感、抑郁与性欲",
    "Well-being, depression & desire",
    [
      "幸福感与抑郁",
      "Well-being",
      [
        42,
        43,
        46,
        52
      ]
    ],
    [
      "睾酮与性欲",
      "Sexual desire",
      [
        49,
        50,
        51,
        53
      ]
    ]
  ],
  [
    "避孕选择与共同责任",
    "Contraceptive choices & shared responsibility",
    [
      "避孕方式与典型使用",
      "Contraception",
      [
        56,
        57,
        58,
        60,
        61
      ]
    ],
    [
      "紧急避孕与避孕责任",
      "Emergency contraception · Shared responsibility",
      [
        62,
        63,
        64,
        68
      ]
    ]
  ]
];
const issue02Sources = {
  0: {"title":"Gymnopedie No. 1","source":"Kevin MacLeod · 本期配乐","orig":"“Gymnopedie No. 1” Kevin MacLeod (incompetech.com)","note":"Licensed under Creative Commons: By Attribution 4.0 License","url":"https://creativecommons.org/licenses/by/4.0/","label":"CC BY 4.0"},
  1: {"title":"你就是你的荷尔蒙","source":"萨拉·E. 希尔著，万尘尘译","orig":"萨拉·E. 希尔《你就是你的荷尔蒙》｜浙大宁波理工学院图书馆书目","note":"广东人民出版社，2024 年。ISBN 9787218179445。","url":"https://hotbook.nbt.edu.cn/nbt/?id=151276&what=detail","label":"查看书目"},
  2: {"title":"「荷尔蒙」和「激素」","source":"教育部《重編國語辭典修訂本》","orig":"教育部《重編國語辭典修訂本》｜內分泌","note":"释义末尾并列“荷爾蒙”和“激素”。两种说法给人的不同联想属于讲述者的个人感受。","url":"https://dict.revised.moe.edu.tw/dictView.jsp?ID=56416","label":"查看出处"},
  3: {"title":"Hormone 的词源","source":"Online Etymology Dictionary","orig":"Online Etymology Dictionary｜hormone","note":"词源条目可查希腊语中推动、使之行动的含义。","url":"https://www.etymonline.com/word/hormone","label":"查看出处"},
  4: {"title":"激素如何传递信号","source":"Cleveland Clinic","orig":"Cleveland Clinic｜Hormones: What They Are, Function & Types","note":"激素可以经血液传递信号，靶细胞是否具有相应受体会影响其反应。","url":"https://my.clevelandclinic.org/health/body/22464-hormones","label":"查看出处"},
  5: {"title":"一个有排卵的自然周期","source":"Endotext · 生理学","orig":"Endotext｜The Normal Menstrual Cycle and the Control of Ovulation","note":"卵泡期、排卵、黄体期和月经各节对应周期起点、FSH、LH 峰、孕酮和内膜脱落。这里描述的是有排卵的自然周期。","url":"https://www.ncbi.nlm.nih.gov/books/NBK279054/","label":"查看出处"},
  6: {"title":"会来月经的刺毛鼠","source":"Frontiers in Reproductive Health","orig":"Frontiers in Reproductive Health｜The Spiny Mouse—A Menstruating Rodent to Build a Bridge From Bench to Bedside","note":"综述介绍有月经记录的少数哺乳动物、孕酮撤退和螺旋动脉重塑。对象鼩的早期记录，作者保留了一定疑问。","url":"https://www.frontiersin.org/journals/reproductive-health/articles/10.3389/frph.2021.784578/full","label":"查看出处"},
  7: {"title":"哪些哺乳动物有月经？","source":"自然杀伤细胞受体家族的演化研究","orig":"Evolution of Natural Killer Cell Receptor Families in Menstruating and Non-menstruating Mammals｜物种分布","note":"可查灵长类、蝙蝠、刺毛鼠和象鼩的记录。物种记录不等于整个类群都有月经，很多物种仍缺少观察。","url":"https://pubmed.ncbi.nlm.nih.gov/42913086/","label":"查看出处"},
  8: {"title":"经血与铁的流失","source":"美国国立卫生研究院 · 膳食补充剂办公室","orig":"美国国立卫生研究院膳食补充剂办公室｜Iron","note":"见月经过多与缺铁风险一节。经血会带走铁，出血量大时缺铁风险更高。","url":"https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/","label":"查看出处"},
  9: {"title":"痛经怎样影响生活","source":"英国国民保健署 · NHS","orig":"英国国民保健署 NHS｜Period pain","note":"说明痛经可以影响日常生活。能量成本的比较另见下文的演化假说。","url":"https://www.nhs.uk/symptoms/period-pain/","label":"查看出处"},
  10: {"title":"月经的演化假说","source":"John Jarrell · 综述","orig":"John Jarrell｜The significance and evolution of menstruation · PMID 29530426","note":"综述回顾病原体清除、节约能量和自发性蜕膜化等解释。前两种是曾被提出的假说。","url":"https://pubmed.ncbi.nlm.nih.gov/29530426/","label":"查看出处"},
  11: {"title":"自发性蜕膜化的代价？","source":"Emera 等 · 演化模型","orig":"Emera 等｜The evolution of menstruation: a new model for genetic assimilation · PMID 22057551","note":"作者提出月经是自发性蜕膜化的副产物，并从母胎利益差异解释这一性状的起源。这是演化模型，不能由月经的生理机制直接证明。","url":"https://pubmed.ncbi.nlm.nih.gov/22057551/","label":"查看出处"},
  12: {"title":"母体与胚胎的资源分配","source":"胎盘差异综述 · 第 6 节","orig":"A review of inter- and intraspecific variation in the eutherian placenta｜第 6 节","note":"“Parent–offspring conflict”一节讨论母体资源分配、当次妊娠和其他繁殖投入之间可能的权衡。","url":"https://pubmed.ncbi.nlm.nih.gov/25602076/","label":"查看出处"},
  13: {"title":"从母体的角度看着床","source":"母体创新与着床演化研究","orig":"The Primacy of Maternal Innovations to the Evolution of Embryo Implantation｜另一种解释","note":"“Evolutionary narratives of conflict”一节讨论把母胎互动简单看成攻防的局限，强调母体也主动支持着床。","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC7546962/","label":"查看出处"},
  14: {"title":"囊胚与滋养层细胞","source":"Cleveland Clinic","orig":"Cleveland Clinic｜Blastocyst: Duration, Stage & Implantation","note":"囊胚外层细胞参与附着和胎盘形成。","url":"https://my.clevelandclinic.org/health/articles/22889-blastocyst","label":"查看出处"},
  15: {"title":"着床时的组织与血管重塑","source":"Frontiers in Immunology","orig":"Frontiers in Immunology｜母胎界面的基质金属蛋白酶","note":"综述介绍细胞外基质的降解、滋养层细胞侵入和子宫血管重塑。多种母体细胞也参与这一过程。","url":"https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2022.1067661/full","label":"查看出处"},
  16: {"title":"子宫内膜如何发生蜕膜化","source":"Okada 等 · 综述","orig":"Okada 等｜Decidualization of the human endometrium","note":"文中将人类蜕膜化的开始放在排卵后约第 6 天，并说明孕酮、间质细胞分化、早期营养支持和滋养层侵入调节。","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6046526/","label":"查看出处"},
  17: {"title":"内膜细胞与早期胚胎","source":"Teklenburg 等 · PLOS ONE","orig":"Teklenburg 等｜Natural Selection of Human Embryos，PLOS ONE","note":"实验将蜕膜化中的人子宫内膜间质细胞与胚胎共同培养 3 天。与发育停滞的胚胎共培养时，几种分泌因子水平较低。体外结果不能判定某次着床成败的原因。","url":"https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0010258","label":"查看出处"},
  18: {"title":"人和小鼠的蜕膜化有何不同？","source":"哺乳动物着床机制综述","orig":"Molecular mechanisms of embryonic implantation in mammals: Lessons from the gene manipulation of mice","note":"文中比较小鼠和人类启动蜕膜化的条件。普通实验小鼠通常需要局部刺激，人类在没有胚胎着床时也能启动。","url":"https://pubmed.ncbi.nlm.nih.gov/30377389/","label":"查看出处"},
  19: {"title":"内膜脱落时的修复","source":"Menstrual Fluid Factors · 综述","orig":"Menstrual Fluid Factors Mediate Endometrial Repair｜内膜修复综述","note":"开篇及组织分解部分说明，内膜功能层脱落时，表面修复已在进行。文中所述一生约数百次是概略估算，个体经历有差别。","url":"https://pubmed.ncbi.nlm.nih.gov/36304016/","label":"查看出处"},
  20: {"title":"经前综合征（PMS）","source":"英国国民保健署 · NHS","orig":"NHS｜PMS (premenstrual syndrome)","note":"常见表现包括腹胀、乳房胀痛、疲倦、睡眠变化、易怒和食欲变化。","url":"https://www.nhs.uk/conditions/pre-menstrual-syndrome/","label":"查看出处"},
  21: {"title":"经前烦躁障碍（PMDD）","source":"英国国民保健署 · NHS","orig":"NHS｜PMDD (premenstrual dysphoric disorder)","note":"症状可严重干扰生活，包括抑郁、绝望及轻生念头。页面也列出紧急求助指引。","url":"https://www.nhs.uk/conditions/pmdd-premenstrual-dysphoric-disorder/","label":"查看出处"},
  22: {"title":"如何识别经前障碍","source":"国际经前障碍学会 · 蒙特利尔共识","orig":"国际经前障碍学会 ISPMD｜蒙特利尔共识","note":"见诊断与检测部分。患者与对照之间没有一致的卵巢激素水平差异，单项血液检查不能确诊。诊断需考虑逐日记录与症状缓解期。","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4134928/","label":"查看出处"},
  24: {"title":"别孕烯醇酮与情绪","source":"Hantsoo 与 Epperson · 综述","orig":"Hantsoo 与 Epperson｜Allopregnanolone in premenstrual dysphoric disorder · PMID 32435664","note":"综述讨论别孕烯醇酮与 GABA-A 受体的相互作用，以及部分患者对神经活性类固醇变化的敏感性。机制仍在研究中。","url":"https://pubmed.ncbi.nlm.nih.gov/32435664/","label":"查看出处"},
  25: {"title":"孕酮与睡眠","source":"类固醇激素与睡眠调节综述","orig":"Steroid hormones and sleep regulation｜睡眠机制综述 · PMID 23092405","note":"综述讨论孕酮与睡眠的关系。别孕烯醇酮参与慢波睡眠的部分证据来自动物实验，不能据此判断个人失眠的原因。","url":"https://pubmed.ncbi.nlm.nih.gov/23092405/","label":"查看出处"},
  26: {"title":"原有情绪障碍的经前加重","source":"经前加重（PME）研究综述","orig":"Premenstrual Exacerbations of Mood Disorders: Findings and Knowledge Gaps","note":"生物机制部分描述别孕烯醇酮随孕酮升降。临床部分讨论原有情绪障碍的经前加重（PME）与 PMDD 的鉴别。","url":"https://pubmed.ncbi.nlm.nih.gov/34626258/","label":"查看出处"},
  27: {"title":"为什么要连续记录两个周期？","source":"American Family Physician · 2025","orig":"American Family Physician，2025｜PMS 与 PMDD 临床问答","note":"建议至少连续记录两个周期，观察经前症状、经后变化及对工作、学习和人际关系的影响。","url":"https://www.aafp.org/afp/2025/0400/premenstrual-syndrome-premenstrual-dysphoric-disorder","label":"查看出处"},
  29: {"title":"围绝经期的激素波动","source":"Mayo Clinic","orig":"Mayo Clinic｜Perimenopause，症状与原因","note":"说明围绝经期雌激素水平可能起伏，排卵变得难以预测。","url":"https://www.mayoclinic.org/diseases-conditions/perimenopause/symptoms-causes/syc-20354666","label":"查看出处"},
  30: {"title":"潮热、夜汗与睡眠变化","source":"英国国民保健署 · NHS","orig":"NHS｜Symptoms of menopause and perimenopause","note":"常见症状包括潮热、夜汗、睡眠困难、情绪和注意力变化。","url":"https://www.nhs.uk/conditions/menopause-and-perimenopause/symptoms/","label":"查看出处"},
  31: {"title":"石内都的《Mother’s》","source":"J. Paul Getty Museum · 展览手册，第 8 页","orig":"J. Paul Getty Museum｜石内都展览说明，PDF 第 8 页","note":"“MOTHER’S”一节记录了拍摄母亲皮肤、烫伤疤痕以及母亲去世后拍摄其衣物与日用品的经过。","url":"https://www.getty.edu/art/exhibitions/ishiuchi/ishiuchi_gallery_text.pdf#page=8","label":"展览手册 · PDF"},
  32: {"title":"母亲没用完的红口红","source":"BIOS monthly · 摄影师特写","orig":"BIOS monthly｜石內都，用全身表達愛與痛的攝影師","note":"报道提到梳妆台上没用完的红色口红，以及摄影师使用彩色摄影的缘由。随后问妈妈的两句话是讲述者的联想。","url":"https://www.biosmonthly.com/article/11103","label":"阅读全文"},
  33: {"title":"复方口服避孕药如何起效","source":"StatPearls · 药理学","orig":"StatPearls｜Oral Contraceptive Pills","note":"作用机制一节解释卵巢激素的反馈、卵泡发育受抑、LH 峰受到抑制及宫颈黏液改变。","url":"https://www.ncbi.nlm.nih.gov/books/NBK430882/","label":"查看出处"},
  34: {"title":"单孕激素药的配方差别","source":"美国疾控中心 · CDC","orig":"美国疾控中心 CDC｜Progestin-Only Pills","note":"指南区分不同单孕激素药。含 norethindrone 或 norgestrel 的配方约在一半周期抑制排卵，屈螺酮配方主要通过抑制排卵起效。","url":"https://www.cdc.gov/contraception/hcp/usspr/progestin-only-pills.html","label":"查看出处"},
  36: {"title":"单相与多相药片","source":"Hope House · 性健康服务","orig":"Hope House Sexual Health Services｜Contraception","note":"见“Monophasic 21-day pills”和“Phasic pills”。单相方案的有效药片含相同剂量的激素，多相方案会变换剂量。","url":"https://www.hopehouse.nhs.uk/contraception/","label":"查看出处"},
  37: {"title":"服药与体重变化","source":"Cochrane · 系统综述","orig":"Cochrane｜Effect of birth control pills and patches on weight","note":"综述没有发现明显的大幅体重变化。研究质量不足以排除较小的影响。","url":"https://www.cochrane.org/evidence/CD003987_effect-birth-control-pills-and-patches-weight","label":"查看出处"},
  38: {"title":"经量、痛经与痤疮","source":"世界卫生组织 · WHO","orig":"世界卫生组织｜口服避孕药","note":"资料列出出血减少、痛经缓解及痤疮可能改善。个人反应有差异，痤疮也可能加重。","url":"https://www.who.int/zh/news-room/fact-sheets/detail/oral-contraceptives","label":"查看出处"},
  39: {"title":"凝血过程中的变化","source":"雌激素、孕激素与血栓风险综述","orig":"Estrogen, progestin, and beyond: thrombotic risk and contraceptive choices","note":"凝血机制一节介绍复方激素避孕方法对多种促凝及抗凝蛋白的影响。","url":"https://pubmed.ncbi.nlm.nih.gov/39644023/","label":"查看出处"},
  40: {"title":"每万人每年的静脉血栓风险","source":"欧洲药品管理局 · EMA 风险表","orig":"欧洲药品管理局 EMA｜Combined hormonal contraceptives，风险表","note":"每一万名女性每年发生静脉血栓的人数，未怀孕且不用复方激素避孕方法者约 2 人，含左炔诺孕酮的复方制剂约 5–7 人，含屈螺酮或去氧孕烯的复方制剂约 9–12 人。此处比较的是含雌激素的复方制剂，不能套用到单孕激素宫内节育器。","url":"https://www.ema.europa.eu/en/medicines/human/referrals/combined-hormonal-contraceptives","label":"查看出处"},
  41: {"title":"哪些因素影响用药选择？","source":"美国疾控中心 · 医学适用性标准附录 D","orig":"CDC｜美国避孕方法医学适用性标准，附录 D","note":"在表中查吸烟、高血压、深静脉血栓或肺栓塞病史和伴先兆偏头痛。这些因素影响复方激素避孕方法的适用性，涉及的健康风险并不完全一样。","url":"https://www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html","label":"查看出处"},
  42: {"title":"大脑里的性激素受体","source":"神经影像研究综述","orig":"Estrogen- and progesterone-mediated structural neuroplasticity in women｜神经影像综述","note":"中枢神经系统受体章节讨论雌激素和孕酮信号。受体存在本身不能预测某种避孕药会怎样影响一个人的情绪。","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC5679703/","label":"查看出处"},
  43: {"title":"心理幸福感与抑郁症状","source":"Zethraeus 等 · 2017 随机对照试验","orig":"Zethraeus 等，2017｜复方口服避孕药与心理幸福感，Fertility and Sterility · PMID 28433366","note":"340 名 18–35 岁的健康女性随机分组，332 名完成随访。试验药含炔雌醇 30 微克、左炔诺孕酮 150 微克。三个月后心理幸福感总分的组间差为 −4.12 分（95% 置信区间 −7.18 至 −1.06），抑郁症状评分差异未达统计学显著。积极感受、自我控制和活力属于分项结果。问卷未直接测量对朋友见面的期待。","url":"https://pubmed.ncbi.nlm.nih.gov/28433366/","label":"查看出处"},
  46: {"title":"丹麦队列中的抑郁症诊断","source":"Skovlund 等 · 2016 观察性研究","orig":"Skovlund 等，2016｜Association of Hormonal Contraception With Depression，JAMA Psychiatry","note":"丹麦登记队列共 1,061,997 人，关注首次凭处方领取抗抑郁药与首次抑郁症诊断，青少年中的关联更明显。观察性研究不能单独确立因果关系。","url":"https://pubmed.ncbi.nlm.nih.gov/27680324/","label":"查看出处"},
  49: {"title":"口服避孕药与睾酮","source":"Zimmerman 等 · 系统综述","orig":"Zimmerman 等｜The effect of combined oral contraception on testosterone levels in healthy women","note":"引言解释卵巢、肾上腺及外周转化是女性体内睾酮的来源，绝大部分睾酮与蛋白质结合。综述总计 42 项研究、1,495 名女性，也讨论了卵巢雄激素分泌和性激素结合球蛋白（SHBG）的改变。","url":"https://pubmed.ncbi.nlm.nih.gov/24082040/","label":"查看出处"},
  50: {"title":"睾酮与女性性欲","source":"The Menopause Society","orig":"The Menopause Society｜Testosterone","note":"女性体内的睾酮可能参与性欲调节。血液里的睾酮浓度无法单独衡量一个人的性欲。","url":"https://menopause.org/menopause-glossary/testosterone","label":"查看出处"},
  51: {"title":"「下降 61%」指的是什么？","source":"Zimmerman 等 · 论文表三","orig":"Zimmerman 等｜The effect of combined oral contraception on testosterone levels in healthy women，表三","note":"查看“COC effect on free T”一行。29 项研究、47 个治疗组，服药后与服药前的合并比值为 0.39（95% 置信区间 0.35–0.43），即平均下降约 61%。这里的百分比仅指游离睾酮。","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3845679/#:~:text=COC%20effect%20on%20free%20T","label":"查看表三"},
  52: {"title":"同一项试验，两份报告","source":"A. L. Hirschberg · 2018 会议摘要","orig":"A. L. Hirschberg，2018｜Hormonal contraception and impact on sexuality，会议摘要","note":"研究团队在同一项 340 人的随机试验中报告性功能、心理幸福感和抑郁症状。两篇论文的结果来自同一批受试者，不能当作两次独立验证。","url":"https://pubmed.ncbi.nlm.nih.gov/27525531/","label":"性功能研究"},
  53: {"title":"性欲、性唤起与性愉悦","source":"Zethraeus 等 · 2016 随机对照试验","orig":"Zethraeus 等，2016｜Combined Oral Contraceptives and Sexual Function in Women · PMID 27525531","note":"主要结局是整体性功能总分，组间差异未达统计学显著。性欲、性唤起和性愉悦属于七个次要分项中的三个。高潮分项和令人满意的性活动频率没有显著组间差异。","url":"https://pubmed.ncbi.nlm.nih.gov/27525531/","label":"查看出处"},
  56: {"title":"上一代女性的避孕选择","source":"X. Zhao · 中国 1988 年抽样调查","orig":"X. Zhao｜Contraceptive use in China · PMID 12282932","note":"文中报告了中国 1988 年抽样调查中的避孕方法构成，宫内节育器在当时使用广泛。这只提供历史背景，无法代表每位母亲的经历。","url":"https://pubmed.ncbi.nlm.nih.gov/12282932/","label":"查看出处"},
  57: {"title":"含铜与含孕激素的节育器","source":"世界卫生组织 · WHO","orig":"世界卫生组织｜宫内节育器（IUD）","note":"比较含铜和含左炔诺孕酮的装置，说明作用机制、经量和痛经可能出现的变化。","url":"https://www.who.int/zh/news-room/fact-sheets/detail/intrauterine-devices","label":"查看出处"},
  58: {"title":"铜宫内节育器与排卵","source":"铜 T 型节育器周期研究","orig":"The menstrual cycle in women using an intrauterine device｜铜 T 型节育器研究 · PMID 7439408","note":"研究比较使用铜 T 型节育器与未避孕女性的周期，未发现两组排卵率存在统计学显著差异。","url":"https://pubmed.ncbi.nlm.nih.gov/7439408/","label":"查看出处"},
  60: {"title":"不同方法的典型使用失败率","source":"美国疾控中心 · CDC","orig":"CDC｜Contraception and Birth Control Methods","note":"各方法下的 Typical use failure rate 为典型使用失败率。口服药 7%，外用安全套 13%，皮下埋植 0.1%，铜环 0.8%，含左炔诺孕酮宫内节育器 0.1%–0.4%。页面还说明乳胶安全套能降低多种性传播感染的风险。","url":"https://www.cdc.gov/contraception/about/","label":"查看出处"},
  61: {"title":"第一年的怀孕概率","source":"美国疾控中心 · CDC","orig":"CDC｜Combined Hormonal Contraceptives","note":"开篇明确给出典型使用第一年每 100 人中约 7 人怀孕的时间范围，不能把这个比例理解为单次性行为的风险。","url":"https://www.cdc.gov/contraception/hcp/usspr/combined-hormonal-contraceptives.html","label":"查看出处"},
  62: {"title":"紧急避孕的作用机制","source":"世界卫生组织 · WHO","orig":"世界卫生组织｜紧急避孕","note":"参见「作用机制」一节，区分紧急避孕药与含铜宫内节育器。","url":"https://www.who.int/zh/news-room/fact-sheets/detail/emergency-contraception","label":"查看出处"},
  63: {"title":"排卵与受孕时间","source":"英国国民保健署 · NHS","orig":"NHS｜Periods and fertility in the menstrual cycle","note":"精子在女性生殖道内可能存活数日，排卵时间存在个体与周期间差异。","url":"https://www.nhs.uk/conditions/periods/fertility-in-the-menstrual-cycle/","label":"查看出处"},
  64: {"title":"口服紧急避孕药的局限","source":"英国 FSRH · 临床指南","orig":"英国 FSRH｜Emergency Contraception，临床指南 PDF","note":"指南讨论排卵后口服紧急避孕的局限，并提醒口服紧急避孕药不能继续保护之后发生的无保护性行为。","url":"https://cosrh.org/Common/Uploaded%20files/documents/fsrh-guideline-emergency-contraception03dec2020-amendedjuly2023-11jul.pdf","label":"临床指南 · PDF"},
  68: {"title":"谁在承担避孕的心理负担？","source":"Katrina Kimport · 52 次避孕咨询","orig":"Katrina Kimport｜More Than a Physical Burden: Women’s Mental and Emotional Work in Preventing Pregnancy · PMID 28418714","note":"研究分析美国 52 次避孕咨询，来访者均表示今后不想生育。论文讨论医患对话如何将避孕所需的时间、注意力和情绪负担默认交给女性。最后关于等待的生活场景是讲述者的观察。","url":"https://pubmed.ncbi.nlm.nih.gov/28418714/","label":"查看出处"},
  72: {"title":"The Pill","source":"Loretta Lynn · Fresh Air 访谈","orig":"Loretta Lynn《The Pill》｜Fresh Air 访谈档案，2016 年 3 月 18 日","note":"2016 年 3 月 18 日的节目回顾了这首 1975 年发行的歌，谈到孕妇裙、迷你裙和热裤，也区分了歌中人物与歌手本人的经历。","url":"https://freshairarchive.org/segments/83-songwriter-singer-loretta-lynn-comes-full-circle","label":"阅读访谈"},
  73: {"title":"Hammer","source":"Lorde · Pitchfork 专辑评论","orig":"Lorde《Hammer》｜Pitchfork，5 Takeaways From Lorde’s New Album Virgin","note":"2025 年 6 月 27 日的专辑评论谈到《Hammer》开头有关恋爱与排卵的疑问。这首歌与《The Pill》的发行年份相隔五十年。","url":"https://pitchfork.com/thepitch/takeaways-from-lorde-new-album-virgin/","label":"阅读乐评"},
  74: {"title":"《Hammer》与《Virgin》封面","source":"Lorde × Zan Rowe · ABC 访谈","orig":"Lorde 谈《Hammer》和《Virgin》封面｜澳大利亚广播公司 ABC，2025 年 6 月 26 日","note":"Lorde 回忆了纽约的春天和写下《Hammer》时的身体感受。她也谈到《Virgin》封面上的宫内节育器。","url":"https://www.abc.net.au/news/2025-06-26/lorde-on-now-feeling-brave-and-peaceful/105466048","label":"阅读访谈"},
  75: {"title":"Clearblue","source":"Lorde · Rolling Stone Australia","orig":"Lorde 谈《Clearblue》｜Rolling Stone Australia","note":"报道转述 Lorde 对验孕时复杂感受的描述，并介绍《Virgin》封面骨盆 X 光片上的宫内节育器。","url":"https://au.rollingstone.com/music/music-news/lorde-virgin-song-clearblue-pregnancy-test-77830","label":"阅读报道"},
  76: {"title":"歌里的等待与验孕结果","source":"NYLON · 《Clearblue》乐评","orig":"《Clearblue》的叙事｜NYLON 乐评","note":"文章从等待验孕结果的几分钟写起，梳理了《Clearblue》的叙事。","url":"https://www.nylon.com/entertainment/lorde-clearblue-lyrics-meaning","label":"阅读乐评"}
};
const issue02Tracks = [
  {
    "type": "music",
    "title": "The Pill",
    "artist": "Loretta Lynn",
    "subtitle": "Honky Tonk Girl: The Loretta Lynn Collection",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/04/37/95/043795ab-9377-55b8-ba39-6b77fe71dcf0/06UMGIM04690.rgb.jpg/600x600bb.jpg",
    "links": [
      {
        "label": "Apple Music 试听",
        "labelEn": "Preview on Apple Music",
        "url": "https://music.apple.com/de/album/the-pill/1434914869?i=1434916384"
      }
    ],
    "references": [
      72
    ]
  },
  {
    "type": "music",
    "title": "Hammer",
    "artist": "Lorde",
    "subtitle": "Virgin",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/3c/07/723c07a7-4ff6-b052-927d-6997fff13676/25UMGIM60545.rgb.jpg/600x600bb.jpg",
    "links": [
      {
        "label": "Apple Music 试听",
        "labelEn": "Preview on Apple Music",
        "url": "https://music.apple.com/de/album/hammer/1810905299?i=1810905304"
      }
    ],
    "references": [
      73,
      74
    ]
  },
  {
    "type": "music",
    "title": "Clearblue",
    "artist": "Lorde",
    "subtitle": "Virgin",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/3c/07/723c07a7-4ff6-b052-927d-6997fff13676/25UMGIM60545.rgb.jpg/600x600bb.jpg",
    "links": [
      {
        "label": "Apple Music 试听",
        "labelEn": "Preview on Apple Music",
        "url": "https://music.apple.com/de/album/clearblue/1810905299?i=1810905316"
      }
    ],
    "references": [
      75,
      76
    ]
  },
  {
    "type": "music",
    "title": "Gymnopedie No. 1",
    "artist": "Kevin MacLeod",
    "subtitle": "Erik Satie",
    "cover": "@hormones",
    "links": [
      {
        "label": "Apple Music 试听 · Pascal Rogé 另版演奏",
        "labelEn": "Preview on Apple Music · Pascal Rogé (alternate recording)",
        "url": "https://music.apple.com/de/album/gymnop%C3%A9die-no-1-lent-et-douloureux/1671006981?i=1671007682"
      }
    ],
    "references": [
      0
    ]
  }
];
const issue02Reading=issue02Sections.map(([title,en,left,right])=>({
  type:'sources',title,en,items:[left,right]
}));
window.collections.hormones=[issue02Reading[0],...issue02Tracks,...issue02Reading.slice(1)];
