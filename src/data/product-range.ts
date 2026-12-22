// Sektion „Produktgruppen“: horizontaler Karten-Stapel mit Produktfotos.
// Zeigt, dass DPP-Flash nicht nur Batteriepässe abbildet. Der Status je Gruppe muss mit
// der Roadmap-Tabelle (src/data/landing/*.ts → roadmap.rows) übereinstimmen.
import type { Locale, SectionIntro } from './landing/types';

export type ProductGroupKey = 'batteries' | 'textiles' | 'electronics' | 'steel' | 'furniture';

export interface ProductGroupCard {
  key: ProductGroupKey;
  name: string;
  /** Kurzer Beispiel-Umfang unter dem Namen. */
  examples: string;
  /** Rechtsgrundlage, in Monospace dargestellt. */
  legalBasis: string;
  status: 'available' | 'planned';
  statusLabel: string;
  /** Alternativtext des Produktfotos. */
  imageAlt: string;
}

export interface ProductRangeContent extends SectionIntro {
  label: string;
  intro: string;
  /** Hinweis unter der Liste (Fristen erst mit delegiertem Rechtsakt). */
  note: string;
  /** Beschriftung der Steuerung für Screenreader. */
  controlsLabel: string;
  items: ProductGroupCard[];
}

export const PRODUCT_RANGE: Record<Locale, ProductRangeContent> = {
  de: {
    label: 'Produktgruppen',
    title: 'Ein Produktpass-System für Ihr ganzes Sortiment',
    intro:
      'Der Batteriepass ist der Anfang. Dasselbe Datenmodell, derselbe QR-Code-Pass und dasselbe Lieferanten-Portal tragen auch die Produktgruppen, die über die Ökodesign-Verordnung folgen.',
    note: 'Fristen für ESPR-Produktgruppen stehen erst mit dem jeweiligen delegierten Rechtsakt fest.',
    controlsLabel: 'Produktgruppe anzeigen',
    items: [
      {
        key: 'batteries',
        name: 'Batterien',
        examples: 'LMT, EV, Industrie über 2 kWh',
        legalBasis: '(EU) 2023/1542',
        status: 'available',
        statusLabel: 'Verfügbar',
        imageAlt: 'Ladestecker in der Ladebuchse eines Elektroautos',
      },
      {
        key: 'textiles',
        name: 'Textilien',
        examples: 'Bekleidung, Heimtextilien',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'In Planung',
        imageAlt: 'Farbige T-Shirts auf einer Kleiderstange',
      },
      {
        key: 'electronics',
        name: 'Elektronik',
        examples: 'Smartphones, Laptops, Kleingeräte',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'In Planung',
        imageAlt: 'Smartphone neben einem Laptop',
      },
      {
        key: 'steel',
        name: 'Eisen & Stahl',
        examples: 'Halbzeuge, Profile, Bleche',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'In Planung',
        imageAlt: 'Funkenflug beim Schleifen von Metall',
      },
      {
        key: 'furniture',
        name: 'Möbel',
        examples: 'Polstermöbel, Büromöbel',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'In Planung',
        imageAlt: 'Grünes Sofa in einem hellen Raum',
      },
    ],
  },
  en: {
    label: 'Product groups',
    title: 'One product passport system for your entire range',
    intro:
      'The battery passport is just the start. The same data model, the same QR-code passport and the same supplier portal also cover the product groups that follow under the Ecodesign Regulation.',
    note: 'Deadlines for ESPR product groups are only set once the respective delegated act is published.',
    controlsLabel: 'Show product group',
    items: [
      {
        key: 'batteries',
        name: 'Batteries',
        examples: 'LMT, EV, industrial above 2 kWh',
        legalBasis: '(EU) 2023/1542',
        status: 'available',
        statusLabel: 'Available',
        imageAlt: 'Charging plug in the charging port of an electric car',
      },
      {
        key: 'textiles',
        name: 'Textiles',
        examples: 'Apparel, home textiles',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'Planned',
        imageAlt: 'Coloured T-shirts on a clothes rail',
      },
      {
        key: 'electronics',
        name: 'Electronics',
        examples: 'Smartphones, laptops, small appliances',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'Planned',
        imageAlt: 'Smartphone next to a laptop',
      },
      {
        key: 'steel',
        name: 'Iron & steel',
        examples: 'Semi-finished goods, profiles, sheets',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'Planned',
        imageAlt: 'Sparks flying while grinding metal',
      },
      {
        key: 'furniture',
        name: 'Furniture',
        examples: 'Upholstered and office furniture',
        legalBasis: 'ESPR (EU) 2024/1781',
        status: 'planned',
        statusLabel: 'Planned',
        imageAlt: 'Green sofa in a bright room',
      },
    ],
  },
  fr: {
    label: 'Groupes de produits',
    title: 'Un seul système de passeport produit pour toute votre gamme',
    intro:
      'Le passeport batterie n’est qu’un début. Le même modèle de données, le même passeport QR code et le même portail fournisseurs couvrent aussi les groupes de produits qui suivront au titre du règlement écoconception.',
    note: 'Les échéances des groupes de produits ESPR ne sont fixées qu’avec la publication de l’acte délégué correspondant.',
    controlsLabel: 'Afficher le groupe de produits',
    items: [
      {
        key: 'batteries',
        name: 'Batteries',
        examples: 'LMT, VE, industrielles de plus de 2 kWh',
        legalBasis: '(UE) 2023/1542',
        status: 'available',
        statusLabel: 'Disponible',
        imageAlt: 'Prise de recharge branchée sur une voiture électrique',
      },
      {
        key: 'textiles',
        name: 'Textiles',
        examples: 'Habillement, textiles de maison',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'planned',
        statusLabel: 'Prévu',
        imageAlt: 'T-shirts colorés sur un portant',
      },
      {
        key: 'electronics',
        name: 'Électronique',
        examples: 'Smartphones, ordinateurs portables, petit électroménager',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'planned',
        statusLabel: 'Prévu',
        imageAlt: 'Smartphone à côté d’un ordinateur portable',
      },
      {
        key: 'steel',
        name: 'Fer & acier',
        examples: 'Demi-produits, profilés, tôles',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'planned',
        statusLabel: 'Prévu',
        imageAlt: 'Étincelles lors du meulage de métal',
      },
      {
        key: 'furniture',
        name: 'Meubles',
        examples: 'Meubles rembourrés, mobilier de bureau',
        legalBasis: 'ESPR (UE) 2024/1781',
        status: 'planned',
        statusLabel: 'Prévu',
        imageAlt: 'Canapé vert dans une pièce lumineuse',
      },
    ],
  },
};
