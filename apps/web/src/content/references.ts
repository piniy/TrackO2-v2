import type { Locale } from "next-intl";

type Text = Record<Locale, string>;
type Reference = { title: string; author: string; year: string; url: string; use: Text; limit: Text };
type Group = { id: string; title: Text; items: Reference[] };

// Only sources that a figure or lesson on this site relies on.
export const referenceGroups: Group[] = [
  {
    id: "kalkulator",
    title: {
      id: "Angka di CarbsCulator dan Lab Jejak",
      en: "Figures in CarbsCulator and the Footprint Lab",
      "zh-CN": "CarbsCulator 与足迹实验室的数据",
    },
    items: [
      {
        title: "How Hungry is AI? Benchmarking Energy, Water, and Carbon Footprint of LLM Inference",
        author: "Jegham dkk.",
        year: "2025",
        url: "https://arxiv.org/abs/2505.09598",
        use: {
          id: "Energi 25 model untuk permintaan pendek, sedang, dan panjang.",
          en: "Energy of 25 models for short, medium and long requests.",
          "zh-CN": "25 个模型在短、中、长请求下的能耗。",
        },
        limit: {
          id: "Diperkirakan dari kecepatan API dan dugaan perangkat keras, bukan diukur langsung.",
          en: "Estimated from API speed and assumed hardware, not measured directly.",
          "zh-CN": "根据 API 速度和推测的硬件估算，并非直接测量。",
        },
      },
      {
        title: "AI Index Report 2026: Research and Development",
        author: "Stanford HAI",
        year: "2026",
        url: "https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_1_research_development.pdf",
        use: {
          id: "Energi 12 model tambahan untuk permintaan sedang.",
          en: "Energy of 12 more models for medium requests.",
          "zh-CN": "另外 12 个模型在中等长度请求下的能耗。",
        },
        limit: {
          id: "Hanya satu panjang permintaan, tanpa rentang ketidakpastian.",
          en: "One request length only, without an uncertainty range.",
          "zh-CN": "只有一种请求长度，没有不确定性范围。",
        },
      },
      {
        title: "Electricity Carbon Intensity by Country",
        author: "Ember, BizStats Dashboard",
        year: "2025",
        url: "https://www.bizstats-dashboard.com/en/macro/ranking/electricity_carbon_intensity/2025/",
        use: {
          id: "Emisi per kWh listrik di 95 negara.",
          en: "Emissions per kWh of electricity in 95 countries.",
          "zh-CN": "95 个国家和地区每千瓦时电力的排放。",
        },
        limit: {
          id: "Rata-rata tahunan negara, bukan listrik pusat data tertentu.",
          en: "Annual country averages, not the supply of a specific data center.",
          "zh-CN": "各国年度平均值，不代表某个数据中心的用电。",
        },
      },
    ],
  },
  {
    id: "energi",
    title: { id: "Energi dan emisi", en: "Energy and emissions", "zh-CN": "能耗与排放" },
    items: [
      {
        title: "Power Hungry Processing: Watts Driving the Cost of AI Deployment?",
        author: "Luccioni, Jernite & Strubell",
        year: "2024",
        url: "https://arxiv.org/abs/2311.16863",
        use: {
          id: "Perbandingan energi antarjenis tugas AI di pelajaran dan game.",
          en: "Energy comparisons between AI tasks in lessons and games.",
          "zh-CN": "课程和游戏中不同 AI 任务的能耗比较。",
        },
        limit: {
          id: "Berlaku untuk model dan perangkat yang diuji, bukan semua layanan AI.",
          en: "Applies to the models and hardware tested, not every AI service.",
          "zh-CN": "仅适用于受测的模型和硬件，不代表所有 AI 服务。",
        },
      },
      {
        title: "Measuring the environmental impact of delivering AI at Google Scale",
        author: "Elsworth dkk., Google",
        year: "2025",
        url: "https://arxiv.org/abs/2508.15734",
        use: {
          id: "Median energi prompt teks Gemini Apps di CarbsCulator dan pelajaran.",
          en: "The median energy of a Gemini Apps text prompt in CarbsCulator and lessons.",
          "zh-CN": "CarbsCulator 和课程中 Gemini Apps 文本提示的能耗中位数。",
        },
        limit: {
          id: "Dilaporkan sendiri oleh penyedia, untuk satu produk pada Mei 2025.",
          en: "Reported by the provider itself, for one product in May 2025.",
          "zh-CN": "由服务商自行公布，仅针对 2025 年 5 月的一款产品。",
        },
      },
      {
        title: "Energy and AI: Energy demand from AI",
        author: "International Energy Agency",
        year: "2025",
        url: "https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai",
        use: {
          id: "Kebutuhan listrik seluruh pusat data dan proyeksinya.",
          en: "Electricity demand of all data centers and its projections.",
          "zh-CN": "全部数据中心的用电需求及预测。",
        },
        limit: {
          id: "Mencakup layanan selain AI. Angka masa depan adalah proyeksi.",
          en: "Includes services other than AI. Future figures are projections.",
          "zh-CN": "包含 AI 以外的服务。未来数据为预测值。",
        },
      },
      {
        title: "Region carbon info 2024",
        author: "Google Cloud",
        year: "2024",
        url: "https://github.com/GoogleCloudPlatform/region-carbon-info/blob/main/data/yearly/2024.csv",
        use: {
          id: "Emisi listrik Jakarta dan Singapura di pelajaran.",
          en: "Electricity emissions of Jakarta and Singapore in a lesson.",
          "zh-CN": "课程中雅加达与新加坡的用电排放。",
        },
        limit: {
          id: "Rata-rata jaringan listrik, berbeda dari angka negara milik Ember.",
          en: "Grid averages that differ from Ember's country figures.",
          "zh-CN": "电网平均值，与 Ember 的国家数据不同。",
        },
      },
    ],
  },
  {
    id: "air",
    title: { id: "Air", en: "Water", "zh-CN": "用水" },
    items: [
      {
        title: "Making AI Less “Thirsty”: Uncovering and Addressing the Secret Water Footprint of AI Models",
        author: "Li, Yang, Islam & Ren",
        year: "2025",
        url: "https://arxiv.org/abs/2304.03271",
        use: {
          id: "Air untuk pendinginan dan pembangkit listrik di game Isi Botolnya.",
          en: "Water for cooling and power generation in the Fill the Bottle game.",
          "zh-CN": "“装满水瓶”游戏中冷却和发电的用水。",
        },
        limit: {
          id: "Skenario GPT-3. Angka Indonesia adalah proyeksi.",
          en: "A GPT-3 scenario. The Indonesia figure is a projection.",
          "zh-CN": "基于 GPT-3 的情景。印度尼西亚的数据为预测值。",
        },
      },
      {
        title: "Aqueduct 4.0: Updated Decision-Relevant Global Water Risk Indicators",
        author: "Kuzma dkk., World Resources Institute",
        year: "2023",
        url: "https://www.wri.org/research/aqueduct-40-updated-decision-relevant-global-water-risk-indicators",
        use: {
          id: "Bacaan tentang mengapa lokasi menentukan dampak pemakaian air.",
          en: "Reading on why location shapes the impact of water use.",
          "zh-CN": "延伸阅读：为何地点会影响用水的后果。",
        },
        limit: {
          id: "Mengukur risiko air suatu wilayah, bukan air satu layanan AI.",
          en: "Rates the water risk of a region, not the water of one AI service.",
          "zh-CN": "评估地区的水风险，而非某项 AI 服务的用水。",
        },
      },
    ],
  },
];
