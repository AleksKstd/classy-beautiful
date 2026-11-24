import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbSchema, PriceListSchema } from "@/components/seo/structured-data";
import { ProceduresGrid } from "@/components/procedures-grid";
import { Button } from "@/components/ui/button";
import { getActiveProcedures } from "@/lib/data/procedures";
import { BUSINESS } from "@/config/site";
import type { Procedure } from "@/types/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Процедури и цени",
  description:
    "Цени и продължителност на всички процедури в Classy & Beautiful: педикюр, мигли и вежди, терапии за лице, лазерна епилация и кола маска в София и Лом.",
  path: "/proceduri",
});

export default async function ProceduresPage() {
  // If the price list can't be loaded (database hiccup), keep the page up with a way forward
  // instead of failing the whole route.
  let procedures: Procedure[] | null = null;
  try {
    procedures = await getActiveProcedures();
  } catch (error) {
    console.error("Error loading procedures:", error);
  }

  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbSchema name="Процедури и цени" path="/proceduri" />
      {procedures && <PriceListSchema procedures={procedures} />}
      {/* Clean Header */}
      <section className="relative overflow-hidden pt-16 pb-12 mb-10 bg-gradient-to-b from-blush-light via-ivory to-white">
        <div aria-hidden="true" className="drops-layer">
          <div aria-hidden="true" className="absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-champagne blur-3xl" />
          <div aria-hidden="true" className="drop-dots absolute -top-32 -right-24 h-[28rem] w-[28rem]" />
        </div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Ценоразпис</p>
            <h1 className="text-5xl sm:text-6xl text-brand-black mb-4">Нашите процедури</h1>
            <p className="text-taupe-600 leading-relaxed">
              Цени и продължителност на всички процедури. Изберете процедура, за да запазите час.
            </p>
          </div>
        </div>
      </section>

      {/* Procedures Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {procedures ? (
            <ProceduresGrid procedures={procedures} />
          ) : (
            <div role="status" className="max-w-xl rounded-2xl bg-blush-light p-8">
              <h2 className="mb-3 text-3xl">Ценоразписът не се зареди</h2>
              <p className="mb-6 leading-relaxed text-taupe-600">
                В момента не можем да покажем цените. Опитайте отново след малко или ни се обадете на{" "}
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="whitespace-nowrap text-gold-dark underline underline-offset-2 hover:text-cocoa"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                .
              </p>
              <Button asChild>
                <a href="/proceduri">Опитай отново</a>
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
