const illustrations: Record<string, string> = {
  "memahami-ai": "home/brain",
  "infrastruktur-ai": "journey/servers",
  "jejak-lingkungan-ai": "home/earth",
  "memilih-alat": "home/search",
  "ai-efisien": "home/bulb",
  "kebiasaan-berkelanjutan": "home/notebook",
  "ai-untuk-keberlanjutan": "home/sprout",
};

export function courseIllustration(id: string) {
  return `/images/${illustrations[id] ?? "home/notebook"}.webp`;
}

export const lessonImages = {
  tugas: "home/picture",
  prompt: "home/brain",
  lokasi: "journey/electricity",
  air: "home/water-drop-3d",
  klaim: "home/calculator",
};

const chapterImages: Record<string, string> = {
  kenali: "journey/macbook",
  contoh: "home/sprout",
  generatif: "home/notebook",
  token: "home/search",
  prediksi: "home/brain",
  inferensi: "journey/servers",
  kesalahan: "journey/electricity",
  tantangan: "home/phone",
};

export function chapterIllustration(course: string, chapter: string) {
  if (course === "memahami-ai" && chapterImages[chapter]) {
    return `/images/${chapterImages[chapter]}.webp`;
  }
  return courseIllustration(course);
}
