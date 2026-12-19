export function buildWaLink(number: string, text?: string) {
  // "0812..." otomatis jadi "62812...", karakter selain angka dibuang
  const digits = number.replace(/\D/g, "").replace(/^0/, "62");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}