import type { Locale } from "next-intl";

type Text = Record<Locale, string>;

export type Lesson = { id: string; title: Text };
export type Course = {
  id: string;
  /** Set once its lessons are in `content/courses/<id>/<locale>.mdx`. */
  ready?: boolean;
  title: Text;
  summary: Text;
  lessons: Lesson[];
};

// Course and lesson ids are part of the URL and of saved progress. Never rename them.
export const courses: Course[] = [
  {
    id: "memahami-ai",
    ready: true,
    title: { id: "Mesin di balik AI", en: "The Invisible Machine", "zh-CN": "看不见的机器" },
    summary: {
      id: "Ikuti cara AI belajar dari contoh, menghasilkan teks, dan membuat kesalahan.",
      en: "Explore how AI learns from examples, generates text and makes mistakes.",
      "zh-CN": "探索 AI 如何从示例中学习、生成文字以及为什么会出错。",
    },
    lessons: [
      { id: "kenali", title: { id: "Kirim atau edit?", en: "Send or edit?", "zh-CN": "发送还是编辑？" } },
      { id: "contoh", title: { id: "Burung atau pohon?", en: "Bird or tree?", "zh-CN": "鸟还是树？" } },
      { id: "generatif", title: { id: "Perbaiki judul redaksi", en: "Repair the headline", "zh-CN": "修正标题" } },
      { id: "token", title: { id: "Satu kalimat, dua kamus", en: "One sentence, two dictionaries", "zh-CN": "一句话，两本词典" } },
      { id: "prediksi", title: { id: "Ubah kata berikutnya", en: "Change the next word", "zh-CN": "改变下一个词" } },
      { id: "inferensi", title: { id: "Satu model, tiga foto", en: "One model, three photos", "zh-CN": "一个模型，三张照片" } },
      { id: "kesalahan", title: { id: "Kapan teks melampaui gambar?", en: "When does text overtake images?", "zh-CN": "文本何时超过图片？" } },
      { id: "tantangan", title: { id: "Pulihkan siaran sekolah", en: "Recover the school broadcast", "zh-CN": "恢复校园广播" } },
    ],
  },
  {
    id: "infrastruktur-ai",
    title: { id: "Infrastruktur AI", en: "AI infrastructure", "zh-CN": "AI 基础设施" },
    summary: {
      id: "Telusuri perjalanan prompt, jelajahi pusat data, lalu hitung energi yang dibutuhkan server.",
      en: "Trace a prompt, explore a data center and calculate server energy use.",
      "zh-CN": "追踪提示词，探索数据中心，计算服务器能耗。",
    },
    lessons: [
      { id: "perjalanan", title: { id: "Perjalanan sebuah prompt", en: "The journey of a prompt", "zh-CN": "提示词的旅程" } },
      { id: "pusat-data", title: { id: "Di dalam pusat data", en: "Inside a data center", "zh-CN": "走进数据中心" } },
      { id: "prosesor", title: { id: "CPU, GPU, dan kerja paralel", en: "CPUs, GPUs and parallel work", "zh-CN": "CPU、GPU 与并行计算" } },
      { id: "daya", title: { id: "Dari watt ke watt-jam", en: "From watts to watt-hours", "zh-CN": "从瓦到瓦时" } },
      { id: "panas", title: { id: "Ke mana energi berpindah?", en: "Where does the energy go?", "zh-CN": "能量去了哪里？" } },
      { id: "pendingin", title: { id: "Menelusuri jalur pendinginan", en: "Tracing the cooling path", "zh-CN": "追踪冷却路径" } },
      { id: "perangkat", title: { id: "Kapan server perlu diganti?", en: "When should a server be replaced?", "zh-CN": "何时更换服务器？" } },
      { id: "tantangan", title: { id: "Tantangan akhir · Lab suara", en: "Final challenge · Sound lab", "zh-CN": "最终挑战 · 声音实验室" } },
    ],
  },
  {
    id: "jejak-lingkungan-ai",
    title: { id: "Jejak Lingkungan AI", en: "The environmental footprint of AI", "zh-CN": "AI 的环境足迹" },
    summary: {
      id: "Bandingkan energi, emisi, dan air. Uji klaim tentang satu prompt dengan data dan CarbsCulator.",
      en: "Compare energy, emissions and water. Test claims about a prompt using data and CarbsCulator.",
      "zh-CN": "比较能耗、排放与耗水量，利用数据和 CarbsCulator 核查单次请求的环境影响。",
    },
    lessons: [
      { id: "energi", title: { id: "Energi satu sesi", en: "Energy per session", "zh-CN": "一次运行的能耗" } },
      { id: "tugas", title: { id: "Teks atau gambar?", en: "Text or images?", "zh-CN": "文字还是图像？" } },
      { id: "karbon", title: { id: "Dari listrik ke emisi", en: "From electricity to emissions", "zh-CN": "从用电到排放" } },
      { id: "lokasi", title: { id: "Jakarta dan Singapura", en: "Jakarta and Singapore", "zh-CN": "雅加达与新加坡" } },
      { id: "waktu", title: { id: "Kapan tugas dijalankan?", en: "When should a job run?", "zh-CN": "何时运行任务？" } },
      { id: "air", title: { id: "Dua jalur konsumsi air", en: "Two pathways for water use", "zh-CN": "两条耗水途径" } },
      { id: "produksi", title: { id: "Emisi sebelum server menyala", en: "Emissions before startup", "zh-CN": "开机前的排放" } },
      { id: "siklus", title: { id: "Daur hidup AI", en: "The AI lifecycle", "zh-CN": "AI 生命周期" } },
      { id: "prompt", title: { id: "Bisakah satu prompt diukur?", en: "Measuring a single prompt", "zh-CN": "能测量单次请求吗？" } },
      { id: "klaim", title: { id: "Periksa klaim viral", en: "Investigate a viral claim", "zh-CN": "核查热门说法" } },
      { id: "kalkulator", title: { id: "Membaca CarbsCulator", en: "Reading CarbsCulator", "zh-CN": "解读 CarbsCulator" } },
      { id: "tantangan", title: { id: "Tantangan akhir · Audit energi", en: "Final challenge · Energy audit", "zh-CN": "最终挑战 · 能源审计" } },
    ],
  },
  {
    id: "memilih-alat",
    title: { id: "Memilih Alat yang Tepat", en: "Making better decisions", "zh-CN": "选择合适的工具" },
    summary: {
      id: "Pilih alat untuk tugas sekolah, lindungi data pribadi, dan pertimbangkan mutu serta energi.",
      en: "Choose tools for schoolwork, protect personal data and weigh quality against energy use.",
      "zh-CN": "为校园任务选择工具，保护个人信息，权衡质量与能耗。",
    },
    lessons: [
      { id: "tujuan", title: { id: "Apa tujuan tugasmu?", en: "What is your goal?", "zh-CN": "任务目标是什么？" } },
      { id: "alat", title: { id: "Kalkulator, pencarian, atau AI?", en: "Calculator, search or AI?", "zh-CN": "计算器、搜索还是 AI？" } },
      { id: "model", title: { id: "Memilih model", en: "Choosing a model", "zh-CN": "选择模型" } },
      { id: "akurasi", title: { id: "Saat informasi berubah", en: "When information changes", "zh-CN": "信息发生变化时" } },
      { id: "privasi", title: { id: "Data apa yang perlu dibagikan?", en: "What should you share?", "zh-CN": "需要分享哪些信息？" } },
      { id: "prioritas", title: { id: "Mutu, waktu, dan energi", en: "Quality, time and energy", "zh-CN": "质量、时间与能耗" } },
      { id: "tantangan", title: { id: "Tantangan akhir · Pameran sekolah", en: "Final challenge · School exhibition", "zh-CN": "最终挑战 · 校园展览" } },
    ],
  },
  {
    id: "ai-efisien",
    title: { id: "Menggunakan AI secara Efisien", en: "Using AI efficiently", "zh-CN": "高效使用 AI" },
    summary: {
      id: "Rakit prompt, perbaiki respons, lalu periksa hasil tanpa mengulang seluruh pekerjaan.",
      en: "Build prompts, revise responses and verify results without starting over.",
      "zh-CN": "组合提示词，修改回答并核实结果，减少重复工作。",
    },
    lessons: [
      { id: "hasil", title: { id: "Tentukan hasil akhir", en: "Define the outcome", "zh-CN": "明确目标" } },
      { id: "konteks", title: { id: "Pilih konteks yang relevan", en: "Choose relevant context", "zh-CN": "选择相关背景" } },
      { id: "format", title: { id: "Atur bentuk jawaban", en: "Shape the response", "zh-CN": "指定输出格式" } },
      { id: "rakit", title: { id: "Rakit prompt", en: "Prompt playground", "zh-CN": "组合提示词" } },
      { id: "riwayat", title: { id: "Kelola riwayat percakapan", en: "Manage conversation history", "zh-CN": "管理对话历史" } },
      { id: "revisi", title: { id: "Revisi atau buat ulang?", en: "Revise or regenerate?", "zh-CN": "修改还是重新生成？" } },
      { id: "verifikasi", title: { id: "Cek klaim dalam draf", en: "Verify the draft", "zh-CN": "核实草稿" } },
      { id: "alur", title: { id: "Bandingkan alur kerja", en: "Compare workflows", "zh-CN": "比较工作流程" } },
      { id: "tantangan", title: { id: "Tantangan akhir · Perpustakaan", en: "Final challenge · Library", "zh-CN": "最终挑战 · 图书馆" } },
    ],
  },
  {
    id: "kebiasaan-berkelanjutan",
    title: { id: "Membangun Kebiasaan Berkelanjutan", en: "Building sustainable habits", "zh-CN": "培养可持续习惯" },
    summary: {
      id: "Baca pola aktivitas AI, coba satu perubahan selama tujuh hari, lalu bandingkan mutu hasilnya.",
      en: "Read AI activity patterns, try a change for seven days and compare quality.",
      "zh-CN": "观察 AI 使用规律，尝试七天的改变并比较成果质量。",
    },
    lessons: [
      { id: "inventaris", title: { id: "Kenali pola penggunaan", en: "Spot usage patterns", "zh-CN": "识别使用规律" } },
      { id: "tracker", title: { id: "Membaca data Tracker", en: "Reading Tracker data", "zh-CN": "解读 Tracker 数据" } },
      { id: "pengulangan", title: { id: "Mengapa kita mengulang?", en: "Why try again?", "zh-CN": "为什么要重试？" } },
      { id: "target", title: { id: "Pilih target yang terukur", en: "Set a measurable goal", "zh-CN": "设定可衡量的目标" } },
      { id: "jurnal", title: { id: "Jurnal tujuh hari", en: "Seven-day journal", "zh-CN": "七天记录" } },
      { id: "evaluasi", title: { id: "Apakah hasilnya membaik?", en: "Did the results improve?", "zh-CN": "效果改善了吗？" } },
      { id: "tantangan", title: { id: "Tantangan akhir · Rencana pribadi", en: "Final challenge · Personal plan", "zh-CN": "最终挑战 · 个人计划" } },
    ],
  },
  {
    id: "ai-untuk-keberlanjutan",
    title: { id: "AI untuk Keberlanjutan", en: "AI for sustainability", "zh-CN": "用 AI 助力可持续发展" },
    summary: {
      id: "Uji manfaat AI untuk energi, satwa, sampah, dan iklim. Rancang percobaan untuk sekolahmu.",
      en: "Explore AI for energy, wildlife, waste and climate. Design a school experiment.",
      "zh-CN": "探索 AI 在能源、野生动物、垃圾和气候方面的应用，设计校园实验。",
    },
    lessons: [
      { id: "manfaat", title: { id: "Apa yang benar-benar berubah?", en: "What actually changes?", "zh-CN": "真正改变了什么？" } },
      { id: "surya", title: { id: "Merencanakan pemakaian energi surya", en: "Planning for solar power", "zh-CN": "规划太阳能利用" } },
      { id: "satwa", title: { id: "Mendeteksi burung di kebun", en: "Detecting birds in the garden", "zh-CN": "识别花园里的鸟" } },
      { id: "sampah", title: { id: "Memilah sampah kantin", en: "Sorting cafeteria waste", "zh-CN": "食堂垃圾分类" } },
      { id: "iklim", title: { id: "Membaca perubahan suhu", en: "Interpreting temperature changes", "zh-CN": "解读气温变化" } },
      { id: "dampak", title: { id: "Ketika penghematan hilang", en: "When savings disappear", "zh-CN": "节能效果何时消失" } },
      { id: "rancangan", title: { id: "Rancang percobaan di sekolah", en: "Design a school experiment", "zh-CN": "设计校园实验" } },
      { id: "tantangan", title: { id: "Tantangan akhir · Taman sekolah", en: "Final challenge · School garden", "zh-CN": "最终挑战 · 校园花园" } },
    ],
  },
];

export function findCourse(id: string) {
  return courses.find((course) => course.id === id);
}
