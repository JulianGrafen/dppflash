import type { ProductGroupKey, ProductRangeContent } from '@/data/product-range';
import batteries from '../assets/products/batterien.jpg';
import electronics from '../assets/products/elektronik.jpg';
import furniture from '../assets/products/moebel.jpg';
import steel from '../assets/products/stahl.jpg';
import textiles from '../assets/products/textilien.jpg';
import { EnterpriseSection, SectionHeader } from '../ui/EnterpriseSection';
import { ProductRangeSwap } from './ProductRangeSwap';

const IMAGES: Record<ProductGroupKey, typeof batteries> = {
  batteries,
  textiles,
  electronics,
  steel,
  furniture,
};

/**
 * Produktgruppen: zeigt, dass der Produktpass über Batterien hinaus trägt.
 * Links Auswahl mit Status (deckungsgleich mit der Roadmap), rechts horizontaler Karten-Stapel.
 */
export function ProductRangeSection({ content }: { content: ProductRangeContent }) {
  const { label, title, intro } = content;
  return (
    <EnterpriseSection labelledBy="product-range-title">
      <SectionHeader id="product-range-title" label={label} title={title} intro={intro} />
      <ProductRangeSwap content={content} images={IMAGES} />
    </EnterpriseSection>
  );
}
