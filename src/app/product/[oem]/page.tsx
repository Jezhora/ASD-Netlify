import { notFound } from 'next/navigation';

import type { Product } from '@/entities/product';

import {
  findCatalogProduct,
  getAllCatalogProducts,
} from '@/widgets/catalog-products/config/content';
import {
  findPopularProduct,
  getPopularProductOems,
} from '@/widgets/popular-products/config/content';
import { ProductAnalogs } from '@/widgets/product-analogs/ProductAnalogs';
import {
  findProductAnalog,
  productAnalogs,
} from '@/widgets/product-analogs/config/content';
import { ProductBreadcrumb } from '@/widgets/product-details/ProductBreadcrumb';
import { ProductDetails } from '@/widgets/product-details/ProductDetails';
import { toProductDetails } from '@/widgets/product-details/config/content';

type ProductPageProps = {
  params: Promise<{ oem: string }>;
};

function productFromPopular(oem: string): Product | undefined {
  const popular = findPopularProduct(oem);

  if (!popular) {
    return undefined;
  }

  return {
    id: popular.id,
    brand: popular.brand,
    oem,
    title: popular.title,
    origin: popular.country,
    imageSrc: popular.imageSrc,
    availability: 'stock',
    stockCount: popular.stockCount,
    offer: { kind: 'price', caption: 'vat', amount: popular.price },
  };
}

function productFromAnalog(oem: string): Product | undefined {
  const analog = findProductAnalog(oem);

  if (!analog) {
    return undefined;
  }

  return {
    id: analog.id,
    brand: analog.brand,
    oem: analog.oem,
    title: analog.title,
    origin: analog.origin,
    imageSrc: analog.imageSrc,
    availability: 'stock',
    stockCount: analog.stockCount,
    offer: { kind: 'price', caption: 'vat', amount: analog.price },
  };
}

function resolveProduct(oem: string) {
  return (
    findCatalogProduct(oem) ?? productFromPopular(oem) ?? productFromAnalog(oem)
  );
}

export function generateStaticParams() {
  const oems = new Set([
    ...getAllCatalogProducts().map((product) => product.oem),
    ...getPopularProductOems(),
    ...productAnalogs.map((analog) => analog.oem),
  ]);

  return [...oems].map((oem) => ({ oem }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { oem } = await params;
  const product = resolveProduct(oem);

  if (!product) {
    return {};
  }

  return {
    title: product.title,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { oem } = await params;
  const product = resolveProduct(oem);

  if (!product) {
    notFound();
  }

  const details = toProductDetails(product);

  return (
    <main className="bg-appPrimary flex flex-1 flex-col pb-12 lg:pt-8 lg:pb-8">
      <ProductBreadcrumb product={details} />
      <ProductDetails product={details} />
      <ProductAnalogs />
    </main>
  );
}
