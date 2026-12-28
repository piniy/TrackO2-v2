import type { Locale } from "next-intl";

/** Lessons of the core path that are ready, in learning order. All sit in one course for now. */
export const coreCourse = "jejak-lingkungan-ai";

export const corePath = [
  { id: "tugas", title: { id: "Teks atau gambar?", en: "Text or images?", "zh-CN": "文字还是图像？" } },
  {
    id: "prompt",
    title: { id: "Model kecil, energi kecil?", en: "Smaller model, less energy?", "zh-CN": "模型更小，能耗更低？" },
  },
  {
    id: "lokasi",
    title: { id: "Listrik sama, emisi sama?", en: "Same electricity, same emissions?", "zh-CN": "用电相同，排放也相同？" },
  },
  { id: "air", title: { id: "Air yang mana?", en: "Which water?", "zh-CN": "算的是哪部分水？" } },
  { id: "klaim", title: { id: "Satu prompt, tiga angka", en: "One prompt, three numbers", "zh-CN": "一次提问，三个数字" } },
] as const satisfies { id: string; title: Record<Locale, string> }[];

/** The course lesson that follows each core lesson. The core path itself skips it. */
export const afterCore: Partial<Record<(typeof corePath)[number]["id"], string>> = {
  tugas: "karbon",
  lokasi: "waktu",
  air: "produksi",
  klaim: "kalkulator",
};

export type CoreLesson = (typeof corePath)[number]["id"];
export const coreLesson = (id: CoreLesson) => corePath.find((lesson) => lesson.id === id)!;
export const coreHref = (id: CoreLesson) => `/belajar/${coreCourse}/${id}`;
