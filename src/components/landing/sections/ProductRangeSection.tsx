import type { Locale } from '@/data/landing/types';
import { PRODUCT_RANGE, type ProductGroupKey } from '@/data/product-range';
import batteries from '../assets/products/batterien.jpg';
import electronics from '../assets/products/elektronik.jpg';
import furniture from '../assets/products/moebel.jpg';
import steel from '../assets/products/stahl.jpg';
import textiles from '../assets/products/textilien.jpg';
import { ProductRangeSwap } from './ProductRangeSwap';

const IMAGES: Record<ProductGroupKey, typeof batteries> = {
  batteries,
  textiles,
  electronics,
  steel,
  furniture,
};

/**
 * Produktgruppen-Slider (horizontaler Karten-Stapel mit Fotos) innerhalb der ESPR-Sektion.
 * Status je Gruppe muss mit der Roadmap-Tabelle übereinstimmen.
 */
export function ProductRangeSlider({ locale }: { locale: Locale }) {
  return <ProductRangeSwap content={PRODUCT_RANGE[locale]} images={IMAGES} />;
}
