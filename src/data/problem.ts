// Problem-Sektion („Warum handeln“) zwischen Kennzahlen-Leiste und Plattform.
// Entscheider-Sprache: kurze Sätze, max. zwei Sätze pro Karte, keine Normen-Aufzählung.
// Geltungsbereich nach Art. 77 EU 2023/1542: LMT- (z. B. E-Bike), EV- und Industriebatterien über 2 kWh.
import type { Locale } from './landing/types';

export interface ProblemCard {
  title: string;
  text: string;
}

export interface ProblemSectionContent {
  label: string;
  title: string;
  /** Genau drei Karten im 3-Spalten-Raster. */
  cards: [ProblemCard, ProblemCard, ProblemCard];
  /** Überleitung zur Lösung unter den Karten. */
  transition: string;
}

export const PROBLEM_SECTION: Record<Locale, ProblemSectionContent> = {
  de: {
    label: 'Warum handeln',
    title: 'Die Pflicht kommt am 18. Februar 2027. Das eigentliche Problem sind Ihre Daten.',
    cards: [
      {
        title: 'Kein Pass, kein Verkauf',
        text: 'Ab Februar 2027 dürfen neue E-Bike-, E-Auto- und Industriebatterien über 2 kWh ohne gültigen Batteriepass nicht mehr verkauft werden. Geschäftskunden werden den Nachweis absehbar schon vor dem Stichtag verlangen.',
      },
      {
        title: 'Wochenlanges Abtippen',
        text: 'Die über 30 Pflichtangaben stecken verstreut in PDFs, Datenblättern und Mails. Alles von Hand in Tabellen zu übertragen, bindet Ihr Team über Wochen.',
      },
      {
        title: 'Nerviges Nachhaken',
        text: 'Fehlt ein Wert vom Zulieferer, beginnt das E-Mail-Pingpong. Am Ende weiß niemand mehr, welche Datei aktuell ist und woher welcher Wert stammt.',
      },
    ],
    transition: 'Genau diese Lücke schließt DPP-Flash – ohne dass Sie erst ein ERP-Projekt starten müssen.',
  },
  en: {
    label: 'Why act now',
    title: 'The deadline is 18 February 2027. The real problem is your data.',
    cards: [
      {
        title: 'No passport, no sale',
        text: 'From February 2027, new e-bike, EV and industrial batteries over 2 kWh may no longer be sold without a valid battery passport. Business customers will likely ask for proof well before the deadline.',
      },
      {
        title: 'Weeks of manual typing',
        text: 'The 30-plus mandatory data points are scattered across PDFs, data sheets and emails. Copying them into spreadsheets by hand ties up your team for weeks.',
      },
      {
        title: 'Endless chasing',
        text: 'When a supplier value is missing, the email ping-pong starts. In the end, nobody knows which file is current or where each value came from.',
      },
    ],
    transition: 'This is exactly the gap DPP-Flash closes – without having to start an ERP project first.',
  },
  fr: {
    label: 'Pourquoi agir',
    title: 'L’obligation arrive le 18 février 2027. Le vrai problème, ce sont vos données.',
    cards: [
      {
        title: 'Pas de passeport, pas de vente',
        text: 'Dès février 2027, les nouvelles batteries de vélos électriques, de voitures électriques et les batteries industrielles de plus de 2 kWh ne pourront plus être vendues sans passeport batterie valide. Les clients professionnels demanderont sans doute la preuve bien avant l’échéance.',
      },
      {
        title: 'Des semaines de ressaisie',
        text: 'Les plus de 30 données obligatoires sont dispersées dans des PDF, des fiches techniques et des e-mails. Tout recopier à la main dans des tableaux mobilise votre équipe pendant des semaines.',
      },
      {
        title: 'Des relances sans fin',
        text: 'Dès qu’une valeur fournisseur manque, les allers-retours d’e-mails commencent. Au final, plus personne ne sait quel fichier est à jour ni d’où vient chaque valeur.',
      },
    ],
    transition: 'C’est exactement la lacune que comble DPP-Flash – sans devoir lancer d’abord un projet ERP.',
  },
};
