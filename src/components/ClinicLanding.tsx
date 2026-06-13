import Image from "next/image";
import { createElement, type HTMLAttributes } from "react";
import { MobileMenu } from "@/components/MobileMenu";
import {
  ActivityIcon,
  BarbellIcon,
  BoneIcon,
  CaretDownIcon as ChevronDown,
  CheckCircleIcon as Check,
  ClockIcon as Clock,
  FirstAidKitIcon,
  ConfettiIcon,
  GiftIcon,
  HandHeartIcon,
  HeartbeatIcon,
  HouseLineIcon,
  ListChecksIcon,
  MapPinIcon as MapPin,
  PersonArmsSpreadIcon,
  PersonSimpleRunIcon,
  PersonSimpleTaiChiIcon,
  PersonSimpleWalkIcon,
  PhoneIcon as Phone,
  PulseIcon,
  ShieldPlusIcon,
  SneakerMoveIcon,
  StarIcon as Star,
  StrategyIcon,
  UserFocusIcon,
  WheelchairMotionIcon,
  ChatCircleIcon as MessageCircle
} from "@phosphor-icons/react/dist/ssr";
import {
  areasServed,
  clinic,
  contactTrustAreas,
  directionsUrl,
  faqs,
  heroTrust,
  images,
  mapEmbedUrl,
  navItems,
  recoveryOutcomes,
  recoveryStories,
  services,
  specialOffers,
  testimonials,
  treatmentModalities,
  trustIndicators,
  whatsappUrl,
  whyChooseUs
} from "@/lib/clinic-data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

type MotionLikeProps = HTMLAttributes<HTMLElement> & {
  variants?: unknown;
  initial?: unknown;
  animate?: unknown;
  whileInView?: unknown;
  viewport?: unknown;
  transition?: unknown;
};

function createMotionElement(tag: "div" | "article") {
  return function MotionElement({
    variants,
    initial,
    animate,
    whileInView,
    viewport,
    transition,
    ...props
  }: MotionLikeProps) {
    void variants;
    void initial;
    void animate;
    void whileInView;
    void viewport;
    void transition;

    return createElement(tag, props);
  };
}

const m = {
  div: createMotionElement("div"),
  article: createMotionElement("article")
};

const treatmentIcons = [PulseIcon, HandHeartIcon, BarbellIcon, HouseLineIcon];
const serviceIcons = [
  BoneIcon,
  FirstAidKitIcon,
  PersonSimpleRunIcon,
  PersonSimpleTaiChiIcon,
  PersonArmsSpreadIcon,
  WheelchairMotionIcon,
  ShieldPlusIcon,
  SneakerMoveIcon
];
const outcomeIcons = [
  PersonSimpleWalkIcon,
  PersonSimpleRunIcon,
  FirstAidKitIcon,
  WheelchairMotionIcon,
  PersonArmsSpreadIcon,
  PersonSimpleTaiChiIcon
];
const heroTrustIcons = [HeartbeatIcon, ListChecksIcon, HouseLineIcon, UserFocusIcon];
const offerIcons = [GiftIcon, ConfettiIcon];
const ctaIconClass = "shrink-0 transition duration-200 ease-out group-hover:scale-110";

function whatsappWithMessage(message: string) {
  return `https://wa.me/${clinic.primaryPhone.whatsapp}?text=${encodeURIComponent(message)}`;
}

function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <m.div
      className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#8A6A12]">{eyebrow}</p>
      <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.75rem] lg:text-[2rem]">
        {title}
      </h2>
      <p className="mt-4 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">{description}</p>
    </m.div>
  );
}

function PrimaryLink({
  href,
  children,
  onClick,
  target
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  target?: "_blank";
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className="group inline-flex min-h-11 items-center justify-center rounded-full bg-[#14B8A6] px-5 text-sm font-semibold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0B1F4D] focus-visible:outline-[#14B8A6] active:translate-y-0"
    >
      {children}
    </a>
  );
}

function SecondaryLink({
  href,
  children,
  onClick,
  target
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  target?: "_blank";
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className="group inline-flex min-h-11 items-center justify-center rounded-full border border-[#14B8A6] bg-transparent px-5 text-sm font-semibold text-[#14B8A6] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECFEFF] active:translate-y-0"
    >
      {children}
    </a>
  );
}

function OutlineLink({
  href,
  children,
  target
}: {
  href: string;
  children: React.ReactNode;
  target?: "_blank";
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className="group inline-flex min-h-11 items-center justify-center rounded-full border border-[#14B8A6] bg-transparent px-5 text-sm font-semibold text-[#14B8A6] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECFEFF] active:translate-y-0"
    >
      {children}
    </a>
  );
}

function DarkSecondaryLink({
  href,
  children,
  target
}: {
  href: string;
  children: React.ReactNode;
  target?: "_blank";
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className="group inline-flex min-h-11 items-center justify-center rounded-full border border-white bg-transparent px-5 text-sm font-semibold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
    >
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/85 shadow-[0_14px_45px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <nav className="section-shell flex min-h-20 items-center justify-between" aria-label="Primary navigation">
        <a href="#home" className="group flex items-center">
          <Image
            src="/anck-logo.png"
            alt={`${clinic.name} logo`}
            width={220}
            height={90}
            className="h-[70px] w-auto object-contain"
          />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[13px] font-semibold text-[#334155] transition hover:bg-[#ECFEFF] hover:text-[#14B8A6]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <PrimaryLink href={whatsappUrl} target="_blank">
            <MessageCircle aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
            WhatsApp
          </PrimaryLink>
          <SecondaryLink href={clinic.primaryPhone.href}>
            <Phone aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
            Call Now
          </SecondaryLink>
        </div>

        <MobileMenu />
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#FFF8E1_0%,#FFFFFF_42%,#F8FAFC_100%)] pt-24 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#F8FAFC]" />
      <div className="section-shell relative pb-14 pt-4 sm:pb-20 sm:pt-8 lg:pb-24">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[0.98fr_1.02fr]">
          <m.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-white/90 px-4 py-2 text-[13px] font-semibold text-[#0B1F4D] shadow-[0_12px_35px_rgba(11,31,77,0.08)] sm:mb-6">
              <UserFocusIcon aria-hidden="true" weight="bold" className="h-4 w-4 text-[#8A6A12]" />
              {clinic.doctor}
            </div>
            <h1 className="max-w-3xl text-[1.6rem] font-extrabold leading-[1.14] tracking-[-0.04em] text-[#0B1F4D] sm:text-[2rem] lg:text-4xl">
              Move Better. Feel Stronger.
              <br />
              Live With Less Pain.
            </h1>
            <div className="mt-4 max-w-2xl space-y-2 text-[14px] leading-[1.7] text-[#334155] sm:mt-6 sm:text-[15px]">
              <p>When pain makes simple movement harder, you deserve clear guidance and steady care.</p>
              <p>We help patients reduce pain, move better and return to daily activities with more ease.</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3">
              {heroTrust.map((item, index) => {
                const Icon = heroTrustIcons[index] || ActivityIcon;
                return (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-2xl border border-[#D4AF37]/20 bg-white p-3 shadow-[0_14px_40px_rgba(11,31,77,0.06)] sm:gap-3 sm:p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                    <Icon aria-hidden="true" weight="bold" className="h-5 w-5" />
                  </span>
                  <span className="text-[13px] font-bold leading-[1.3] text-[#0B1F4D] sm:text-sm">{item}</span>
                </div>
                );
              })}
            </div>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#D4AF37]/30 bg-[#FFF8E1] p-4 text-[#0B1F4D] shadow-[0_16px_45px_rgba(11,31,77,0.06)]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#8A6A12] ring-1 ring-[#D4AF37]/25">
                <GiftIcon aria-hidden="true" weight="bold" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold leading-[1.35] text-[#0B1F4D]">Free Consultation Available</p>
                <p className="mt-1 text-[13px] font-semibold leading-[1.55] text-[#6B5210]">
                  Book your appointment and discuss your recovery concern before starting care.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-11 items-center justify-center rounded-full bg-[#14B8A6] px-6 text-sm font-bold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0B1F4D] active:translate-y-0"
              >
                <MessageCircle aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
                Speak On WhatsApp
              </a>
              <SecondaryLink href={clinic.primaryPhone.href}>
                <Phone aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
                Call For Guidance
              </SecondaryLink>
            </div>
          </m.div>

          <m.div
            className="relative"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
          >
            <div className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,transparent_70%)]" />
            <div className="absolute -inset-3 rounded-[2.5rem] bg-white/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2.25rem] border border-white bg-white p-3 shadow-[0_32px_100px_rgba(15,23,42,0.2)]">
              <Image
                src={images.hero}
                alt="Physiotherapy assessment and rehabilitation care in a clinical setting"
                width={1600}
                height={1067}
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="h-[25rem] w-full rounded-[1.75rem] object-cover shadow-[0_18px_50px_rgba(15,23,42,0.12)] sm:h-[31rem]"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/70 bg-white/92 p-5 shadow-2xl shadow-slate-950/10 backdrop-blur-xl">
                <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#8A6A12]">Recovery-focused care</p>
                <p className="mt-2 text-[15px] font-semibold text-[#0B1F4D]">
                  Care that connects pain relief, movement practice and everyday function.
                </p>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

function OffersSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#D4AF37]/25 bg-[linear-gradient(135deg,#FFF8E1_0%,#FFFFFF_52%,#F8FAFC_100%)] py-14 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute left-0 top-0 h-48 w-48 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#0B1F4D]/8 blur-3xl" />
      <div className="section-shell relative">
        <m.div
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#8A6A12]">New Patient Benefits</p>
          <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.75rem] lg:text-[2rem]">
            Special Offers For New Patients
          </h2>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">
            Begin your recovery journey with exclusive introductory benefits.
          </p>
        </m.div>
        <div className="grid gap-5 md:grid-cols-2">
          {specialOffers.map((offer, index) => {
            const Icon = offerIcons[index] || GiftIcon;
            return (
              <m.article
                key={offer.title}
                className="group relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/92 p-6 shadow-[0_22px_70px_rgba(15,23,42,0.08)] backdrop-blur"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#0B1F4D,#D4AF37)]" />
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12]">
                    <Icon aria-hidden="true" weight="bold" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="mb-3 inline-flex rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/10 px-3 py-1 text-xs font-bold text-[#6B5210]">
                      {offer.badge}
                    </div>
                    <h3 className="text-xl font-bold leading-[1.25] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.375rem]">
                      {offer.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">{offer.description}</p>
                    <ul className="mt-5 space-y-2.5">
                      {offer.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5 text-[13px] font-semibold leading-[1.55] text-[#334155] sm:text-sm">
                          <Check aria-hidden="true" weight="bold" className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6A12]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
        <p className="mx-auto mt-6 max-w-2xl rounded-2xl border border-[#D4AF37]/15 bg-white/70 px-4 py-3 text-center text-[13px] font-semibold leading-[1.55] text-[#6B5210]">
          Offer availability can be confirmed while booking your appointment.
        </p>
      </div>
    </section>
  );
}

function OutcomesSection() {
  return (
    <section className="defer-section border-t border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Recovery Outcomes"
          title="Recover What Matters Most"
          description="Tell us what movement feels difficult. We help you work toward the daily activities that matter most."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recoveryOutcomes.map((outcome, index) => {
            const Icon = outcomeIcons[index] || ActivityIcon;
            return (
              <m.article
                key={outcome.title}
                className="group rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/45 hover:shadow-[0_20px_55px_rgba(15,23,42,0.08)]"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.04 }}
              >
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm transition group-hover:bg-[#0B1F4D] group-hover:text-white">
                  <Icon aria-hidden="true" weight="bold" className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold leading-[1.25] tracking-[-0.025em] text-[#0B1F4D] sm:text-[1.375rem] lg:text-2xl">
                  {outcome.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">{outcome.description}</p>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="defer-section border-t border-slate-200/70 bg-white py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <m.div
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.75rem] lg:text-[2rem]">
            How We Support Your Recovery
          </h2>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">
            Every recovery journey is different. We look at your pain, movement limits and daily routine before deciding
            what care will help.
          </p>
        </m.div>
        <m.div
          className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_22px_70px_rgba(15,23,42,0.08)] sm:grid-cols-2 lg:grid-cols-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {trustIndicators.map((item) => (
            <div key={item} className="rounded-[1.5rem] bg-slate-50 p-6 transition hover:bg-[#FFF8E1]/80">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                <HandHeartIcon aria-hidden="true" weight="bold" className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold leading-[1.25] tracking-[-0.02em] text-[#0B1F4D] lg:text-2xl">{item}</h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">
                Practical guidance for pain relief, movement practice and daily activity progress.
              </p>
            </div>
          ))}
        </m.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="defer-section relative overflow-hidden border-t border-slate-200/70 bg-[#F8FAFC] py-14 sm:py-16 lg:py-20">
      <UserFocusIcon
        aria-hidden="true"
        weight="bold"
        className="pointer-events-none absolute left-4 top-20 h-40 w-40 text-[#D4AF37] opacity-[0.06] sm:left-8 sm:h-52 sm:w-52"
      />
      <div className="section-shell grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr]">
        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2.5rem] bg-[#FFF8E1]/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-2.5 shadow-[0_24px_70px_rgba(15,23,42,0.1)]">
            <Image
              src={images.doctor}
              alt={`${clinic.doctor}, consultant physiotherapist`}
              width={400}
              height={500}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>
        </m.div>

        <m.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.06 }}
        >
          <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.22em] text-[#8A6A12]">About Doctor</p>
          <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.75rem] lg:text-[2rem]">
            Meet {clinic.doctor}
          </h2>
          <p className="mt-3 text-base font-semibold leading-[1.35] tracking-[-0.025em] text-[#0B1F4D] sm:text-lg">
            Care that starts with listening, clear explanation and movement you can practise safely.
          </p>
          <div className="mt-4 space-y-3 text-[14px] leading-[1.65] text-[#334155] sm:text-[15px]">
            <p>
              {clinic.doctor} takes time to understand where the pain started, what activities are affected and what
              feels difficult at home, work or during exercise.
            </p>
            <p>
              Patients are guided through simple explanations, hands-on care when needed and exercises that match their
              current ability.
            </p>
          </div>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {[
              "Time to understand your pain and routine",
              "Exercises explained in simple steps",
              "Advice you can use between visits",
              "Progress reviewed as movement changes"
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                <Check aria-hidden="true" weight="bold" className="mt-1 h-4 w-4 shrink-0 text-[#8A6A12]" />
                <span className="text-[13px] font-medium leading-[1.55] text-[#334155] sm:text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex min-h-24 flex-col justify-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xl font-bold tracking-[-0.04em] text-[#8A6A12]">{clinic.experience}</p>
              <p className="mt-1 text-[13px] font-semibold text-[#334155]">Physiotherapy Experience</p>
            </div>
            <div className="flex min-h-24 flex-col justify-center rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xl font-bold tracking-[-0.04em] text-[#8A6A12]">Establishment Date</p>
              <p className="mt-1 text-[13px] font-semibold text-[#334155]">{clinic.established}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <PrimaryLink href={whatsappUrl} target="_blank">
              Get Guidance
            </PrimaryLink>
            <SecondaryLink href={clinic.primaryPhone.href}>Call For Guidance</SecondaryLink>
          </div>
        </m.div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="defer-section border-t border-slate-200/70 bg-white py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="How We Help"
          title="How We Help Patients Feel Better"
          description="Choose the concern closest to yours. Each service explains the kind of problem we commonly help with."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => {
            const Icon = serviceIcons[index] || ActivityIcon;
            return (
              <m.article
                key={service.title}
                className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.11)]"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: (index % 4) * 0.04 }}
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={`${service.title} physiotherapy care`}
                    width={1000}
                    height={700}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D]/45 to-transparent" />
                  <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-lg">
                    <Icon aria-hidden="true" weight="bold" className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold leading-[1.25] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.375rem] lg:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">{service.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.conditions.map((condition) => (
                      <span
                        key={condition}
                        className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-[#334155]"
                      >
                        {condition}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5">
                    <OutlineLink
                      href={whatsappWithMessage(
                        `Hello ${clinic.name}, I would like to ask more about ${service.title}.`
                      )}
                      target="_blank"
                    >
                      Get Guidance
                    </OutlineLink>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PrimaryLink href={whatsappUrl} target="_blank">
            Ask About Treatment
          </PrimaryLink>
          <SecondaryLink href={clinic.primaryPhone.href}>Call For Guidance</SecondaryLink>
        </div>
      </div>
    </section>
  );
}

function TreatmentsSection() {
  return (
    <section id="treatments" className="defer-section border-t border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Recovery Support"
          title="What May Happen During Your Care"
          description="Your session may include pain-relief methods, hands-on movement work, exercise practice or home visits when needed."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatmentModalities.slice(0, -1).map((treatment, index) => {
            const Icon = treatmentIcons[index] || ActivityIcon;
            return (
              <m.article
                key={treatment.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:shadow-xl hover:shadow-slate-900/5"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                  <Icon aria-hidden="true" weight="bold" className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-bold leading-[1.25] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.375rem] lg:text-2xl">
                  {treatment.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {treatment.items.map((item) => (
                    <li key={item} className="text-[14px] font-medium leading-[1.7] text-[#334155] sm:text-[15px]">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <OutlineLink
                    href={whatsappWithMessage(
                      `Hello ${clinic.name}, I would like to ask more about ${treatment.title}.`
                    )}
                    target="_blank"
                  >
                    Get Guidance
                  </OutlineLink>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="defer-section relative overflow-hidden border-t border-white/10 bg-[#0B1F4D] py-14 text-white sm:py-[6.25rem] lg:py-[7.5rem]">
      <StrategyIcon
        aria-hidden="true"
        weight="bold"
        className="pointer-events-none absolute right-4 top-14 h-44 w-44 text-white opacity-[0.04] sm:right-10 sm:h-56 sm:w-56"
      />
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-12">
          <m.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.22em] text-white">Why Patients Visit Us</p>
            <h2 className="text-2xl font-bold leading-[1.2] tracking-[-0.03em] text-white sm:text-[1.75rem] lg:text-[2rem]">
              A Calmer Way To Work Through Pain
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#F8FAFC]">
              We explain what may be causing the problem, what you can do safely and how to build progress without
              feeling rushed.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <PrimaryLink href={whatsappUrl} target="_blank">
                Speak To The Physiotherapist
              </PrimaryLink>
              <DarkSecondaryLink href={clinic.primaryPhone.href}>Call For Guidance</DarkSecondaryLink>
            </div>
          </m.div>

          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-x-6 lg:gap-y-4">
            {whyChooseUs.slice(0, 6).map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check aria-hidden="true" weight="bold" className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                <span className="text-[15px] font-semibold leading-[1.5] tracking-[-0.01em] text-white sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function RecoveryStoriesSection() {
  return (
    <section className="defer-section border-t border-slate-200/70 bg-white py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Recovery Stories"
          title="Real Recovery Stories"
          description="These examples show how care is usually structured: understand the problem, practise safely, then build toward daily life."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {recoveryStories.map((story, index) => (
            <m.article
              key={story.title}
              className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.07)]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
            >
              <div className="relative mb-5 h-48 overflow-hidden rounded-[1.5rem] bg-[#FFF8E1]">
                <Image
                  src={story.image}
                  alt={`${story.title} physiotherapy recovery support`}
                  width={900}
                  height={600}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D]/45 to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-[#8A6A12]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="text-xl font-bold leading-[1.25] tracking-[-0.03em] text-[#0B1F4D] sm:text-[1.375rem] lg:text-2xl">
                {story.title}
              </h3>
              <div className="mt-6 space-y-4">
                {story.timeline.map((step, stepIndex) => (
                  <div key={step} className="relative flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF8E1] text-sm font-semibold text-[#8A6A12] ring-1 ring-[#D4AF37]/25">
                        {stepIndex + 1}
                      </span>
                      {stepIndex < story.timeline.length - 1 ? <span className="h-full w-px bg-slate-200" /> : null}
                    </div>
                    <p className="pb-4 text-[14px] font-medium leading-[1.7] text-[#334155] sm:text-[15px]">{step}</p>
                  </div>
                ))}
              </div>
              <p className="mt-2 rounded-2xl bg-[#D4AF37]/10 p-4 text-[14px] font-semibold leading-[1.7] text-[#6B5210] sm:text-[15px]">
                {story.result}
              </p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="defer-section border-t border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Reviews"
          title="What Our Patients Say"
          description="Realistic patient-style feedback about pain, movement, home visits and returning to routine."
        />
        <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <m.article
              key={testimonial.review}
              className={`relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.07)] ${
                index % 3 === 1 ? "lg:mt-10" : ""
              } ${index % 3 === 2 ? "lg:min-h-[19rem]" : "lg:min-h-[17rem]"}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: (index % 3) * 0.04 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#0B1F4D] text-sm font-semibold text-white">
                    {testimonial.initials}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold leading-[1.3] text-[#0B1F4D]">
                      {testimonial.category}
                    </h3>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-[#D4AF37]">
                <span className="sr-only">5-star rating</span>
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} aria-hidden="true" weight="fill" className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-[15px] font-medium leading-[1.7] text-[#334155]">“{testimonial.review}”</p>
              <p className="mt-5 rounded-2xl bg-[#FFF8E1] p-4 text-[14px] font-semibold leading-[1.7] text-[#6B5210] sm:text-[15px]">
                {testimonial.result}
              </p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="defer-section border-t border-slate-200/70 bg-white py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell max-w-5xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions People Ask Before Booking"
          description="Clear answers about pain, recovery time, home physiotherapy, cost, location and when to start."
        />
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              name="faq-accordion"
              className="group rounded-[1.5rem] border border-slate-200 bg-white shadow-sm"
              open={index === 0}
            >
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-lg font-bold leading-[1.3] tracking-[-0.02em] text-[#0B1F4D] sm:px-7 sm:text-xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#14B8A6] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-6 text-[15px] leading-[1.7] text-[#334155] sm:px-7">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function AreasServedSection() {
  return (
    <section className="defer-section border-t border-slate-200/70 bg-[#F8FAFC] py-20 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Areas We Serve"
          title="Physiotherapy Near Andrahalli And Nearby Areas"
          description="Patients visit from nearby neighbourhoods for pain management, rehabilitation and home physiotherapy guidance."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areasServed.slice(0, 6).map((area, index) => (
            <m.article
              key={area}
              className="group rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D4AF37]/45 hover:bg-[#FFF8E1]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.03 }}
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                <MapPin aria-hidden="true" weight="bold" className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold leading-[1.25] tracking-[-0.02em] text-[#0B1F4D] sm:text-xl">{area}</h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">
                Physiotherapy guidance for pain management, rehabilitation, and movement recovery near {area}.
              </p>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="defer-section border-t border-slate-200/70 bg-white pb-8 pt-14 sm:py-[6.25rem] lg:py-[7.5rem]">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Tell Us What Movement Feels Difficult"
          description="Call or message the clinic if pain, surgery recovery, sports injury or stiffness is affecting daily life."
        />
        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <m.div
            className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#0B1F4D] p-6 text-white shadow-[0_24px_80px_rgba(15,23,42,0.18)] sm:p-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="absolute right-8 top-8 h-36 w-36 rounded-full bg-[#D4AF37]/10 blur-2xl" />
            <HouseLineIcon
              aria-hidden="true"
              weight="bold"
              className="pointer-events-none absolute bottom-6 right-6 h-36 w-36 text-white opacity-[0.035] sm:h-44 sm:w-44"
            />
            <div className="relative">
              <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-white">Recovery Guidance</p>
              <h3 className="mt-4 text-xl font-bold leading-[1.25] tracking-[-0.03em] text-white sm:text-2xl">
                Ask what to do next for pain, stiffness or recovery.
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#F8FAFC]">
                Share what hurts, what feels limited and how long it has been happening. We will guide you on the next
                sensible step.
              </p>
              <div className="mt-6 rounded-3xl border border-white/15 bg-white/[0.08] p-5">
                <h3 className="text-lg font-bold leading-[1.25] text-white sm:text-xl">During Clinic Hours</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#F8FAFC] sm:text-[15px]">
                  Calls and WhatsApp messages are checked during clinic hours. If we miss your call, please leave a
                  message with your concern.
                </p>
              </div>
              <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.06] p-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white">
                  Serving patients from
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {contactTrustAreas.map((area) => (
                    <span key={area} className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {["Clear Explanation", "Home Visit Available", "Easy To Reach", "Practical Exercises"].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <Check aria-hidden="true" weight="bold" className="h-4 w-4 shrink-0 text-white" />
                    <span className="text-sm font-semibold text-white">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryLink href={whatsappUrl} target="_blank">
                  <MessageCircle aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
                  Speak On WhatsApp
                </PrimaryLink>
                <DarkSecondaryLink href={clinic.primaryPhone.href}>
                  <Phone aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
                  Call For Guidance
                </DarkSecondaryLink>
              </div>
            </div>
          </m.div>

          <m.div
            className="grid gap-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                  <MapPin aria-hidden="true" weight="bold" className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-[#0B1F4D] sm:text-xl">Clinic Address</h3>
                <address className="mt-3 not-italic text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">
                  {clinic.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                  <Clock aria-hidden="true" weight="bold" className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-[#0B1F4D] sm:text-xl">Clinic Timings</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">Morning: {clinic.timings.morning}</p>
                <p className="text-[14px] leading-[1.7] text-[#334155] sm:text-[15px]">Evening: {clinic.timings.evening}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:col-span-2">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[#D4AF37]/25 bg-[#FFF8E1] text-[#8A6A12] shadow-sm">
                  <Phone aria-hidden="true" weight="regular" className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-[#0B1F4D] sm:text-xl">Contact Numbers</h3>
                <a href={clinic.primaryPhone.href} className="mt-3 block text-[14px] leading-[1.7] text-[#334155] hover:text-[#14B8A6] sm:text-[15px]">
                  {clinic.primaryPhone.label}: {clinic.primaryPhone.display}
                </a>
                <a href={clinic.secondaryPhone.href} className="block text-[14px] leading-[1.7] text-[#334155] hover:text-[#14B8A6] sm:text-[15px]">
                  {clinic.secondaryPhone.label}: {clinic.secondaryPhone.display}
                </a>
                <a href={clinic.email.href} className="mt-2 block text-[14px] leading-[1.7] text-[#334155] hover:text-[#14B8A6] sm:text-[15px]">
                  {clinic.email.display}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-sm">
              <div className="flex flex-col gap-3 border-b border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.03em] text-[#0B1F4D] sm:text-xl">Clinic Location</h3>
                  <p className="mt-2 text-[14px] text-[#334155] sm:text-[15px]">Get directions to {clinic.name}.</p>
                </div>
                <SecondaryLink href={directionsUrl} target="_blank">
                  Get Directions
                </SecondaryLink>
              </div>
              <iframe
                title={`${clinic.name} map`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full border-0"
                allowFullScreen
              />
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

function SintyzCredit({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://www.sintyz.com"
      target="_blank"
      rel="noreferrer"
      className={`font-semibold text-[#F8FAFC] transition hover:text-white ${className}`}
    >
      Website Designed &amp; Developed by Sintyz.
    </a>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0B1F4D] pb-40 pt-6 text-white sm:pb-32 sm:pt-8">
      <div className="section-shell">
        <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-5 py-5">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <p className="text-sm font-bold tracking-[-0.02em] text-white">{clinic.name}</p>
              <p className="mt-1 text-[13px] leading-[1.6] text-[#CBD5E1]">
                Copyright © {new Date().getFullYear()}. All rights reserved.
              </p>
            </div>
            <SintyzCredit className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs text-[#E2E8F0] md:text-right" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  return (
    <>
      <a
        href="https://www.sintyz.com"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-40 hidden min-h-11 items-center gap-2 rounded-full border border-[#14B8A6] bg-white/95 px-5 text-sm font-semibold text-[#0B1F4D] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#ECFEFF] hover:text-[#14B8A6] lg:inline-flex"
      >
        🚀 Website by Sintyz
      </a>
      <div className="fixed bottom-6 left-1/2 z-40 hidden w-[min(92vw,43rem)] -translate-x-1/2 items-center justify-between gap-4 rounded-full border border-white/70 bg-white/82 px-5 py-3 shadow-[0_22px_70px_rgba(15,23,42,0.18)] backdrop-blur-2xl md:flex">
        <p className="text-sm font-semibold text-[#0B1F4D]">Need Physiotherapy Guidance?</p>
        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14B8A6] px-5 text-sm font-semibold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0B1F4D] active:translate-y-0"
          >
            <MessageCircle aria-hidden="true" weight="regular" className={`h-6 w-6 ${ctaIconClass}`} />
            WhatsApp
          </a>
          <a
            href={clinic.primaryPhone.href}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#14B8A6] bg-transparent px-5 text-sm font-semibold text-[#14B8A6] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECFEFF]"
          >
            <Phone aria-hidden="true" weight="regular" className={`h-6 w-6 ${ctaIconClass}`} />
            Call Now
          </a>
        </div>
      </div>
    </>
  );
}

function MobileStickyBar() {
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 rounded-[1.4rem] border border-white/70 bg-white/94 p-2 shadow-[0_18px_50px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:hidden">
      <p className="mb-2 text-center text-xs font-semibold text-[#0B1F4D]">Need Physiotherapy Guidance?</p>
      <div className="grid grid-cols-2 gap-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-[#14B8A6] px-2 text-sm font-semibold !text-white transition duration-200 active:scale-[0.99]"
        >
          <MessageCircle aria-hidden="true" weight="regular" className={`h-6 w-6 ${ctaIconClass}`} />
          WhatsApp
        </a>
        <a
          href={clinic.primaryPhone.href}
          className="group flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-[#14B8A6] bg-white px-2 text-sm font-semibold text-[#14B8A6] transition duration-200 active:scale-[0.99]"
        >
          <Phone aria-hidden="true" weight="regular" className={`h-6 w-6 text-current ${ctaIconClass}`} />
          Call Now
        </a>
      </div>
    </div>
  );
}

export function ClinicLanding() {
  return (
    <>
      <Header />
      <main className="pb-20 sm:pb-0">
        <HeroSection />
        <OffersSection />
        <OutcomesSection />
        <TrustSection />
        <AboutSection />
        <ServicesSection />
        <TreatmentsSection />
        <WhyChooseUsSection />
        <RecoveryStoriesSection />
        <TestimonialsSection />
        <FaqSection />
        <AreasServedSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
      <MobileStickyBar />
    </>
  );
}
