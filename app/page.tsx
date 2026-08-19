import PlaceholderImage from "../components/PlaceholderImage";
import Reveal from "../components/Reveal";
import { ArrowLink, ButtonLink, ClosingCta, SectionLabel } from "../components/ui";
import { films, packages, steps } from "../content/films";
import { filmLocations } from "../lib/site";

export default function Home() {
  return (
    <>
      {/* Hero -------------------------------------------------------------- */}
      <section className="px-6 pt-36 pb-20 sm:px-10 sm:pt-48 sm:pb-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="label text-espresso-soft">
              Wedding Films &bull; Utah + Beyond
            </p>
            <h1 className="font-display mt-8 text-5xl leading-[1.05] sm:text-7xl">
              Films that feel like the <em className="italic">day</em> did
            </h1>
            <p className="text-espresso-soft mt-8 max-w-lg text-base sm:text-lg">
              I&rsquo;m Joey. I film weddings the way they actually happen: the
              quiet moments before, the vows, the people who drove all night to
              be there. You get to be present. I&rsquo;ll keep the memory.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <ButtonLink href="/inquire" variant="gold">
                Check my availability &rarr;
              </ButtonLink>
              <ArrowLink href="/#films">See Films</ArrowLink>
            </div>
          </div>
          <Reveal delay={120}>
            <PlaceholderImage
              label="Couple at golden hour, wide and cinematic"
              ratio="4/5"
              tone="champagne"
            />
          </Reveal>
        </div>
      </section>

      {/* Locations strip --------------------------------------------------- */}
      <section className="border-line border-y px-6 py-12 sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <p className="label text-espresso-soft text-center">Filmed in</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {filmLocations.map((place) => (
              <span
                key={place}
                className="font-display text-espresso/70 text-lg sm:text-xl"
              >
                {place}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About ------------------------------------------------------------- */}
      <section
        id="about"
        className="bg-ivory-deep px-6 py-28 sm:px-10 sm:py-40"
      >
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <PlaceholderImage
              label="Candid portrait of Joey with his camera"
              ratio="4/5"
              tone="ivory"
            />
          </Reveal>
          <Reveal delay={120} className="lg:pr-10">
            <SectionLabel>Meet Joey</SectionLabel>
            <h2 className="font-display mt-8 text-4xl leading-tight sm:text-5xl">
              The best moments are the ones nobody{" "}
              <em className="italic">planned</em>
            </h2>
            <p className="text-espresso-soft mt-8 text-base leading-relaxed">
              I&rsquo;ve spent years behind a camera learning how to disappear
              into a room. That turns out to be the whole job at a wedding. The
              film you want is not the one where everyone is looking at me.
            </p>
            <p className="text-espresso-soft mt-5 text-base leading-relaxed">
              So I keep it light on the day, stay out of your photographer&rsquo;s
              way, and pay attention. Then I go home and cut something you will
              still want to watch on your tenth anniversary.
            </p>
            <div className="mt-10">
              <ArrowLink href="/inquire">Say Hello</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Films ------------------------------------------------------------- */}
      <section id="films" className="px-6 py-28 sm:px-10 sm:py-40">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="flex flex-col items-center gap-6 text-center">
            <SectionLabel align="center">Recent Films</SectionLabel>
            <h2 className="font-display max-w-2xl text-4xl sm:text-5xl">
              A few favorites
            </h2>
            <p className="text-espresso-soft max-w-xl text-base">
              Every couple and every place is different. Here is a taste of the
              days I have been lucky enough to film.
            </p>
          </Reveal>

          <div className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {films.map((film, i) => (
              <Reveal key={film.couple} delay={i * 90}>
                <div>
                  <PlaceholderImage
                    label={film.photo}
                    ratio="4/5"
                    tone={film.tone}
                    quiet
                  />
                  <h3 className="font-display mt-7 text-2xl">{film.couple}</h3>
                  <p className="label text-espresso-soft mt-3">
                    {film.location}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages ---------------------------------------------------------- */}
      <section
        id="packages"
        className="bg-ivory-deep px-6 py-28 sm:px-10 sm:py-40"
      >
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="flex flex-col items-center gap-6 text-center">
            <SectionLabel align="center">Packages</SectionLabel>
            <h2 className="font-display max-w-2xl text-4xl sm:text-5xl">
              What I offer
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-10 lg:grid-cols-3">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 90}>
                <div className="border-line flex h-full flex-col border bg-ivory px-9 py-12">
                  <p className="label text-champagne">{pkg.label}</p>
                  <h3 className="font-display mt-5 text-3xl">{pkg.name}</h3>
                  <p className="text-espresso-soft mt-4 text-sm leading-relaxed">
                    {pkg.summary}
                  </p>
                  <ul className="mt-9 flex-1 space-y-0">
                    {pkg.items.map((item) => (
                      <li
                        key={item}
                        className="border-line text-espresso-soft border-b py-3 text-sm last:border-b-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    <ArrowLink href="/inquire">Inquire for pricing</ArrowLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works ------------------------------------------------------ */}
      <section className="px-6 py-28 sm:px-10 sm:py-40">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="flex flex-col items-center gap-6 text-center">
            <SectionLabel align="center">How it works</SectionLabel>
            <h2 className="font-display max-w-2xl text-4xl sm:text-5xl">
              Simple from here
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-14 sm:grid-cols-3 sm:gap-10">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 90}>
                <div>
                  <p className="font-display text-champagne text-5xl italic">
                    {step.number}
                  </p>
                  <h3 className="font-display mt-6 text-2xl">{step.title}</h3>
                  <p className="text-espresso-soft mt-4 text-sm leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        headline="Let's make something worth keeping"
        body="Tell me a little about your day. I reply to every inquiry within 48 hours with availability and pricing."
        cta="Start an inquiry"
      />
    </>
  );
}
