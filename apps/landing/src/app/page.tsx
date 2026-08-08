import Image from 'next/image';
import { applyOfferTokens, bonuses, brandAssets, landingPageContent } from '@el-secreto/content';
import { Container, PriceTag } from '@el-secreto/ui';
import { CheckoutCta } from '../components/CheckoutCta';
import { OfferViewTracker } from '../components/OfferViewTracker';
import { PageViewTracker } from '../components/PageViewTracker';
import { formattedOfferPrice, offer } from '../lib/offer';

const OFFER_SECTION_ID = 'offer-section';

/**
 * Valores comerciais citados pela copy. Vem sempre de @el-secreto/config -
 * a copy usa tokens para nao duplicar esses numeros.
 */
const offerTokens = {
  planDurationDays: offer.planDurationDays,
  bonusCount: offer.bonusCount,
  guaranteeDays: offer.guaranteeDays,
};

const copy = (text: string) => applyOfferTokens(text, offerTokens);

/**
 * Landing page com a copy final da Fase 1. O design e os assets visuais
 * ainda serao definidos - ver docs/ROADMAP.md.
 */
export default function LandingPage() {
  const {
    hero,
    heroImage,
    heroImageCaption,
    systemOverview,
    benefits,
    bonusesSection,
    proof,
    proofStories,
    offer: offerSection,
    offerImage,
    guarantee,
    faqSection,
    faq,
    finalCta,
  } = landingPageContent;

  return (
    <main className="min-h-screen bg-white pb-16 text-neutral-900">
      <PageViewTracker path="/" />
      <OfferViewTracker offerSlug={offer.productSlug} targetId={OFFER_SECTION_ID} />

      <Container>
        <header className="pt-8">
          <Image
            src={brandAssets.logo.src}
            alt={brandAssets.logo.alt}
            width={brandAssets.logo.width}
            height={brandAssets.logo.height}
            priority
            className="h-10 w-auto"
          />
        </header>

        <section className="pt-10 text-center sm:pt-14" aria-labelledby="hero-heading">
          <h1 id="hero-heading" className="text-3xl font-bold sm:text-5xl">
            {copy(hero.heading)}
          </h1>
          <p className="mt-4 text-lg text-neutral-600">{copy(hero.body)}</p>
          <figure className="mt-8">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={heroImage.width}
              height={heroImage.height}
              priority
              sizes="(max-width: 640px) 100vw, 480px"
              className="mx-auto h-auto w-full max-w-[480px] rounded-xl"
            />
            <figcaption className="mt-2 text-sm text-neutral-500">{heroImageCaption}</figcaption>
          </figure>
        </section>

        <section className="mt-12" aria-labelledby="system-overview-heading">
          <h2 id="system-overview-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(systemOverview.heading)}
          </h2>
          <p className="mt-3 text-neutral-600">{copy(systemOverview.body)}</p>
        </section>

        <section className="mt-12" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(benefits.heading)}
          </h2>
          <p className="mt-3 text-neutral-600">{copy(benefits.body)}</p>
        </section>

        <section className="mt-12" aria-labelledby="bonuses-heading">
          <h2 id="bonuses-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(bonusesSection.heading)}
          </h2>
          <p className="mt-3 text-neutral-600">{copy(bonusesSection.body)}</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {bonuses.map((bonus) => (
              <li key={bonus.id} className="rounded-lg border border-neutral-200 p-4">
                <p className="font-semibold">{copy(bonus.title)}</p>
                <p className="mt-1 text-sm text-neutral-600">{copy(bonus.description)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="proof-heading">
          <h2 id="proof-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(proof.heading)}
          </h2>
          <p className="mt-3 text-neutral-600">{copy(proof.body)}</p>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {proofStories.map((story) => (
              <li key={story.id} className="rounded-lg border border-neutral-200 p-4">
                <Image
                  src={story.image.src}
                  alt={story.image.alt}
                  width={story.image.width}
                  height={story.image.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="h-auto w-full rounded-md"
                />
                <p className="mt-3 font-semibold">
                  {story.name}, {story.age} años
                </p>
                <p className="text-sm text-neutral-600">{story.location}</p>
                <p className="mt-1 text-xs text-neutral-500">{story.caption}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id={OFFER_SECTION_ID}
          className="mt-12 rounded-xl border border-rose-200 bg-rose-50 p-6 text-center"
          aria-labelledby="offer-heading"
        >
          <h2 id="offer-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(offerSection.heading)}
          </h2>
          <p className="mt-2 text-neutral-600">{copy(offerSection.body)}</p>
          <Image
            src={offerImage.src}
            alt={offerImage.alt}
            width={offerImage.width}
            height={offerImage.height}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, 360px"
            className="mx-auto mt-6 h-auto w-full max-w-[360px] rounded-lg"
          />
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
              label={copy(offerSection.ctaLabel ?? '')}
            />
          </div>
        </section>

        <section className="mt-12" aria-labelledby="guarantee-heading">
          <h2 id="guarantee-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(guarantee.heading)}
          </h2>
          <p className="mt-3 text-neutral-600">{copy(guarantee.body)}</p>
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(faqSection.heading)}
          </h2>
          <p className="mt-3 text-neutral-600">{copy(faqSection.body)}</p>
          <dl className="mt-4 space-y-4">
            {faq.map((item) => (
              <div key={item.id}>
                <dt className="font-semibold">{copy(item.question)}</dt>
                <dd className="mt-1 text-neutral-600">{copy(item.answer)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 text-center" aria-labelledby="final-cta-heading">
          <h2 id="final-cta-heading" className="text-2xl font-bold sm:text-3xl">
            {copy(finalCta.heading)}
          </h2>
          <p className="mt-2 text-neutral-600">{copy(finalCta.body)}</p>
          <div className="mt-6">
            <CheckoutCta
              offerSlug={offer.productSlug}
              checkoutUrl={offer.checkoutUrl}
              priceAmountInMinorUnits={offer.price.amountInMinorUnits}
              currency={offer.price.currency}
              ctaLocation="final_cta"
              label={copy(finalCta.ctaLabel ?? '')}
            />
          </div>
        </section>
      </Container>
    </main>
  );
}
