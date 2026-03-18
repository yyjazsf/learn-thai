import type { I18nKey } from '~/types/i18n'

// Middle consonants list (letter, pronunciation, 3 related words each)
export interface LetterItem {
  id: number
  name: string      // Display name, e.g. "g-ก"
  thai: string      // Thai character
  pronunciation: string  // Pronunciation notation
  audio: string
  words: Array<{ thai: string; meaningKey: I18nKey; audio?: string }>
}

export const middleList: LetterItem[] = [
  {
    id: 1,
    name: 'g-ก',
    thai: 'ก',
    pronunciation: 'g / k',
    audio: '/audio/g-ก.m4a',
    words: [
      { thai: 'ไก่', meaningKey: 'words.chicken' },
      { thai: 'กิน', meaningKey: 'words.eat' },
      { thai: 'เก้า', meaningKey: 'words.nine' },
    ],
  },
  {
    id: 2,
    name: 'z-จ',
    thai: 'จ',
    pronunciation: 'j / t',
    audio: '/audio/z-จ.m4a',
    words: [
      { thai: 'จาน', meaningKey: 'words.plate' },
      { thai: 'จาก', meaningKey: 'words.from' },
      { thai: 'จอ', meaningKey: 'words.screen' },
    ],
  },
  {
    id: 3,
    name: 'd-ด',
    thai: 'ด',
    pronunciation: 'd / t',
    audio: '/audio/d-ด.m4a',
    words: [
      { thai: 'เด็ก', meaningKey: 'words.child' },
      { thai: 'ดี', meaningKey: 'words.good' },
      { thai: 'ดื่ม', meaningKey: 'words.drink' },
    ],
  },
  {
    id: 4,
    name: 'd-ต',
    thai: 'ต',
    pronunciation: 'dt / t',
    audio: '/audio/d-ต.m4a',
    words: [
      { thai: 'เต่า', meaningKey: 'words.turtle' },
      { thai: 'ตา', meaningKey: 'words.eye' },
      { thai: 'ตัว', meaningKey: 'words.only' },
    ],
  },
  {
    id: 5,
    name: 'B-บ',
    thai: 'บ',
    pronunciation: 'b / p',
    audio: '/audio/B-บ.m4a',
    words: [
      { thai: 'ใบไม้', meaningKey: 'words.leaf' },
      { thai: 'บน', meaningKey: 'words.up' },
      { thai: 'บ้าน', meaningKey: 'words.home' },
    ],
  },
  {
    id: 6,
    name: 'B-ป',
    thai: 'ป',
    pronunciation: 'bp / p',
    audio: '/audio/B-ป.m4a',
    words: [
      { thai: 'ปลา', meaningKey: 'words.fish' },
      { thai: 'ปี', meaningKey: 'words.year' },
      { thai: 'ปาก', meaningKey: 'words.mouth' },
    ],
  },
  {
    id: 7,
    name: 'อ',
    thai: 'อ',
    pronunciation: 'a / o',
    audio: '/audio/อ.m4a',
    words: [
      { thai: 'อ่าง', meaningKey: 'words.water' },
      { thai: 'อา', meaningKey: 'words.uncle' },
      { thai: 'ออก', meaningKey: 'words.out' },
    ],
  },
]
