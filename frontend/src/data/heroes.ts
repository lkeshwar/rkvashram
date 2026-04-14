import swamivivekanada from '../assets/swamivivekanada.png';
import ramakrishna from '../assets/ramakrishna.png';
import sharadhadevi from '../assets/sharadhadevi.png';
import Purushottama_Maharaja from '../assets/Purushottama_Maharaja.png';
import Swami_Raghuveeranandji from '../assets/Swami_Raghuveeranandji.png';
import Swami_Tejasanandji_President from '../assets/Swami_Tejasanandji_President.png';

export const HEROES = [
  {
    id: 'swami-vivekananda',
    title: 'Shri Swami Vivekananda',
    subtitle: 'The Warrior Prophet',
    description: 'The chief disciple of Sri Ramakrishna who introduced Indian Vedantic philosophy to the Western world.',
    image: swamivivekanada,
  },
  {
    id: 'sri-ramakrishna',
    title: 'Shri Bhagawan Ramakrishna Paramahamsa',
    subtitle: 'The Prophet of Harmony',
    description: 'A 19th-century saint who experienced the unity of all religions through direct spiritual realization.',
    image: ramakrishna,
  },
  {
    id: 'sarada-devi',
    title: 'Shri Sharada Devi',
    subtitle: 'The Holy Mother',
    description: 'The spiritual consort of Sri Ramakrishna and a symbol of unconditional motherly love and purity.',
    image: sharadhadevi,
  },
];

export const INSPIRATIONS = [
  {
    id: 'swami-purushottamananda',
    titleLine: 'Srimat Swami',
    nameLine: 'Purushottamananda ji Maharaj',
    details: 'Inspiration to all. A dedicated monk who served with intense devotion and simple living, inspiring countless spiritual seekers through his guidance.',
    image: Purushottama_Maharaja,
  },
  {
    id: 'swami-raghuveeranandji',
    titleLine: 'Srimat Swami',
    nameLine: 'Raghuveerananda ji Maharaj',
    details: 'Founder President of RKV Ashrama, Hubballi. He dedicated his life to the service of the mission, contributing significantly to the spiritual and welfare activities of the Ashrama.',
    image: Swami_Raghuveeranandji,
  },
  {
    id: 'swami-tejasanandaji',
    titleLine: 'Srimat Swami',
    nameLine: 'Tejasananda ji Maharaj',
    details: 'President of RKV Ashrama, Hubballi. He guided the Ashrama with wisdom and compassion, upholding the spiritual heritage of Sri Ramakrishna.',
    image: Swami_Tejasanandji_President,
  },
];

const HERO_DETAILS: Record<string, any> = {
  'swami-vivekananda': {
    paragraphs: [
      "Known for his historic speech in Chicago (1893), he advocated for 'Man-making' education and service to humanity as a form of worship (Shiva Jnane Jiva Seva).",
      "Born as Narendranath Datta in 1863 into an aristocratic family in Kolkata, Swami Vivekananda was a brilliant intellect who sought a rational understanding of spirituality.",
      "After his Master's passing, he traveled extensively as a wandering monk across India, witnessing firsthand the appalling poverty, suffering, and degradation of the masses.",
      "His dramatic appearance at the World's Parliament of Religions in Chicago fundamentally shifted Western understanding of Hinduism and Indian philosophy.",
    ],
    lifeDates: '1863 - 1902',
    birthPlace: 'Kolkata, West Bengal',
  },
  'sri-ramakrishna': {
    paragraphs: [
      "He taught that 'As many faiths, so many paths,' emphasizing God-realization as the ultimate goal of human life.",
      "Born in 1836 in the village of Kamarpukur, Bengal, his life was marked by intense spiritual fervor and an unprecedented harmony of religions.",
      "He practiced the disciplines of various paths of Hinduism, including Tantra, Vaishnavism, and Advaita Vedanta, under the guidance of eminent gurus.",
      "His simple yet profound teachings attracted people from all walks of life. He passed on his spiritual legacy to his disciples led by Swami Vivekananda.",
    ],
    lifeDates: '1836 - 1886',
    birthPlace: 'Kamarpukur, West Bengal',
  },
  'sarada-devi': {
    paragraphs: [
      "She served as the guiding light of the Ramakrishna Order after Sri Ramakrishna's passing, treating all as her own children.",
      "Born in 1853 in the rural village of Jayrambati, she was married to Sri Ramakrishna at a young age. Their marriage was an entirely spiritual union.",
      "Following his passing in 1886, Sri Sarada Devi assumed the spiritual leadership of the Ramakrishna Order.",
      "She made no distinction between caste, creed, or nationality, lovingly accepting everyone.",
    ],
    lifeDates: '1853 - 1920',
    birthPlace: 'Jayrambati, West Bengal',
  },
  'swami-purushottamananda': {
    paragraphs: [
      "Swami Purushottamanandaji was known for his extreme simplicity and deep meditative life. He spent many years in the Himalayas and other sacred places.",
      "He was a senior monk of the Ramakrishna order, who played a prominent role in spreading the message of Holy Trio throughout Karnataka.",
    ],
  },
  'swami-raghuveeranandji': {
    paragraphs: [
      "Swami Raghuveeranandji's life was a testament to the ideal of 'Seva' (service). He was instrumental in organizing various charitable activities.",
      "He dedicated his life to the service of the mission, contributing significantly to the spiritual and welfare activities of the Ashrama.",
    ],
  },
  'swami-tejasanandaji': {
    paragraphs: [
      "As a leader, Swami Tejasanandaji emphasized the importance of balanced spiritual life—combining meditation with active service.",
      "Former President who guided the Ashrama with wisdom and compassion, upholding the spiritual heritage of Sri Ramakrishna.",
    ],
  },
};

export function getHeroDetail(id: string) {
  const details = HERO_DETAILS[id];
  if (!details) return null;

  const heroBase: any = [...HEROES, ...INSPIRATIONS].find(h => h.id === id);
  if (!heroBase) return null;

  if ('titleLine' in heroBase) {
    return {
      ...heroBase,
      title: `${heroBase.titleLine} ${heroBase.nameLine}`.trim(),
      subtitle: heroBase.details,
      description: heroBase.details,
      ...details,
    };
  }

  return { ...heroBase, ...details };
}
