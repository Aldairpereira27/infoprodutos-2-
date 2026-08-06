import { bonuses, landingPageContent } from '@el-secreto/content';
import { Container, PriceTag } from '@el-secreto/ui';
import { CheckoutCta } from '../components/CheckoutCta';
import { OfferViewTracker } from '../components/OfferViewTracker';
import { PageViewTracker } from '../components/PageViewTracker';
import { formattedOfferPrice, offer } from '../lib/offer';

const OFFER_SECTION_ID = 'offer-section';

/**
 * Landing page placeholder. Copy, design e secoes finais serao definidos
 * na etapa de copywriting (ver docs/ROADMAP.md) - nao usar em producao.
 */
export default function LandingPage() {
  const {
    hero,
    systemOverview,
    benefits,
    proof,
    offer: offerSection,
    guarantee,
    faq,
    finalCta,
  } = landingPageContent;

  return (
    <main className="min-h-screen bg-white pb-16 text-neutral-900">
      <PageViewTracker path="/" />
      <OfferViewTracker offerSlug={offer.productSlug} targetId={OFFER_SECTION_ID} />

      <Container>
        <section className="pt-12 text-center sm:pt-20" aria-labelledby="hero-heading">
          <h1 id="hero-heading" className="text-3xl font-bold sm:text-5xl">
            {hero.heading}
          </h1>
          <p className="mt-4 text-lg text-neutral-600">{hero.body}</p>
        </section>

        <section className="mt-12" aria-labelledby="system-overview-heading">
          <h2 id="system-overview-heading" className="text-2xl font-bold sm:text-3xl">
            {systemOverview.heading}
          </h2>
          <p className="mt-3 text-neutral-600">{systemOverview.body}</p>
        </section>

        <section className="mt-12" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="text-2xl font-bold sm:text-3xl">
            {benefits.heading}
          </h2>
          <p className="mt-3 text-neutral-600">{benefits.body}</p>
        </section>

        <section className="mt-12" aria-labelledby="bonuses-heading">
          <h2 id="bonuses-heading" className="text-2xl font-bold sm:text-3xl">
            [PLACEHOLDER] Bonos incluidos
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {bonuses.map((bonus) => (
              <li key={bonus.id} className="rounded-lg border border-neutral-200 p-4">
                <p className="font-semibold">{bonus.title}</p>
                <p className="mt-1 text-sm text-neutral-600">{bonus.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="proof-heading">
          <h2 id="proof-heading" className="text-2xl font-bold sm:text-3xl">
            {proof.heading}
          </h2>
          <p className="mt-3 text-neutral-600">{proof.body}</p>
        </section>

        <section
          id={OFFER_SECTION_ID}
          className="mt-12 rounded-xl border border-rose-200 bg-rose-50 p-6 text-center"
          aria-labelledby="offer-heading"
        >
          <h2 id="offer-heading" className="text-2xl font-bold sm:text-3xl">
            {offerSection.heading}
          </h2>
          <p className="mt-2 text-neutral-600">{offerSection.body}</p>
          <div className="mt-4">
            <PriceTag formattedPrice={formattedOfferPrice} />
          </div>
          <div className="mt-6">
            <CheckoutCta
              offerSlug={offer.productSlug}
              checkoutUrl={offer.checkoutUrl}
              priceAmountInMinorUnits={offer.price.amountInMinorUnits}
              currency={offer.price.currency}
              ctaLocation="offer_section"
              label="[PLACEHOLDER] Quiero acceder ahora"
            />
          </div>
        </section>

        <section className="mt-12" aria-labelledby="guarantee-heading">
          <h2 id="guarantee-heading" className="text-2xl font-bold sm:text-3xl">
            {guarantee.heading}
          </h2>
          <p className="mt-3 text-neutral-600">{guarantee.body}</p>
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold sm:text-3xl">
            [PLACEHOLDER] Preguntas frecuentes
          </h2>
          <dl className="mt-4 space-y-4">
            {faq.map((item) => (
              <div key={item.id}>
                <dt className="font-semibold">{item.question}</dt>
                <dd className="mt-1 text-neutral-600">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 text-center" aria-labelledby="final-cta-heading">
          <h2 id="final-cta-heading" className="text-2xl font-bold sm:text-3xl">
            {finalCta.heading}
          </h2>
          <p className="mt-2 text-neutral-600">{finalCta.body}</p>
          <div className="mt-6">
            <CheckoutCta
              offerSlug={offer.productSlug}
              checkoutUrl={offer.checkoutUrl}
              priceAmountInMinorUnits={offer.price.amountInMinorUnits}
              currency={offer.price.currency}
              ctaLocation="final_cta"
              label="[PLACEHOLDER] Quiero acceder ahora"
            />
          </div>
        </section>
      </Container>
    </main>
  );
}
