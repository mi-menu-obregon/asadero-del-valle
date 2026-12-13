import { HERO_MEDIA, RESTAURANT_INFO } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectCategory: (category: 'tacos-extras' | 'cortes') => void;
}

export function HeroSection({ onSelectCategory }: HeroSectionProps) {
  return (
    <section className="border-b border-dark-outline-variant bg-dark-surface-container-low">
      <div className="wood-grain-bar py-2.5 px-4 text-center border-b border-dark-outline-variant">
        <h1 className="font-display text-[32px] leading-[38px] tracking-[1px] md:text-[56px] md:leading-[62px] md:tracking-[3px] text-on-wood-plank uppercase">
          MENU
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Showcase Photo */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <button
              type="button"
              onClick={() => onSelectCategory('tacos-extras')}
              className="w-full text-left rounded-md bg-dark-surface-container overflow-hidden transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold group"
            >
              <div className="overflow-hidden">
                <ResilientImage
                  src={HERO_MEDIA.left.src}
                  alt={HERO_MEDIA.left.alt}
                  fallbackLabel={HERO_MEDIA.left.fallbackLabel}
                  className="w-full h-56 object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
            </button>
          </div>

          {/* Center Brand Seal */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center text-center gap-4">
            <ResilientImage
              src={RESTAURANT_INFO.logoUrl}
              alt="Asadero del Valle - Tacos, Cortes y Más - 644 417 63 64"
              variant="logo"
              className="w-44 h-44 md:w-52 md:h-52 rounded-full object-cover border-2 border-dark-on-surface shadow-lg"
            />
          </div>

          {/* Right Showcase Photo */}
          <div className="lg:col-span-4 order-3">
            <button
              type="button"
              onClick={() => onSelectCategory('cortes')}
              className="w-full text-left rounded-md bg-dark-surface-container overflow-hidden transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold group"
            >
              <div className="overflow-hidden">
                <ResilientImage
                  src={HERO_MEDIA.right.src}
                  alt={HERO_MEDIA.right.alt}
                  fallbackLabel={HERO_MEDIA.right.fallbackLabel}
                  className="w-full h-56 object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
