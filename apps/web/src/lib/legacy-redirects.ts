// Old Vite pages and where their content lives now. Browsers carry #anchors over.
export const legacyPages: Record<string, string> = {
  index: "/",
  home: "/",
  edukasi: "/belajar",
  kalkulator: "/kalkulator",
  "kalkulator-edukasi": "/kalkulator",
  game: "/game",
  referensi: "/referensi",
  login: "/masuk",
  "akses-akun": "/masuk",
  dashboard: "/akun",

  "course-memahami-ai": "/belajar/memahami-ai",
  "course-infrastruktur-ai": "/belajar/infrastruktur-ai",
  "course-jejak-lingkungan-ai": "/belajar/jejak-lingkungan-ai",
  "course-memilih-alat": "/belajar/memilih-alat",
  "course-ai-efisien": "/belajar/ai-efisien",
  "course-kebiasaan-berkelanjutan": "/belajar/kebiasaan-berkelanjutan",
  "course-ai-untuk-keberlanjutan": "/belajar/ai-untuk-keberlanjutan",

  // Courses and labs merged into the seven courses above.
  "course-perjalanan-ai": "/belajar/infrastruktur-ai/perjalanan",
  "inside-data-center": "/belajar/infrastruktur-ai/pusat-data",
  "course-energi-ai": "/belajar/jejak-lingkungan-ai/tugas",
  "course-jejak-karbon-air": "/belajar/jejak-lingkungan-ai/karbon",
  "course-berapa-jejaknya": "/belajar/jejak-lingkungan-ai/energi",
  "case-emisi-listrik": "/belajar/jejak-lingkungan-ai/lokasi",
  "course-pilih-ai": "/belajar/memilih-alat/alat",
  "course-kapan-perlu-ai": "/belajar/memilih-alat/alat",
  "course-susun-prompt": "/belajar/ai-efisien/rakit",
  "course-pakai-ai-bijak": "/belajar/ai-efisien/rakit",
  "susun-prompt": "/belajar/ai-efisien/rakit",
  "course-kebiasaan-ai": "/belajar/kebiasaan-berkelanjutan/target",
};

// Android is on hold, so its page may come back at its own URL.
const temporaryPages: Record<string, string> = { android: "/" };

export function legacyRedirects() {
  const rules = (pages: Record<string, string>, permanent: boolean) =>
    Object.entries(pages).flatMap(([page, path]) => {
      const source = `/${page}.html`;
      return [
        {
          source,
          has: [{ type: "query" as const, key: "lang", value: "(?<lang>id|en|zh-CN)" }],
          destination: `/:lang${path === "/" ? "" : path}`,
          permanent,
        },
        // Without ?lang= the proxy picks the locale from the visitor's cookie.
        { source, destination: path, permanent },
      ];
    });
  return [...rules(legacyPages, true), ...rules(temporaryPages, false)];
}
