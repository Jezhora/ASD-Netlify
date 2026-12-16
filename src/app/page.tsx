import { Advantages } from '@/widgets/advantages/Advantages';
import { Cabinet } from '@/widgets/cabinet/Cabinet';
import { Delivery } from '@/widgets/delivery/Delivery';
import { Hero } from '@/widgets/hero/Hero';
import { MachinerySeries } from '@/widgets/machinery-series/MachinerySeries';
import { PopularProducts } from '@/widgets/popular-products/PopularProducts';
import { SpecialistHelp } from '@/widgets/specialist-help/SpecialistHelp';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col lg:mb-5 lg:gap-24">
      <Hero />
      <PopularProducts />
      <Delivery />
      <Advantages />
      <Cabinet />
      <SpecialistHelp />
      <MachinerySeries />
    </main>
  );
}
