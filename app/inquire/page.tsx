import type { Metadata } from "next";
import InquiryForm from "../../components/InquiryForm";
import PlaceholderImage from "../../components/PlaceholderImage";
import Reveal from "../../components/Reveal";
import { SectionLabel } from "../../components/ui";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Inquire | Joey Ballard Films",
  description:
    "Tell Joey about your wedding day. Every inquiry gets a reply within 48 hours with availability and pricing.",
};

export default function Inquire() {
  return (
    <>
      <section className="px-6 pt-36 pb-20 sm:px-10 sm:pt-48 sm:pb-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
          <SectionLabel align="center">Inquire</SectionLabel>
          <h1 className="font-display text-5xl sm:text-6xl">
            Tell me about your <em className="italic">day</em>
          </h1>
          <p className="text-espresso-soft max-w-xl text-base">
            A few short questions and that is it. I read every inquiry myself and
            reply within 48 hours with availability and pricing.
          </p>
        </div>
      </section>

      <section className="border-line border-t px-6 pb-28 sm:px-10 sm:pb-40">
        <div className="mx-auto grid max-w-[1200px] gap-16 pt-20 lg:grid-cols-[7fr_5fr] lg:gap-24">
          <Reveal>
            <InquiryForm />
          </Reveal>

          <Reveal delay={120} className="lg:pt-2">
            <PlaceholderImage
              label="Ceremony detail, soft and quiet"
              ratio="4/5"
              tone="sage"
              quiet
            />
            <div className="mt-10">
              <p className="label text-espresso-soft">Prefer email?</p>
              <a
                href={`mailto:${site.email}`}
                className="font-display link-rule mt-4 inline-block text-2xl"
              >
                {site.email}
              </a>
              <p className="text-espresso-soft mt-8 text-sm leading-relaxed">
                Based in Utah and happy to travel. If your date is outside the
                state, mention it and I will send travel details with your quote.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
