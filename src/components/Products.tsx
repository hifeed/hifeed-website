'use client';

import React from 'react';
import { Clock, Leaf, TrendingDown, Truck } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import type { ProductCatalogItem, ProductPerkItem } from '../i18n/dictionaries';
import { PRODUCT_IMAGES } from '../lib/seo';
import { trackEvent } from '../lib/analytics';

const PERK_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  clock: Clock,
  'trending-down': TrendingDown,
  leaf: Leaf,
  truck: Truck,
};

const Products: React.FC = () => {
  const t = useTranslations('products');
  const { locale } = useLocale();
  const catalog = (t('catalog') as ProductCatalogItem[]) || [];
  const perks = (t('perks') as ProductPerkItem[]) || [];

  const handleSelectProduct = (product: ProductCatalogItem) => {
    trackEvent('product_cta_click', { locale, product: product.id });
    window.dispatchEvent(
      new CustomEvent('hifeed:select-product', {
        detail: { productName: `${product.name} (${product.code})` },
      }),
    );
    const target = document.getElementById('consultation');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="products-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>
          <p className="mt-2.5 text-base text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        {/* 3 towering frameless product packshots on pure white, GutJoy/HiMilk style */}
        <div className="mt-8 grid grid-cols-1 items-end gap-10 md:grid-cols-3 md:gap-8 lg:mt-12">
          {catalog.map((product) => (
            <article
              key={product.id}
              id={`product-${product.id}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="flex h-64 w-full items-end justify-center sm:h-80 lg:h-[360px]">
                <img
                  src={PRODUCT_IMAGES[product.id] ?? '/images/prod-complete-pellet.webp'}
                  alt={product.imageAlt}
                  width={960}
                  height={1286}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full w-auto select-none object-contain transition-transform duration-300 group-hover:-translate-y-2"
                />
              </div>

              <span className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-hifeed-cta">
                {product.tag}
              </span>

              <h3 className="mt-1.5 font-display text-xl font-bold text-hifeed-ink sm:text-2xl">
                {product.name}
              </h3>

              <p className="mt-1.5 text-sm text-hifeed-muted">
                {product.spec1} <span aria-hidden="true">·</span> {product.spec2}
              </p>

              <button
                type="button"
                onClick={() => handleSelectProduct(product)}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-hifeed-cta px-7 py-2.5 text-sm font-semibold text-white transition-all hover:bg-hifeed-forest active:scale-[0.98]"
              >
                {product.cta}
              </button>
            </article>
          ))}
        </div>

        {/* 4 centered open thin-line feature icons matching HiMilk Products strip */}
        <ul className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 border-t border-hifeed-border/70 pt-12 md:grid-cols-4">
          {perks.map((perk) => {
            const Icon = PERK_ICONS[perk.icon] ?? Leaf;
            return (
              <li key={perk.title} className="flex flex-col items-center text-center">
                <Icon className="h-9 w-9 text-hifeed-cta" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-3 font-display text-base font-bold text-hifeed-ink">
                  {perk.title}
                </p>
                <p className="mt-0.5 text-sm text-hifeed-muted">
                  {perk.desc}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Products;
