export const courses = [{
  id: 'perjalanan-ai',
  route: 'course-perjalanan-ai',
  title: 'Apa yang terjadi saat kamu menekan Kirim?',
  summary: 'Ikuti perjalanan permintaan dari perangkatmu ke pusat data dan kembali.',
  summaryEn: 'Follow a request from your device to a data centre and back.',
  summaryZh: '了解请求如何从设备传到数据中心，以及回答如何返回。',
  chapters: [
    { id: 'perjalanan', title: ['Perjalanan permintaan', 'A request’s journey', '请求的传递过程'] },
    { id: 'model', title: ['Melatih dan memakai model', 'Training and using a model', '训练与使用模型'] },
    { id: 'energi', title: ['Listrik, panas, dan pendinginan', 'Electricity, heat, and cooling', '电力、发热与冷却'] },
  ],
  titleEn: 'What happens when you press Send?',
  titleZh: '按下发送后会发生什么？',
}, {
  id: 'susun-prompt',
  route: 'course-susun-prompt',
  titleEn: "How do you ask for the result you need?",
  titleZh: "如何提出请求以获得所需结果？",
  summaryEn: 'Write instructions that keep the facts and meet the requested format.',
  summaryZh: '编写保留事实并符合格式要求的指令。',
  chapters: [
    { id: "penerima", title: ["Tujuan dan pembaca","Purpose and audience","目的与受众"] },
    { id: "fakta", title: ["Konteks dan fakta","Context and facts","背景与事实"] },
    { id: "batas", title: ["Batas informasi","Limits of the source","信息边界"] },
    { id: "format", title: ["Format, pemeriksaan, dan revisi","Format, review, and revision","格式、核对与修订"] },
  ],
  title: 'Bagaimana meminta hasil yang kamu butuhkan?',
  summary: 'Susun instruksi yang mempertahankan fakta dan memenuhi format tugas.',
  lessons: [{
    id: 'susun-prompt',
    title: 'Susun prompt',
    href: './susun-prompt.html',
    version: 1,
    positions: ['main', 'cleanup', 'library'],
  }],
}];

courses.push({
  id: "energi-ai",
  route: "course-energi-ai",
  title: "Apakah semua tugas AI memakai energi yang sama?",
  titleEn: "Do all AI tasks use the same energy?",
  titleZh: "不同 AI 任务的耗能相同吗？",
  summary: "Baca grafik energi dan uji pengaruh jumlah inferensi.",
  summaryEn: "Read an energy chart and test the effect of inference count.",
  summaryZh: "阅读能耗图表，测试推理次数的影响。",
  chapters: [
    { id: "jenis-tugas", title: ["Bandingkan jenis tugas","Compare task types","比较任务类型"] },
    { id: "baca-grafik", title: ["Baca grafik dan satuan","Read the chart and units","阅读图表与单位"] },
    { id: "eksperimen", title: ["Ubah satu variabel","Change one variable","只改变一个变量"] },
  ],
});

courses.push({
  id: "jejak-karbon-air",
  route: "course-jejak-karbon-air",
  title: "Dari mana emisi dan jejak air berasal?",
  titleEn: "Where do emissions and water use come from?",
  titleZh: "碳排放与用水来自哪里？",
  summary: "Ubah intensitas karbon dan telusuri dua jalur penggunaan air.",
  summaryEn: "Change carbon intensity and trace two water pathways.",
  summaryZh: "改变碳强度，追踪两种用水途径。",
  chapters: [
    { id: "listrik", title: ["Sumber listrik","Electricity sources","电力来源"] },
    { id: "karbon", title: ["Intensitas karbon","Carbon intensity","碳强度"] },
    { id: "pendinginan", title: ["Pendinginan dan air","Cooling and water","冷却与用水"] },
    { id: "dua-jalur", title: ["Air langsung dan tidak langsung","Direct and indirect water","直接与间接用水"] },
  ],
});

courses.push({
  id: "pilih-ai",
  route: "course-pilih-ai",
  title: "Kapan AI membantu?",
  titleEn: "When does AI help?",
  titleZh: "什么时候适合使用 AI？",
  summary: "Pilih alat, lindungi informasi, dan periksa klaim.",
  summaryEn: "Choose a tool, protect information, and check claims.",
  summaryZh: "选择工具、保护信息并核对说法。",
  chapters: [
    { id: "alat", title: ["Pilih cara untuk tugas","Choose an approach","为任务选择方法"] },
    { id: "periksa", title: ["Lindungi informasi dan cek jawaban","Protect information and check the answer","保护信息并核对回答"] },
    { id: "revisi", title: ["Perbaiki klaim yang berlebihan","Repair an unsupported claim","修正缺少依据的说法"] },
  ],
});

courses.push({
  id: "kebiasaan-ai",
  route: "course-kebiasaan-ai",
  title: "Apa yang bisa kamu ubah minggu ini?",
  titleEn: "What can you change this week?",
  titleZh: "本周你可以改变什么？",
  summary: "Bandingkan kebiasaan lewat data contoh dan rencanakan cara mengujinya.",
  summaryEn: "Compare sample habits and plan how to test a change.",
  summaryZh: "用示例数据比较习惯，并计划如何检验变化。",
  chapters: [
    { id: "baca-estimasi", title: ["Baca estimasi","Read an estimate","读懂估算"] },
    { id: "bandingkan", title: ["Bandingkan dua kebiasaan","Compare two habits","比较两种习惯"] },
    { id: "tindakan", title: ["Rencanakan tindakan","Plan what to observe","制定观察计划"] },
  ],
});

export const featuredCourses = [
  {
    id: 'kapan-perlu-ai', route: 'course-kapan-perlu-ai', featured: true,
    title: 'Kapan perlu AI?', titleEn: 'When do you need AI?', titleZh: '什么时候需要 AI？',
    summary: 'Pilih cara yang cocok untuk tugasmu dan kenali kapan hasilnya perlu dicek.',
    summaryEn: 'Choose an approach for your task and know when to verify the result.',
    summaryZh: '为任务选择合适的方法，并知道何时需要核对结果。',
    chapters: [
      { id: 'pilih-cara', title: ['Pilih cara untuk tugasmu', 'Choose an approach for your task', '为任务选择方法'] },
      { id: 'setelah-kirim', title: ['Apa yang terjadi setelah Kirim?', 'What happens after Send?', '按下发送后会发生什么？'] },
      { id: 'cek-hasil', title: ['Kapan hasil perlu dicek?', 'When should you check the result?', '何时需要核对结果？'] },
    ],
  },
  {
    id: 'berapa-jejaknya', route: 'course-berapa-jejaknya', featured: true,
    title: 'Berapa jejaknya?', titleEn: 'How big is the footprint?', titleZh: '环境足迹有多大？',
    summary: 'Bandingkan contoh energi, emisi, dan air sambil membaca batas datanya.',
    summaryEn: 'Compare energy, emissions, and water examples and interpret their limits.',
    summaryZh: '比较能耗、排放和用水的案例，并了解数据的适用范围。',
    chapters: [
      { id: 'listrik-dan-emisi', title: ['Listrik sama, emisi sama?', 'Same electricity, same emissions?', '用电相同，排放相同吗？'] },
      { id: 'energi-per-tugas', title: ['Bandingkan energi dua tugas', 'Compare the energy of two tasks', '比较两种任务的能耗'] },
      { id: 'dua-jalur-air', title: ['Ke mana air digunakan?', 'Where is the water used?', '水用在哪里？'] },
      { id: 'skala-estimasi', title: ['Baca skala dan batas estimasi', 'Read the scale and limits of estimates', '理解估算的尺度和范围'] },
    ],
  },
  {
    id: 'pakai-ai-bijak', route: 'course-pakai-ai-bijak', featured: true,
    title: 'Bagaimana memakai AI dengan bijak?', titleEn: 'How can you use AI responsibly?', titleZh: '如何负责任地使用 AI？',
    summary: 'Susun permintaan, cek klaim terhadap sumber, dan coba satu kebiasaan baru.',
    summaryEn: 'Build a request, check claims against a source, and try a new habit.',
    summaryZh: '编写请求，依据来源核对说法，并尝试一个新习惯。',
    chapters: [
      { id: 'beri-konteks', title: ['Pilih konteks yang perlu dibagikan', 'Choose what context to share', '选择需要分享的背景信息'] },
      { id: 'susun-instruksi', title: ['Susun instruksi untuk poster', 'Build instructions for a poster', '为海报编写指令'] },
      { id: 'periksa-klaim', title: ['Periksa dan perbaiki klaim', 'Check and correct a claim', '核对并修正说法'] },
      { id: 'uji-kebiasaan', title: ['Uji satu kebiasaan baru', 'Try one new habit', '尝试一个新习惯'] },
    ],
  },
];

export const foundations = {
  id:'memahami-ai', route:'course-memahami-ai', featured:true, focused:true,
  title:'Mesin di balik AI', titleEn:'The Invisible Machine', titleZh:'看不见的机器',
  summary:'Ikuti cara AI belajar dari contoh, menghasilkan teks, dan membuat kesalahan.',
  summaryEn:'Explore how AI learns from examples, generates text and makes mistakes.',
  summaryZh:'探索 AI 如何从示例中学习、生成文字以及为什么会出错。',
  chapters:[
    {id:'kenali',title:["Kirim atau edit?","Send or edit?","发送还是编辑？"]},
    {id:'contoh',title:["Burung atau pohon?","Bird or tree?","鸟还是树？"]},
    {id:'generatif',title:["Perbaiki judul redaksi","Repair the headline","修正标题"]},
    {id:'token',title:["Satu kalimat, dua kamus","One sentence, two dictionaries","一句话，两本词典"]},
    {id:'prediksi',title:["Ubah kata berikutnya","Change the next word","改变下一个词"]},
    {id:'inferensi',title:["Satu model, tiga foto","One model, three photos","一个模型，三张照片"]},
    {id:'kesalahan',title:["Kapan teks melampaui gambar?","When does text overtake images?","文本何时超过图片？"]},
    {id:'tantangan',title:["Pulihkan siaran sekolah","Recover the school broadcast","恢复校园广播"]},
  ],
};
export const infrastructure = {
  id:'infrastruktur-ai', route:'course-infrastruktur-ai', featured:true, focused:true,
  title:'Infrastruktur AI', titleEn:'AI infrastructure', titleZh:'AI 基础设施',
  summary:'Telusuri perjalanan prompt, jelajahi pusat data, lalu hitung energi yang dibutuhkan server.',
  summaryEn:'Trace a prompt, explore a data center and calculate server energy use.',
  summaryZh:'追踪提示词，探索数据中心，计算服务器能耗。',
  chapters:[
    {id:'perjalanan',title:['Perjalanan sebuah prompt','The journey of a prompt','提示词的旅程']},
    {id:'pusat-data',title:['Di dalam pusat data','Inside a data center','走进数据中心']},
    {id:'prosesor',title:['CPU, GPU, dan kerja paralel','CPUs, GPUs and parallel work','CPU、GPU 与并行计算']},
    {id:'daya',title:['Dari watt ke watt-jam','From watts to watt-hours','从瓦到瓦时']},
    {id:'panas',title:['Ke mana energi berpindah?','Where does the energy go?', '能量去了哪里？']},
    {id:'pendingin',title:['Menelusuri jalur pendinginan','Tracing the cooling path','追踪冷却路径']},
    {id:'perangkat',title:['Kapan server perlu diganti?', 'When should a server be replaced?', '何时更换服务器？']},
    {id:'tantangan',title:['Tantangan akhir · Lab suara','Final challenge · Sound lab','最终挑战 · 声音实验室']},
  ],
};
export const footprint = {
  id:'jejak-lingkungan-ai', route:'course-jejak-lingkungan-ai', featured:true, focused:true,
  title:'Jejak Lingkungan AI', titleEn:'The environmental footprint of AI', titleZh:'AI 的环境足迹',
  summary:'Bandingkan energi, emisi, dan air. Uji klaim tentang satu prompt dengan data dan CarbsCulator.',
  summaryEn:'Compare energy, emissions and water. Test claims about a prompt using data and CarbsCulator.',
  summaryZh:'比较能耗、排放与耗水量，利用数据和 CarbsCulator 核查单次请求的环境影响。',
  chapters:[
    {id:'energi',title:['Energi satu sesi','Energy per session','一次运行的能耗']},
    {id:'tugas',title:['Teks atau gambar?', 'Text or images?', '文字还是图像？']},
    {id:'karbon',title:['Dari listrik ke emisi','From electricity to emissions','从用电到排放']},
    {id:'lokasi',title:['Jakarta dan Singapura','Jakarta and Singapore','雅加达与新加坡']},
    {id:'waktu',title:['Kapan tugas dijalankan?', 'When should a job run?', '何时运行任务？']},
    {id:'air',title:['Dua jalur konsumsi air','Two pathways for water use','两条耗水途径']},
    {id:'produksi',title:['Emisi sebelum server menyala','Emissions before startup','开机前的排放']},
    {id:'siklus',title:['Daur hidup AI','The AI lifecycle','AI 生命周期']},
    {id:'prompt',title:['Bisakah satu prompt diukur?', 'Measuring a single prompt','能测量单次请求吗？']},
    {id:'klaim',title:['Periksa klaim viral','Investigate a viral claim','核查热门说法']},
    {id:'kalkulator',title:['Membaca CarbsCulator','Reading CarbsCulator','解读 CarbsCulator']},
    {id:'tantangan',title:['Tantangan akhir · Audit energi','Final challenge · Energy audit','最终挑战 · 能源审计']},
  ],
};
export const decisions = {
  id:'memilih-alat', route:'course-memilih-alat', featured:true, focused:true,
  title:'Memilih Alat yang Tepat', titleEn:'Making better decisions', titleZh:'选择合适的工具',
  summary:'Pilih alat untuk tugas sekolah, lindungi data pribadi, dan pertimbangkan mutu serta energi.',
  summaryEn:'Choose tools for schoolwork, protect personal data and weigh quality against energy use.',
  summaryZh:'为校园任务选择工具，保护个人信息，权衡质量与能耗。',
  chapters:[
    {id:'tujuan',title:['Apa tujuan tugasmu?', 'What is your goal?', '任务目标是什么？']},
    {id:'alat',title:['Kalkulator, pencarian, atau AI?', 'Calculator, search or AI?', '计算器、搜索还是 AI？']},
    {id:'model',title:['Memilih model','Choosing a model','选择模型']},
    {id:'akurasi',title:['Saat informasi berubah','When information changes','信息发生变化时']},
    {id:'privasi',title:['Data apa yang perlu dibagikan?', 'What should you share?', '需要分享哪些信息？']},
    {id:'prioritas',title:['Mutu, waktu, dan energi','Quality, time and energy','质量、时间与能耗']},
    {id:'tantangan',title:['Tantangan akhir · Pameran sekolah','Final challenge · School exhibition','最终挑战 · 校园展览']},
  ],
};
export const efficient = {
  id:'ai-efisien', route:'course-ai-efisien', featured:true, focused:true,
  title:'Menggunakan AI secara Efisien', titleEn:'Using AI efficiently', titleZh:'高效使用 AI',
  summary:'Rakit prompt, perbaiki respons, lalu periksa hasil tanpa mengulang seluruh pekerjaan.',
  summaryEn:'Build prompts, revise responses and verify results without starting over.',
  summaryZh:'组合提示词，修改回答并核实结果，减少重复工作。',
  chapters:[
    {id:'hasil',title:['Tentukan hasil akhir','Define the outcome','明确目标']},
    {id:'konteks',title:['Pilih konteks yang relevan','Choose relevant context','选择相关背景']},
    {id:'format',title:['Atur bentuk jawaban','Shape the response','指定输出格式']},
    {id:'rakit',title:['Rakit prompt','Prompt playground','组合提示词']},
    {id:'riwayat',title:['Kelola riwayat percakapan','Manage conversation history','管理对话历史']},
    {id:'revisi',title:['Revisi atau buat ulang?', 'Revise or regenerate?', '修改还是重新生成？']},
    {id:'verifikasi',title:['Cek klaim dalam draf','Verify the draft','核实草稿']},
    {id:'alur',title:['Bandingkan alur kerja','Compare workflows','比较工作流程']},
    {id:'tantangan',title:['Tantangan akhir · Perpustakaan','Final challenge · Library','最终挑战 · 图书馆']},
  ],
};
export const habits = {
  id:'kebiasaan-berkelanjutan', route:'course-kebiasaan-berkelanjutan', featured:true, focused:true,
  title:'Membangun Kebiasaan Berkelanjutan', titleEn:'Building sustainable habits', titleZh:'培养可持续习惯',
  summary:'Baca pola aktivitas AI, coba satu perubahan selama tujuh hari, lalu bandingkan mutu hasilnya.',
  summaryEn:'Read AI activity patterns, try a change for seven days and compare quality.',
  summaryZh:'观察 AI 使用规律，尝试七天的改变并比较成果质量。',
  chapters:[
    {id:'inventaris',title:['Kenali pola penggunaan','Spot usage patterns','识别使用规律']},
    {id:'tracker',title:['Membaca data Tracker','Reading Tracker data','解读 Tracker 数据']},
    {id:'pengulangan',title:['Mengapa kita mengulang?', 'Why try again?', '为什么要重试？']},
    {id:'target',title:['Pilih target yang terukur','Set a measurable goal','设定可衡量的目标']},
    {id:'jurnal',title:['Jurnal tujuh hari','Seven-day journal','七天记录']},
    {id:'evaluasi',title:['Apakah hasilnya membaik?', 'Did the results improve?', '效果改善了吗？']},
    {id:'tantangan',title:['Tantangan akhir · Rencana pribadi','Final challenge · Personal plan','最终挑战 · 个人计划']},
  ],
};
export const sustainability = {
  id:'ai-untuk-keberlanjutan', route:'course-ai-untuk-keberlanjutan', featured:true, focused:true,
  title:'AI untuk Keberlanjutan', titleEn:'AI for sustainability', titleZh:'用 AI 助力可持续发展',
  summary:'Uji manfaat AI untuk energi, satwa, sampah, dan iklim. Rancang percobaan untuk sekolahmu.',
  summaryEn:'Explore AI for energy, wildlife, waste and climate. Design a school experiment.',
  summaryZh:'探索 AI 在能源、野生动物、垃圾和气候方面的应用，设计校园实验。',
  chapters:[
    {id:'manfaat',title:['Apa yang benar-benar berubah?', 'What actually changes?', '真正改变了什么？']},
    {id:'surya',title:['Merencanakan pemakaian energi surya','Planning for solar power','规划太阳能利用']},
    {id:'satwa',title:['Mendeteksi burung di kebun','Detecting birds in the garden','识别花园里的鸟']},
    {id:'sampah',title:['Memilah sampah kantin','Sorting cafeteria waste','食堂垃圾分类']},
    {id:'iklim',title:['Membaca perubahan suhu','Interpreting temperature changes','解读气温变化']},
    {id:'dampak',title:['Ketika penghematan hilang','When savings disappear','节能效果何时消失']},
    {id:'rancangan',title:['Rancang percobaan di sekolah','Design a school experiment','设计校园实验']},
    {id:'tantangan',title:['Tantangan akhir · Taman sekolah','Final challenge · School garden','最终挑战 · 校园花园']},
  ],
};
export const learningPath = [foundations, infrastructure, footprint, decisions, efficient, habits, sustainability];
export const allCourses = [...learningPath, ...featuredCourses, ...courses];

export function lessonsFor(course) {
  if (!course.chapters) return course.lessons;
  const chapters = course.chapters.map(chapter => ({
    id: course.id + '/' + chapter.id,
    title: chapter.title[0],
    titleEn: chapter.title[1], titleZh: chapter.title[2],
    href: './' + course.route + '.html',
    anchor: chapter.id,
    version: 1,
    positions: [chapter.id],
  }));
  return [...chapters, ...(course.lessons ?? [])];
}
