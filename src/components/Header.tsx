import { Phone } from 'lucide-react';
import { CategoryFilterId, RESTAURANT_INFO } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  onNavigateSection: (sectionId: string, category: CategoryFilterId) => void;
}

const NAV_LINKS: { label: string; sectionId: string; category: CategoryFilterId }[] = [
  { label: 'Tacos', sectionId: 'tacos', category: 'tacos-extras' },
  { label: 'De Corte', sectionId: 'de-corte', category: 'cortes' },
  { label: 'Cortes Finos', sectionId: 'cortes-finos', category: 'cortes' },
  { label: 'Entradas', sectionId: 'entradas', category: 'entradas' },
  { label: 'Extras', sectionId: 'extras', category: 'tacos-extras' },
  { label: 'Bebidas', sectionId: 'bebidas', category: 'bebidas' },
];

export function Header({ onNavigateSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-dark-surface-container-low border-b border-dark-outline-variant">
      <div className="h-2 wood-grain-bar w-full" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('inicio', 'all');
          }}
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-delivery-gold rounded"
        >
          <ResilientImage
            src={RESTAURANT_INFO.logoUrl}
            alt="Logo Asadero del Valle"
            variant="logo"
            className="w-11 h-11 rounded-full object-cover border border-dark-outline-variant shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title font-bold text-base text-dark-on-surface uppercase tracking-wide whitespace-nowrap leading-tight">
              {RESTAURANT_INFO.name}
            </span>
            <span className="font-label font-bold text-[11px] text-dark-secondary uppercase tracking-wider whitespace-nowrap leading-tight">
              {RESTAURANT_INFO.tagline}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-5"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.sectionId}
              href={`#${link.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(link.sectionId, link.category);
              }}
              className="font-label font-bold text-[13px] tracking-[0.5px] text-dark-on-surface-variant hover:text-dark-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-delivery-gold rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded bg-ember-red text-on-ember-red hover:bg-dark-primary-container focus-visible:outline-2 focus-visible:outline-delivery-gold transition-colors duration-150 whitespace-nowrap shrink-0"
            aria-label={`Llamar al ${RESTAURANT_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label font-bold text-[13px] tracking-[0.5px] tabular-nums">
              {RESTAURANT_INFO.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
