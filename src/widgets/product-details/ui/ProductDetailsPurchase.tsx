'use client';

import { Minus, Plus, ShoppingCart } from 'lucide-react';

import { useState } from 'react';

import { Button } from '@/shared/ui/button';

import { type ProductDetailsData, productDetailsLabels } from '../config/content';

type ProductDetailsPurchaseProps = {
  product: ProductDetailsData;
};

export function ProductDetailsPurchase({ product }: ProductDetailsPurchaseProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center lg:gap-4 lg:pt-2">
      <div className="bg-appLightBackground lg:bg-appProductDetailsBackground lg:border-appBorderTabletSecondary shadow-shadowLight rounded-sidebar flex w-fit items-center px-2 py-1 lg:border lg:px-4 lg:py-2.5">
        <button
          type="button"
          aria-label={productDetailsLabels.decrease}
          className="text-appFooterTabletText lg:text-appProductDetailsText cursor-pointer px-3"
          onClick={() => setQuantity((current) => Math.max(1, current - 1))}
        >
          <Minus
            aria-hidden="true"
            className="size-4"
          />
        </button>
        <span className="text-appCatalogText min-w-8 text-center text-xl leading-7 font-bold lg:text-base lg:leading-6 lg:font-semibold">
          {quantity}
        </span>
        <button
          type="button"
          aria-label={productDetailsLabels.increase}
          className="text-appFooterTabletText lg:text-appProductDetailsText cursor-pointer px-3"
          onClick={() => setQuantity((current) => current + 1)}
        >
          <Plus
            aria-hidden="true"
            className="size-4"
          />
        </button>
      </div>
      <Button
        type="button"
        className="lg:rounded-sidebar w-full px-6 py-3.5 text-xl leading-7 tracking-normal sm:w-auto sm:flex-1 lg:gap-3 lg:py-4 lg:text-sm lg:leading-5 lg:tracking-[0.7px]"
      >
        <ShoppingCart
          aria-hidden="true"
          className="size-5"
        />
        {product.cart}
      </Button>
    </div>
  );
}
