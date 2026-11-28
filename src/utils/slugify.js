/** "Século XIX (Revolução Industrial)" -> "seculo-xix-revolucao-industrial" (usado como âncora #id). */
export default function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
