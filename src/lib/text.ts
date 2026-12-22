/**
 * Remove tags HTML, converte as entidades mais comuns e normaliza os espaços.
 *
 * @param text - Texto que pode conter HTML.
 * @returns Texto puro, ou string vazia se a entrada for vazia.
 */
export function stripHtml(text: string): string {
  if (!text) return "";
  return text
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}
