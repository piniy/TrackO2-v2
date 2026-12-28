export function topicFor(reference) {
  const text = reference.title+' '+reference.relevance;
  if (/\bair\b|water|WUE/i.test(text)) return 'air';
  if (/emisi|karbon|carbon|green ai|hijau/i.test(text)) return 'karbon';
  if (/energi|energy|daya|power|token|inferensi/i.test(text)) return 'energi';
  return 'metode';
}
