import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Phone, MessageSquareText } from 'lucide-react';
import { Analytics } from './analytics';

export const PHONE_DISPLAY = '(587) 229-0648';
export const TEL_HREF = 'tel:+15872290648';
export const SMS_HREF =
  'sms:+15872290648?&body=' +
  encodeURIComponent("Hi Garage Reboot — here's a photo of my garage. Can I get a quote?");

/** Thumb-first sticky booking bar — mobile only, its own design surface. */
export function StickyMobileBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      role="region"
      aria-label="Book Garage Reboot"
    >
      <div className="grid grid-cols-2 border-t-4 border-brand-orange shadow-[0_-12px_32px_rgba(4,27,77,0.35)]">
        <a
          href={TEL_HREF}
          onClick={() => Analytics.phoneClick()}
          className="flex min-h-[60px] items-center justify-center gap-2 bg-brand-navy px-3 py-3 text-center font-black uppercase tracking-wider text-white active:brightness-125"
        >
          <Phone size={18} aria-hidden="true" />
          <span className="leading-tight">
            Call now
            <span className="block text-[10px] font-bold tracking-widest text-white/60">{PHONE_DISPLAY}</span>
          </span>
        </a>
        <a
          href={SMS_HREF}
          onClick={() => Analytics.smsClick()}
          className="flex min-h-[60px] items-center justify-center gap-2 bg-brand-orange px-3 py-3 text-center font-black uppercase tracking-wider text-white active:brightness-110"
        >
          <MessageSquareText size={18} aria-hidden="true" />
          <span className="leading-tight">
            Text a photo
            <span className="block text-[10px] font-bold tracking-widest text-white/75">For a quote</span>
          </span>
        </a>
      </div>
    </div>
  );
}

/* ── Generated SVG story assets (in-code, on-brand, no external files) ── */

function ClutterScene({ reduce }: { reduce: boolean }) {
  const boxes = [
    { x: 18, y: 78, w: 52, h: 40, c: '#FF6A00', r: -4 },
    { x: 62, y: 58, w: 58, h: 52, c: '#ffffff', r: 3 },
    { x: 112, y: 84, w: 46, h: 34, c: '#6BCB16', r: -2 },
    { x: 44, y: 30, w: 44, h: 34, c: '#ffffff', r: 6 },
    { x: 96, y: 38, w: 38, h: 30, c: '#FF6A00', r: -6 },
  ];
  return (
    <svg viewBox="0 0 180 130" className="h-full w-full" role="img" aria-label="A garage piled with boxes and clutter">
      <rect x="6" y="116" width="168" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" />
      {boxes.map((b, i) => (
        <motion.g
          key={i}
          initial={reduce ? false : { y: -26, opacity: 0, rotate: b.r * 2 }}
          whileInView={{ y: 0, opacity: 1, rotate: b.r }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: i * 0.14, type: 'spring', stiffness: 260, damping: 17 }}
          style={{ originX: '90px', originY: '90px' }}
        >
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="4" fill={b.c} fillOpacity={b.c === '#ffffff' ? 0.88 : 0.92} />
          <line x1={b.x + b.w / 2} y1={b.y} x2={b.x + b.w / 2} y2={b.y + b.h} stroke="#041B4D" strokeOpacity="0.35" strokeWidth="3" />
          <line x1={b.x} y1={b.y + 9} x2={b.x + b.w} y2={b.y + 9} stroke="#041B4D" strokeOpacity="0.25" strokeWidth="3" />
        </motion.g>
      ))}
      <motion.circle
        cx="150" cy="30" r="13" fill="none" stroke="#FF6A00" strokeWidth="5"
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.75, type: 'spring', stiffness: 300, damping: 14 }}
        style={{ originX: '150px', originY: '30px' }}
      />
      <line x1="141" y1="39" x2="159" y2="21" stroke="#FF6A00" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function PhoneScene({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 180 130" className="h-full w-full" role="img" aria-label="Texting a photo of your garage for a quote">
      <motion.g
        initial={reduce ? false : { y: 22, opacity: 0, rotate: -5 }}
        whileInView={{ y: 0, opacity: 1, rotate: -3 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: '90px', originY: '70px' }}
      >
        <rect x="58" y="8" width="64" height="114" rx="12" fill="#041B4D" />
        <rect x="64" y="18" width="52" height="82" rx="6" fill="#ffffff" />
        <rect x="69" y="24" width="42" height="34" rx="4" fill="#FF6A00" fillOpacity="0.25" />
        <rect x="74" y="42" width="14" height="12" fill="#FF6A00" />
        <rect x="90" y="36" width="16" height="18" fill="#041B4D" fillOpacity="0.75" />
        <circle cx="103" cy="30" r="4" fill="#6BCB16" />
        <rect x="69" y="64" width="34" height="7" rx="3.5" fill="#041B4D" fillOpacity="0.2" />
        <rect x="69" y="75" width="26" height="7" rx="3.5" fill="#041B4D" fillOpacity="0.14" />
        <rect x="69" y="88" width="42" height="9" rx="4.5" fill="#6BCB16" />
        <circle cx="90" cy="110" r="4" fill="#ffffff" fillOpacity="0.5" />
      </motion.g>
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i} cx={132 + i * 13} cy={30 - i * 9} r={4 + i} fill="#FF6A00"
          initial={reduce ? false : { scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 - i * 0.25 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 + i * 0.16, type: 'spring', stiffness: 320, damping: 15 }}
          style={{ originX: `${132 + i * 13}px`, originY: `${30 - i * 9}px` }}
        />
      ))}
      <motion.path
        d="M28 96 q10 -14 22 -6" fill="none" stroke="#6BCB16" strokeWidth="5" strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
      />
    </svg>
  );
}

function PriceScene({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 180 130" className="h-full w-full" role="img" aria-label="Clear pricing from eighty dollars">
      <motion.g
        initial={reduce ? false : { rotate: -14, opacity: 0 }}
        whileInView={{ rotate: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ type: 'spring', stiffness: 120, damping: 11 }}
        style={{ originX: '52px', originY: '18px' }}
      >
        <line x1="52" y1="10" x2="52" y2="30" stroke="#041B4D" strokeOpacity="0.4" strokeWidth="3" />
        <path d="M34 24 h64 l30 30 -46 46 -50 -50 z" fill="#FF6A00" />
        <circle cx="52" cy="48" r="7" fill="#ffffff" />
        <text x="80" y="66" textAnchor="middle" fontFamily="Oswald, Arial, sans-serif" fontWeight="700" fontSize="25" fill="#ffffff" transform="rotate(45 80 66)">$80</text>
        <text x="80" y="83" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10" letterSpacing="2" fill="#ffffff" fillOpacity="0.85" transform="rotate(45 80 83)">FROM</text>
      </motion.g>
      <motion.g
        initial={reduce ? false : { y: 16, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, duration: 0.45 }}
      >
        <rect x="100" y="94" width="72" height="32" rx="8" fill="#041B4D" />
        <text x="136" y="109" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10" letterSpacing="1.5" fill="#ffffff" fillOpacity="0.65">CLEANOUTS</text>
        <text x="136" y="122" textAnchor="middle" fontFamily="Oswald, Arial, sans-serif" fontWeight="700" fontSize="15" fill="#6BCB16">FROM $250</text>
      </motion.g>
    </svg>
  );
}

function TruckScene({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 180 130" className="h-full w-full" role="img" aria-label="The Garage Reboot crew hauling everything away">
      <rect x="4" y="108" width="172" height="5" rx="2.5" fill="#041B4D" fillOpacity="0.18" />
      {[0, 1, 2, 3].map((i) => (
        <motion.rect
          key={i} x={14 + i * 44} y="110" width="22" height="3" rx="1.5" fill="#FF6A00"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 0.75 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.12 }}
        />
      ))}
      <motion.g
        initial={reduce ? false : { x: -120, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <rect x="18" y="34" width="88" height="58" rx="6" fill="#041B4D" />
        <text x="62" y="68" textAnchor="middle" fontFamily="Oswald, Arial, sans-serif" fontWeight="700" fontSize="14" letterSpacing="1" fill="#FF6A00">REBOOT</text>
        <path d="M106 52 h30 l18 20 v20 h-48 z" fill="#041B4D" />
        <path d="M112 58 h20 l12 14 h-32 z" fill="#6BCB16" fillOpacity="0.8" />
        <rect x="148" y="76" width="8" height="10" rx="2" fill="#FF6A00" />
        {[42, 82, 128].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="96" r="13" fill="#232323" />
            <circle cx={cx} cy="96" r="6" fill="#ffffff" fillOpacity="0.85" />
          </g>
        ))}
        <rect x="30" y="20" width="20" height="16" rx="3" fill="#FF6A00" transform="rotate(-8 40 28)" />
        <rect x="56" y="16" width="24" height="18" rx="3" fill="#6BCB16" transform="rotate(6 68 25)" />
      </motion.g>
    </svg>
  );
}

function ReclaimScene({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox="0 0 180 130" className="h-full w-full" role="img" aria-label="A clear garage with room to park again">
      <motion.circle
        cx="148" cy="26" r="14" fill="#FF6A00"
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.55, type: 'spring', stiffness: 220, damping: 14 }}
        style={{ originX: '148px', originY: '26px' }}
      />
      <path d="M22 118 V46 L90 14 L158 46 V118" fill="none" stroke="#041B4D" strokeWidth="7" strokeLinejoin="round" />
      <motion.g
        initial={reduce ? false : { y: 34, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <path d="M44 96 q6 -20 30 -24 h34 q22 4 30 24 l4 10 H40 z" fill="#6BCB16" />
        <path d="M62 74 q8 -12 24 -13 h16 q14 2 20 13 z" fill="#041B4D" fillOpacity="0.85" />
        <circle cx="62" cy="108" r="11" fill="#232323" />
        <circle cx="62" cy="108" r="5" fill="#ffffff" />
        <circle cx="120" cy="108" r="11" fill="#232323" />
        <circle cx="120" cy="108" r="5" fill="#ffffff" />
        <rect x="132" y="92" width="9" height="7" rx="2" fill="#FF6A00" />
      </motion.g>
      <motion.path
        d="M34 40 l7 7 13 -14" fill="none" stroke="#6BCB16" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.45 }}
      />
    </svg>
  );
}

const CHAPTERS = [
  {
    num: '01', kicker: 'The problem', title: 'The Clutter',
    body: 'Boxes, bags, broken appliances. The garage stopped being a garage — and the car lives on the driveway.',
    Scene: ClutterScene, dark: true,
  },
  {
    num: '02', kicker: 'One text', title: 'Text a Photo',
    body: `Snap the mess and text it to ${PHONE_DISPLAY}. That photo is the fastest way to an honest quote.`,
    Scene: PhoneScene, dark: false,
  },
  {
    num: '03', kicker: 'No surprises', title: 'Know the Price',
    body: 'Junk removal from $80. Standard cleanouts from $250. Haul-away pricing includes dump fees.',
    Scene: PriceScene, dark: false,
  },
  {
    num: '04', kicker: 'We do the lifting', title: 'Crew Hauls It',
    body: 'Two-person crew, heavy lifting, final sweep. Same-day when crew is available.',
    Scene: TruckScene, dark: false,
  },
  {
    num: '05', kicker: 'The payoff', title: 'Reclaim Life',
    body: 'Park your car again. Storage that makes sense. Space that is finally yours.',
    Scene: ReclaimScene, dark: true,
  },
];

/**
 * Immersive story arc. Mobile: full-bleed chapters that animate in sequence.
 * Desktop: five chapters on one animated progress line. Reduced-motion: static.
 */
export function StoryJourney() {
  const reduce = useReducedMotion() ?? false;
  return (
    <section aria-label="How Garage Reboot works, step by step" className="overflow-hidden bg-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 sm:px-8 md:pt-24 lg:px-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="mb-3 text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange">
            The Garage Reboot Story
          </p>
          <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-tighter text-brand-navy sm:text-7xl">
            Cluttered <span className="text-brand-orange">→</span> Reclaimed
          </h2>
          <p className="mt-4 max-w-xl text-[15px] font-medium leading-relaxed text-brand-navy/65">
            Five chapters, one text message. Here is exactly how a packed Calgary garage becomes parking again.
          </p>
        </motion.div>

        {/* Animated progress line (desktop) */}
        <div className="relative mt-10 hidden lg:block" aria-hidden="true">
          <div className="h-1 rounded-full bg-brand-navy/10" />
          <motion.div
            className="absolute inset-y-0 left-0 h-1 origin-left rounded-full bg-gradient-to-r from-brand-orange to-brand-green"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-3 px-4 pb-16 pt-8 sm:px-8 md:pb-24 lg:grid-cols-5 lg:px-20">
        {CHAPTERS.map((ch, i) => (
          <motion.article
            key={ch.num}
            initial={reduce ? false : { opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.16, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className={`relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
              ch.dark ? 'bg-brand-navy text-white' : 'border border-brand-navy/10 bg-brand-soft text-brand-navy'
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -right-2 -top-5 font-display text-[104px] font-black leading-none ${
                ch.dark ? 'text-white/[0.06]' : 'text-brand-navy/[0.05]'
              }`}
            >
              {ch.num}
            </span>
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.32em] text-brand-orange">
                Chapter {ch.num} · {ch.kicker}
              </p>
              <div className="mx-auto my-5 h-36 max-w-[240px] lg:h-32">
                <ch.Scene reduce={reduce} />
              </div>
              <h3 className="font-display text-3xl font-black uppercase leading-none tracking-tight lg:text-2xl xl:text-3xl">
                {ch.title}
              </h3>
              <p className={`mt-3 text-sm font-medium leading-relaxed ${ch.dark ? 'text-white/65' : 'text-brand-navy/65'}`}>
                {ch.body}
              </p>
              {ch.num === '02' && (
                <a
                  href={SMS_HREF}
                  onClick={() => Analytics.smsClick()}
                  className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-brand-orange px-5 py-3 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-brand-orange/25 transition hover:brightness-110 active:scale-95"
                >
                  <MessageSquareText size={16} aria-hidden="true" /> Text a photo
                </a>
              )}
              {ch.num === '03' && (
                <a
                  href="#pricing"
                  onClick={() => Analytics.bookCTA('story-pricing')}
                  className="mt-5 inline-flex min-h-[48px] items-center rounded-xl bg-brand-navy px-5 py-3 text-sm font-black uppercase tracking-wider text-white transition hover:bg-brand-orange active:scale-95"
                >
                  See pricing
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
