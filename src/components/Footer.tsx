import { Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer
      id="contacto"
      className="bg-dark-surface-container-low border-t border-dark-outline-variant mt-12"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <ResilientImage
            src={RESTAURANT_INFO.logoUrl}
            alt="Logo Asadero del Valle"
            variant="logo"
            className="w-16 h-16 rounded-full object-cover border border-dark-outline-variant shrink-0"
          />
          <div className="flex flex-col gap-1.5">
            <span className="font-label font-bold text-[13px] tracking-[0.5px] px-2.5 py-0.5 rounded bg-delivery-gold text-on-delivery-gold uppercase w-fit">
              {RESTAURANT_INFO.deliveryBadge}
            </span>
            <p className="font-body text-[15px] leading-[22px] text-dark-on-surface">
              {RESTAURANT_INFO.name} · {RESTAURANT_INFO.tagline} · Horario{' '}
              {RESTAURANT_INFO.schedule.toLowerCase()}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-ember-red text-on-ember-red hover:bg-dark-primary-container focus-visible:outline-2 focus-visible:outline-delivery-gold transition-colors duration-150 whitespace-nowrap"
          >
            <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-title font-bold text-lg tabular-nums">
              {RESTAURANT_INFO.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
      <div className="h-3 wood-grain-bar w-full" aria-hidden="true" />
    </footer>
  );
}
