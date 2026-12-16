import type { ProductDetailsData } from './config/content';
import { ProductDetailsInfo, ProductDetailsMedia } from './ui/index';

type ProductDetailsProps = {
  product: ProductDetailsData;
};

export function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <section className="bg-appPrimary max-w-page mx-auto w-full px-4 md:px-20 lg:px-16 lg:pb-16">
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-6">
        <ProductDetailsMedia product={product} />
        <ProductDetailsInfo product={product} />
      </div>
    </section>
  );
}
