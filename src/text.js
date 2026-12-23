const pairs = (text) => new Map(text.split(' ').map((pair) => pair.split('')))
const ASCII = pairs('əe Əe ıi İI öo ÖO üu ÜU şs ŞS çc ÇC ğg ĞG'.replace('Əe', 'ƏE'))
const CYRILLIC = pairs('aа bб cҹ çч dд eе əә fф gҝ ğғ hһ xх ıы iи jж kк qг lл mм nн oо öө pп rр sс şш tт uу üү vв yј zз')

const swap = (text, map) => Array.from(text.normalize('NFC'), (letter) => map.get(letter) ?? letter).join('')

// Correct for i/İ and ı/I everywhere, even where the system does not know Azerbaijani.
export const upper = (text) => text.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase()
export const lower = (text) => text.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase()

export const toAscii = (text) => swap(text, ASCII)
export const slugify = (text) => toAscii(lower(text)).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const toCyrillic = (text) => Array.from(text.normalize('NFC'), (letter) => {
  const small = lower(letter)
  const cyrillic = CYRILLIC.get(small)
  if (!cyrillic) return letter
  return small === letter ? cyrillic : cyrillic.toUpperCase()
}).join('')
