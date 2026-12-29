import type { Locale } from "next-intl";
import { courses } from "./courses/index.ts";
import { gameEntries, type GameId } from "./games.ts";

type Text = Record<Locale, string>;
type Entry = { id: string; name: Text; how: Text; got: Text };

export type Badge = {
  id: string;
  kind: "course" | "skill" | "game" | "path";
  name: string;
  /** How to earn it. */
  how: string;
  /** What the learner showed by earning it. Never a claim about saved emissions. */
  got: string;
  /** Each step is done when all of its `course/lesson` entries are completed. */
  steps: string[][];
  /** False while its lessons are not on this site yet. */
  available: boolean;
};

// Badge ids are part of saved records. Course badges use the course id. Never rename them.
const courseBadges: Entry[] = [
  {
    id: "memahami-ai",
    name: { id: "Pembaca Mesin", en: "Machine Reader", "zh-CN": "机器解读者" },
    how: { id: "Selesaikan course Mesin di balik AI.", en: "Complete The Invisible Machine.", "zh-CN": "完成课程“看不见的机器”。" },
    got: {
      id: "Kamu bisa menjelaskan cara AI menghasilkan teks dan mengapa ia bisa salah.",
      en: "You can explain how AI generates text and why it can be wrong.",
      "zh-CN": "你能解释 AI 如何生成文字，以及它为什么会出错。",
    },
  },
  {
    id: "infrastruktur-ai",
    name: { id: "Teknisi Server", en: "Server Technician", "zh-CN": "服务器技师" },
    how: { id: "Selesaikan course Infrastruktur AI.", en: "Complete AI infrastructure.", "zh-CN": "完成课程“AI 基础设施”。" },
    got: {
      id: "Kamu bisa melacak prompt sampai ke server dan menghitung energinya.",
      en: "You can trace a prompt to a server and calculate the energy used.",
      "zh-CN": "你能追踪提示词到达服务器的过程，并计算能耗。",
    },
  },
  {
    id: "jejak-lingkungan-ai",
    name: { id: "Pelacak Jejak", en: "Footprint Tracker", "zh-CN": "足迹追踪者" },
    how: { id: "Selesaikan course Jejak Lingkungan AI.", en: "Complete The environmental footprint of AI.", "zh-CN": "完成课程“AI 的环境足迹”。" },
    got: {
      id: "Kamu bisa membandingkan energi, emisi, dan air beserta batas datanya.",
      en: "You can compare energy, emissions and water, and state the limits of the data.",
      "zh-CN": "你能比较能耗、排放与耗水量，并说明数据的局限。",
    },
  },
  {
    id: "memilih-alat",
    name: { id: "Penentu Arah", en: "Pathfinder", "zh-CN": "方向选择者" },
    how: { id: "Selesaikan course Memilih Alat yang Tepat.", en: "Complete Making better decisions.", "zh-CN": "完成课程“选择合适的工具”。" },
    got: {
      id: "Kamu bisa memilih alat yang cocok dan menjelaskan alasannya.",
      en: "You can choose a suitable tool and explain why.",
      "zh-CN": "你能选择合适的工具并说明理由。",
    },
  },
  {
    id: "ai-efisien",
    name: { id: "Perakit Prompt", en: "Prompt Builder", "zh-CN": "提示词工匠" },
    how: { id: "Selesaikan course Menggunakan AI secara Efisien.", en: "Complete Using AI efficiently.", "zh-CN": "完成课程“高效使用 AI”。" },
    got: {
      id: "Kamu bisa menyusun prompt dan merevisi hasil tanpa mulai dari awal.",
      en: "You can build a prompt and revise the result without starting over.",
      "zh-CN": "你能组合提示词，并在不重新开始的情况下修改结果。",
    },
  },
  {
    id: "kebiasaan-berkelanjutan",
    name: { id: "Perawat Kebiasaan", en: "Habit Keeper", "zh-CN": "习惯培育者" },
    how: { id: "Selesaikan course Membangun Kebiasaan Berkelanjutan.", en: "Complete Building sustainable habits.", "zh-CN": "完成课程“培养可持续习惯”。" },
    got: {
      id: "Rencana tujuh harimu siap dicoba. Dampaknya baru bisa dinilai setelah diamati.",
      en: "Your seven-day plan is ready to try. Its impact can only be judged after observation.",
      "zh-CN": "你的七天计划可以开始了。效果需要观察后才能判断。",
    },
  },
  {
    id: "ai-untuk-keberlanjutan",
    name: { id: "Perancang Solusi", en: "Solution Designer", "zh-CN": "方案设计者" },
    how: { id: "Selesaikan course AI untuk Keberlanjutan.", en: "Complete AI for sustainability.", "zh-CN": "完成课程“用 AI 助力可持续发展”。" },
    got: {
      id: "Kamu bisa menguji apakah solusi AI benar-benar membawa perubahan.",
      en: "You can test whether an AI solution makes a real difference.",
      "zh-CN": "你能检验 AI 方案是否真正带来改变。",
    },
  },
];

const skillBadges: (Entry & { lesson: string })[] = [
  {
    id: "dc-explorer",
    lesson: "infrastruktur-ai/pusat-data",
    name: { id: "Penjelajah Pusat Data", en: "Data Center Explorer", "zh-CN": "数据中心探索者" },
    how: { id: "Diagnosis gangguan pusat data berdasarkan bukti.", en: "Diagnose a data center fault from the evidence.", "zh-CN": "根据证据诊断数据中心故障。" },
    got: { id: "Kamu menemukan penyebab gangguan dari bukti yang tersedia.", en: "You found the cause of a fault from the evidence.", "zh-CN": "你根据证据找到了故障原因。" },
  },
  {
    id: "claim-check",
    lesson: "jejak-lingkungan-ai/klaim",
    name: { id: "Pemeriksa Klaim", en: "Claim Checker", "zh-CN": "说法核查者" },
    how: { id: "Periksa klaim viral tentang jejak AI.", en: "Investigate a viral claim about AI's footprint.", "zh-CN": "核查关于 AI 足迹的热门说法。" },
    got: { id: "Kamu memeriksa klaim viral dengan sumber yang tepat.", en: "You checked a viral claim against the right source.", "zh-CN": "你用合适的来源核查了热门说法。" },
  },
  {
    id: "unit-reader",
    lesson: "infrastruktur-ai/daya",
    name: { id: "Ahli Watt-jam", en: "Watt-hour Expert", "zh-CN": "瓦时专家" },
    how: { id: "Selesaikan pelajaran Dari watt ke watt-jam.", en: "Complete From watts to watt-hours.", "zh-CN": "完成“从瓦到瓦时”一课。" },
    got: { id: "Kamu bisa membedakan daya dan energi.", en: "You can tell power and energy apart.", "zh-CN": "你能区分功率与能量。" },
  },
  {
    id: "precise-revision",
    lesson: "ai-efisien/revisi",
    name: { id: "Perevisi Jitu", en: "Precise Editor", "zh-CN": "精准修改者" },
    how: { id: "Selesaikan pelajaran Revisi atau buat ulang?", en: "Complete Revise or regenerate?", "zh-CN": "完成“修改还是重新生成？”一课。" },
    got: {
      id: "Kamu memperbaiki bagian yang salah tanpa membuat ulang semuanya.",
      en: "You fixed the faulty part without regenerating everything.",
      "zh-CN": "你只修正了出错的部分，没有全部重做。",
    },
  },
];

const gameBadges: (Entry & { id: GameId })[] = [
  {
    id: "blok-prompt",
    name: { id: "Perancang Alur", en: "Flow Designer", "zh-CN": "流程设计师" },
    how: { id: "Selesaikan 4 level Blok Prompt.", en: "Complete all 4 levels of Prompt Blocks.", "zh-CN": "完成“指令积木”的全部 4 关。" },
    got: {
      id: "Kamu menyusun alur yang memilih alat ringan untuk setiap permintaan.",
      en: "You built flows that pick a light tool for each request.",
      "zh-CN": "你设计了能为每个请求选择轻量工具的流程。",
    },
  },
  {
    id: "jalur-bersih",
    name: { id: "Juara Jalur", en: "Route Champion", "zh-CN": "路线冠军" },
    how: { id: "Kalahkan bot di Jalur Bersih.", en: "Beat the bot in Clean Route.", "zh-CN": "在“清洁之路”中战胜机器人。" },
    got: {
      id: "Kamu mencapai kotak 50 lebih dulu daripada bot.",
      en: "You reached square 50 before the bot.",
      "zh-CN": "你先于机器人到达第 50 格。",
    },
  },
];

/** Saved like a course with one lesson, so the project only has to call `completeLesson`. */
export const finalProject = "proyek-akhir/audit";

const pathBadge: Entry = {
  id: "ai-auditor",
  name: { id: "Auditor AI", en: "AI Auditor", "zh-CN": "AI 审计师" },
  how: {
    id: "Selesaikan 7 course dan proyek Audit AI sekolah.",
    en: "Complete all 7 courses and the school AI audit project.",
    "zh-CN": "完成 7 门课程和“校园 AI 审计”项目。",
  },
  got: {
    id: "Kamu menamatkan semua course dan menyusun rekomendasi AI untuk sekolah.",
    en: "You finished every course and wrote AI recommendations for a school.",
    "zh-CN": "你完成了所有课程，并为学校撰写了 AI 使用建议。",
  },
};

const lessonsOf = (id: string) =>
  courses.find((course) => course.id === id)!.lessons.map((lesson) => `${id}/${lesson.id}`);

export function badgesFor(locale: Locale): Badge[] {
  const text = ({ id, name, how, got }: Entry) => ({ id, name: name[locale], how: how[locale], got: got[locale] });
  return [
    ...courseBadges.map((entry) => ({
      ...text(entry),
      kind: "course" as const,
      steps: lessonsOf(entry.id).map((lesson) => [lesson]),
      available: true,
    })),
    ...skillBadges.map((entry) => ({
      ...text(entry),
      kind: "skill" as const,
      steps: [[entry.lesson]],
      available: true,
    })),
    ...gameBadges.map((entry) => ({
      ...text(entry),
      kind: "game" as const,
      steps: gameEntries[entry.id].parts.map((part) => [`${gameEntries[entry.id].key}/${part}`]),
      available: true,
    })),
    {
      ...text(pathBadge),
      kind: "path",
      steps: [...courses.map((course) => lessonsOf(course.id)), [finalProject]],
      available: false,
    },
  ];
}
