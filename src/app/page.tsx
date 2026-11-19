import { Delivery } from '@/widgets/delivery/Delivery';
import { Hero } from '@/widgets/hero/Hero';
import { PopularProducts } from '@/widgets/popular-products/PopularProducts';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col md:gap-16 lg:gap-24">
      <Hero />
      <PopularProducts />
      <Delivery />
    </main>
  );
}
