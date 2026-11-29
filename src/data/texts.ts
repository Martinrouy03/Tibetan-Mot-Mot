import type { PracticeText } from "../types";
import { guruYoga } from "./guru-yoga";
import { coeurPrajnaparamita } from "./coeur-prajnaparamita";
import { vajrasattva } from "./vajrasattva";
import { troisAmoncellements } from "./trois-amoncellements";
import { pratiqueChenrezik } from "./pratique-chenrezik";
import { pratiqueChenrezikThoungma } from "./pratique-chenrezik-thoungma";
import { louangeManjushri } from "./louange-manjushri";
import { mahakala } from "./mahakala";
import { dewachen } from "./dewachen";
import { sojong } from "./sojong";
import { louange12Actes } from "./louange-12-actes";
import { soutraLongevite } from "./soutra-longevite";
import { dakaYeshe } from "./daka-yeshe";
import { prieresLongueVie } from "./prieres-longue-vie";
import { aspirationsConduiteExcellente } from "./aspirations-conduite-excellente";
import { vajravidharana } from "./vajravidharana";
import { sauverDesVies } from "./sauver-des-vies";
import { guruYogaShamarpa } from "./guru-yoga-shamarpa";
import { sukhavatiEn } from "./sukhavati-en";
import { louangeManjushriEn } from "./louange-manjushri-en";
import { aspirationsConduiteExcellenteEn } from "./aspirations-conduite-excellente-en";
import { vajravidhâranaEn } from "./vajravidharana-en";
import { coeurPrajnaparamitaEn } from "./coeur-prajnaparamita-en";
import { dakaYesheEn } from "./daka-yeshe-en";
import { troisAmoncellementsEn } from "./trois-amoncellements-en";
import { pratiqueChenrezikEn } from "./pratique-chenrezik-en";
import { pratiqueChenrezikKibiEn } from "./pratique-chenrezik-kibi-en";
import { longLifePrayersEn } from "./long-life-prayers-en";
import { mahakalaEn } from "./mahakala-en";
import { refuge } from "./refuge";
import { louangeTara } from "./louange-tara";

const lojong7Points: PracticeText = {
  id: "lojong-7-points",
  title: "Lojong en 7 points",
  tibetanTitle: "བློ་སྦྱོང་དོན་བདུན་མ།",
  thumbnail: "/GuesheChekawa.jpg",
  sections: [],
};

export const textesPratique: PracticeText[] = [
  { ...refuge, lang: "fr", baseId: "refuge" },
  { ...pratiqueChenrezik, lang: "fr", baseId: "pratique-chenrezik" },
  pratiqueChenrezikEn,
  {
    ...pratiqueChenrezikThoungma,
    lang: "fr",
    baseId: "pratique-chenrezik-thoungma",
  },
  { ...pratiqueChenrezikKibiEn, lang: "en", baseId: "pratique-chenrezik-thoungma" },
  { ...guruYoga, lang: "fr", baseId: "guru-yoga" },
  { ...guruYogaShamarpa, lang: "fr", baseId: "guru-yoga-shamarpa" },
  { ...vajrasattva, lang: "fr", baseId: "vajrasattva" },
  { ...sauverDesVies, lang: "fr", baseId: "sauver-des-vies" },
  { ...sojong, lang: "fr", baseId: "sojong" },
  { ...mahakala, lang: "fr", baseId: "mahakala" },
  mahakalaEn,
];

export const textesSoutras: PracticeText[] = [
  { ...troisAmoncellements, lang: "fr", baseId: "trois-amoncellements" },
  { ...coeurPrajnaparamita, lang: "fr", baseId: "coeur-prajnaparamita" },
  { ...soutraLongevite, lang: "fr", baseId: "soutra-longevite" },
  { ...dakaYeshe, lang: "fr", baseId: "daka-yeshe" },
  { ...vajravidharana, lang: "fr", baseId: "vajravidharana" },
  {
    ...aspirationsConduiteExcellente,
    lang: "fr",
    baseId: "aspirations-conduite-excellente",
  },
  aspirationsConduiteExcellenteEn,
  vajravidhâranaEn,
  coeurPrajnaparamitaEn,
  dakaYesheEn,
  troisAmoncellementsEn,
];

export const textesPrieres: PracticeText[] = [
  { ...louangeTara, lang: "fr", baseId: "louange-tara" },
  { ...louangeManjushri, lang: "fr", baseId: "louange-manjushri" },
  { ...dewachen, lang: "fr", baseId: "dewachen" },
  { ...louange12Actes, lang: "fr", baseId: "louange-12-actes" },
  { ...prieresLongueVie, lang: "fr", baseId: "prieres-longue-vie" },
  sukhavatiEn,
  louangeManjushriEn,
  longLifePrayersEn,
];

export const practiceTexts: PracticeText[] = [
  ...textesPratique,
  ...textesSoutras,
  ...textesPrieres,
  lojong7Points,
  {
    id: "rituel-tara",
    title: "Rituel de Tara",
    tibetanTitle: "སྒྲོལ་མའི་ཆོ་ག",
    thumbnail: "/TaraVerte.jpg",
    sections: [],
  } as PracticeText,
  {
    id: "amitabha",
    title: "Amitabha",
    tibetanTitle: "འོད་དཔག་མེད།",
    thumbnail: "/Amitabha.jpg",
    sections: [],
  } as PracticeText,
  {
    id: "milarepa",
    title: "Guru Yoga de Milarépa",
    tibetanTitle: "མི་ལའི་བླ་མའི་རྣལ་འབྱོར།",
    thumbnail: "/Milarepa.jpg",
    sections: [],
  } as PracticeText,
  {
    id: "aspirations-mahamoudra",
    title: "Aspirations du Mahamoudra",
    tibetanTitle: "ཕྱག་རྒྱ་ཆེན་པོའི་སྨོན་ལམ།",
    thumbnail: "/goldenRosary/12k3.jpeg",
    sections: [],
  } as PracticeText,
  {
    id: "37-pratiques",
    title: "Les 37 Pratiques",
    tibetanTitle: "རྒྱལ་བའི་སྲས་ཀྱི་ལག་ལེན་སོ་བདུན་མ།",
    thumbnail: "/GyalseThogme.jpg",
    sections: [],
  } as PracticeText,
];
