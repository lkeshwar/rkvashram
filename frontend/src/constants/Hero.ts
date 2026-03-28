import ramakrishna from '../assets/ramakrishna.png';
import sharadhadevi from '../assets/sharadhadevi.png';
import vivekananda from '../assets/swamivivekanada.png';
import purushottamananda from '../assets/Purushottama_Maharaja.png';
import raghuveeranandji from '../assets/Swami_Raghuveeranandji.png';
import tejasanandji from '../assets/Swami_Tejasanandji_President.png';
import { heroDetails } from './HeroDetails';

export interface HeroPerson {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  paragraphs: string[];
  image: string;
  lifeDates?: string;
  birthPlace?: string;
}

export const heroData: HeroPerson[] = [
  {
    id: "swami-vivekananda",
    title: "Swami Vivekananda",
    subtitle: "The Warrior Prophet",
    description: "The chief disciple of Sri Ramakrishna who introduced Indian Vedantic philosophy to the Western world.",
    paragraphs: heroDetails["swami-vivekananda"]?.paragraphs || [],
    lifeDates: heroDetails["swami-vivekananda"]?.lifeDates,
    birthPlace: heroDetails["swami-vivekananda"]?.birthPlace,
    image: vivekananda,
  },
  {
    id: "sri-ramakrishna",
    title: "Sri Ramakrishna",
    subtitle: "The Prophet of Harmony",
    description: "A 19th-century saint who experienced the unity of all religions through direct spiritual realization.",
    paragraphs: heroDetails["sri-ramakrishna"]?.paragraphs || [],
    lifeDates: heroDetails["sri-ramakrishna"]?.lifeDates,
    birthPlace: heroDetails["sri-ramakrishna"]?.birthPlace,
    image: ramakrishna,
  },
  {
    id: "sarada-devi",
    title: "Sri Sarada Devi",
    subtitle: "The Holy Mother",
    description: "The spiritual consort of Sri Ramakrishna and a symbol of unconditional motherly love and purity.",
    paragraphs: heroDetails["sarada-devi"]?.paragraphs || [],
    lifeDates: heroDetails["sarada-devi"]?.lifeDates,
    birthPlace: heroDetails["sarada-devi"]?.birthPlace,
    image: sharadhadevi,
  },
  {
    id: "swami-purushottamananda",
    title: "Swami Purushottamananda",
    subtitle: "Dedicated Monk",
    description: "He was a senior monk of the Ramakrishna order, who played a prominent role in spreading the message of Holy Trio throughout Karnataka.",
    paragraphs: heroDetails["swami-purushottamananda"]?.paragraphs || [],
    image: purushottamananda,
  },
  {
    id: "swami-raghuveeranandji",
    title: "Swami Raghuveeranandji",
    subtitle: "Devoted Servant",
    description: "He dedicated his life to the service of the mission, contributing significantly to the spiritual and welfare activities of the Ashrama.",
    paragraphs: heroDetails["swami-raghuveeranandji"]?.paragraphs || [],
    image: raghuveeranandji,
  },
  {
    id: "swami-tejasanandaji",
    title: "Swami Tejasanandaji",
    subtitle: "Visionary Leader",
    description: "Former President who guided the Ashrama with wisdom and compassion, upholding the spiritual heritage of Sri Ramakrishna.",
    paragraphs: heroDetails["swami-tejasanandaji"]?.paragraphs || [],
    image: tejasanandji,
  },
];