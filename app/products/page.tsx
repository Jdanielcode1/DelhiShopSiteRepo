"use client";

import { PageHero } from "@/components/about";
import Link from "next/link";
import { Container, Section } from "@/components/ui";
import { useLanguage } from "@/lib/LanguageContext";

export default function ProductsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        title={t.productsHeroTitle}
        subtitle={t.productsHeroSubtitle}
        backgroundImage="/images/products_we_carry.png"
      />

      <Section variant="cream" padding="md">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Link
              href="/products/delhi"
              className="group rounded-sm border-2 border-primary-600 bg-background p-6 text-center transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <span className="block font-heading text-xl font-bold text-primary-700 mb-1">
                Delhi
              </span>
              <span className="block text-sm text-charcoal-light mb-4">
                Browse products available at our Delhi location.
              </span>
              <span className="font-medium text-primary-700 group-hover:underline">
                {t.viewDelhiProducts} →
              </span>
            </Link>
          </div>
        </Container>
      </Section>

    </>
  );
}
