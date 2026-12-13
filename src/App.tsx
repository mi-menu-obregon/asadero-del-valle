import { useEffect, useMemo, useState } from 'react';
import {
  ShoppingBag,
} from 'lucide-react';
import {
  BEBIDAS_LEFT_ITEMS,
  BEBIDAS_RIGHT_ITEMS,
  CategoryFilterId,
  CORTES_FINOS_ITEMS,
  COSTILLAS_ITEMS,
  DE_CORTE_ITEMS,
  ENTRADAS_MAIN_ITEMS,
  EXTRAS_ITEMS,
  FILTER_TABS,
  formatMxn,
  MenuItem,
  PANELA_ASADA_ITEMS,
  POSTRES_ITEMS,
  QUESO_FUNDIDO_ITEMS,
  SECTION_MEDIA,
  TACOS_ITEMS,
} from './data/menuData';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuItemRow } from './components/MenuItemRow';
import { OrderDrawer, OrderLine } from './components/OrderDrawer';
import { ResilientImage } from './components/ResilientImage';

const STORAGE_KEY = 'asadero_del_valle_order_v1';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilterId>('all');
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [orderLines, setOrderLines] = useState<OrderLine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore invalid localStorage data
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orderLines));
    } catch {
      // Ignore quota errors
    }
  }, [orderLines]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const makeKey = (itemId: string, variant?: string) =>
    variant ? `${itemId}__${variant}` : itemId;

  const getQuantity = (itemId: string, variant?: string) => {
    const key = makeKey(itemId, variant);
    return orderLines.find((l) => l.key === key)?.quantity ?? 0;
  };

  const handleAddItem = (item: MenuItem, variant?: string) => {
    const key = makeKey(item.id, variant);
    const displayName = item.orderLabel ?? item.name;
    setOrderLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [
        ...prev,
        {
          key,
          itemId: item.id,
          name: displayName,
          variant,
          categoryLabel: item.categoryLabel,
          price: item.price,
          quantity: 1,
        },
      ];
    });
    setToastMessage(
      variant ? `${displayName} (${variant}) agregado` : `${displayName} agregado`
    );
  };

  const handleDecrementItem = (itemId: string, variant?: string) => {
    const key = makeKey(itemId, variant);
    handleDecrementByKey(key);
  };

  const handleIncrementByKey = (key: string) => {
    setOrderLines((prev) =>
      prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + 1 } : l))
    );
  };

  const handleDecrementByKey = (key: string) => {
    setOrderLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, quantity: l.quantity - 1 } : l))
        .filter((l) => l.quantity > 0)
    );
  };

  const handleRemoveByKey = (key: string) => {
    setOrderLines((prev) => prev.filter((l) => l.key !== key));
  };

  const handleClearOrder = () => {
    setOrderLines([]);
  };

  const totalCount = useMemo(
    () => orderLines.reduce((sum, l) => sum + l.quantity, 0),
    [orderLines]
  );

  const totalAmount = useMemo(
    () =>
      orderLines.reduce(
        (sum, l) => sum + (l.price !== null ? l.price * l.quantity : 0),
        0
      ),
    [orderLines]
  );

  const hasConsultPriceItems = useMemo(
    () => orderLines.some((l) => l.price === null),
    [orderLines]
  );

  const handleNavigateSection = (sectionId: string, category: CategoryFilterId) => {
    if (sectionId === 'inicio') {
      setActiveFilter('all');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (activeFilter !== 'all' && activeFilter !== category) {
      setActiveFilter('all');
    }

    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const handleHeroCategory = (category: 'tacos-extras' | 'cortes') => {
    setActiveFilter(category);
    window.setTimeout(() => {
      const el = document.getElementById('menu-filtros');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const filteredTacos = TACOS_ITEMS;
  const filteredExtras = EXTRAS_ITEMS;
  const filteredPostres = POSTRES_ITEMS;
  const filteredDeCorte = DE_CORTE_ITEMS;
  const filteredCostillas = COSTILLAS_ITEMS;
  const filteredCortesFinos = CORTES_FINOS_ITEMS;
  const filteredPanela = PANELA_ASADA_ITEMS;
  const filteredEntradasMain = ENTRADAS_MAIN_ITEMS;
  const filteredQuesoFundido = QUESO_FUNDIDO_ITEMS;
  const filteredBebidasLeft = BEBIDAS_LEFT_ITEMS;
  const filteredBebidasRight = BEBIDAS_RIGHT_ITEMS;

  const showTacosSection =
    activeFilter === 'all' || activeFilter === 'tacos-extras';
  const showCortesSection =
    activeFilter === 'all' || activeFilter === 'cortes';
  const showEntradasSection =
    activeFilter === 'all' || activeFilter === 'entradas';
  const showBebidasSection =
    activeFilter === 'all' || activeFilter === 'bebidas';

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Header onNavigateSection={handleNavigateSection} />

      <main id="inicio" className="flex-1">
        <HeroSection onSelectCategory={handleHeroCategory} />

        {/* Interactive Category Filter Bar & Search */}
        <section
          id="menu-filtros"
          className="max-w-6xl mx-auto px-4 md:px-6 pt-8 pb-4 scroll-mt-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
            <div
              role="tablist"
              aria-label="Filtrar categorías del menú"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`filter-${tab.id}`}
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-1.5 min-h-[38px] rounded-full font-label font-bold text-[14px] md:text-[15px] tracking-[0.5px] uppercase transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold ${
                      isSelected
                        ? 'bg-ember-red text-on-ember-red'
                        : 'bg-dark-surface-container text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Menu Sections */}
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex flex-col gap-12">

          {/* SECTION 1: TACOS, PLATILLO DE LOS DIOSES, EXTRAS & POSTRES */}
          {showTacosSection && (
            <section
              id="tacos"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
            >
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6">
                    <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2 mb-4">
                      <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[0.75px] md:tracking-[1px] text-dark-on-surface uppercase">
                        TACOS
                      </h2>
                    </div>

                    {filteredTacos.length > 0 && (
                      <ul className="divide-y divide-dark-outline-variant">
                        {filteredTacos.map((item) => (
                          <MenuItemRow
                            key={item.id}
                            item={item}
                            hideOrderButton
                            getQuantity={getQuantity}
                            onAdd={handleAddItem}
                            onDecrement={handleDecrementItem}
                          />
                        ))}
                      </ul>
                    )}

                    {/* Highlighted Callout: PLATILLO DE LOS DIOSES */}
                    <div className="mt-6 pt-4 border-t border-dark-outline-variant flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span className="font-headline text-[22px] md:text-[28px] leading-[34px] tracking-[0.75px] text-dark-tertiary uppercase">
                            PLATILLO DE LOS DIOSES
                          </span>
                        </div>
                      </div>
                  </div>

                {/* EXTRAS & POSTRES */}
                {(filteredExtras.length > 0 || filteredPostres.length > 0) && (
                  <div
                    id="extras"
                    className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6 scroll-mt-24"
                  >
                    {filteredExtras.length > 0 && (
                      <>
                        <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2 mb-4">
                          <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[0.75px] md:tracking-[1px] text-dark-on-surface uppercase">
                            EXTRAS
                          </h2>
                        </div>
                        <ul className="divide-y divide-dark-outline-variant">
                          {filteredExtras.map((item) => (
                            <MenuItemRow
                              key={item.id}
                              item={item}
                              hideOrderButton
                              getQuantity={getQuantity}
                              onAdd={handleAddItem}
                              onDecrement={handleDecrementItem}
                            />
                          ))}
                        </ul>
                      </>
                    )}

                    {filteredPostres.length > 0 && (
                      <div
                        className={
                          filteredExtras.length > 0
                            ? 'mt-8 pt-4 border-t border-dark-outline-variant'
                            : ''
                        }
                      >
                        <h3 className="font-headline text-[24px] md:text-[28px] leading-[34px] tracking-[0.75px] text-dark-on-surface uppercase mb-2">
                          POSTRES
                        </h3>
                        <ul className="divide-y divide-dark-outline-variant">
                          {filteredPostres.map((item) => (
                            <MenuItemRow
                              key={item.id}
                              item={item}
                              hideOrderButton
                              getQuantity={getQuantity}
                              onAdd={handleAddItem}
                              onDecrement={handleDecrementItem}
                            />
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Side Photography Column for Tacos & Extras */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <article className="rounded-md bg-dark-surface-container overflow-hidden">
                  <ResilientImage
                    src={SECTION_MEDIA.lorenzaCostra.src}
                    alt={SECTION_MEDIA.lorenzaCostra.alt}
                    fallbackLabel={SECTION_MEDIA.lorenzaCostra.fallbackLabel}
                    className="w-full h-64 object-cover"
                  />
                </article>
              </div>
            </section>
          )}

          {/* SECTION 2: DE CORTE, COSTILLAS & CORTES FINOS */}
          {showCortesSection && (
            <section
              id="de-corte"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
            >
              <div className="lg:col-span-5 flex flex-col gap-6 order-2 lg:order-1">
                <article className="rounded-md bg-dark-surface-container overflow-hidden">
                  <ResilientImage
                    src={SECTION_MEDIA.cortesFinos.src}
                    alt={SECTION_MEDIA.cortesFinos.alt}
                    fallbackLabel={SECTION_MEDIA.cortesFinos.fallbackLabel}
                    className="w-full h-72 object-cover"
                  />
                </article>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6 order-1 lg:order-2">
                {filteredDeCorte.length > 0 && (
                  <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6">
                    <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2 mb-4">
                      <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[0.75px] md:tracking-[1px] text-dark-on-surface uppercase">
                        DE CORTE
                      </h2>
                    </div>
                    <ul className="divide-y divide-dark-outline-variant">
                      {filteredDeCorte.map((item) => (
                        <MenuItemRow
                          key={item.id}
                          item={item}
                          hideOrderButton
                          getQuantity={getQuantity}
                          onAdd={handleAddItem}
                          onDecrement={handleDecrementItem}
                        />
                      ))}
                    </ul>
                  </div>
                )}

                {(filteredCostillas.length > 0 || filteredCortesFinos.length > 0) && (
                  <div
                    id="cortes-finos"
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-24"
                  >
                    {filteredCostillas.length > 0 && (
                      <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6">
                        <h2 className="font-headline text-[24px] md:text-[28px] leading-[34px] tracking-[0.75px] text-dark-on-surface uppercase border-b border-dark-outline-variant pb-2 mb-4">
                          COSTILLAS
                        </h2>
                        <ul className="divide-y divide-dark-outline-variant">
                          {filteredCostillas.map((item) => (
                            <MenuItemRow
                              key={item.id}
                              item={item}
                              hideOrderButton
                              getQuantity={getQuantity}
                              onAdd={handleAddItem}
                              onDecrement={handleDecrementItem}
                            />
                          ))}
                        </ul>
                      </div>
                    )}

                    {filteredCortesFinos.length > 0 && (
                      <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6">
                        <h2 className="font-headline text-[24px] md:text-[28px] leading-[34px] tracking-[0.75px] text-dark-on-surface uppercase border-b border-dark-outline-variant pb-2 mb-4">
                          CORTES FINOS
                        </h2>
                        <ul className="divide-y divide-dark-outline-variant">
                          {filteredCortesFinos.map((item) => (
                            <MenuItemRow
                              key={item.id}
                              item={item}
                              compact
                              hideOrderButton
                              getQuantity={getQuantity}
                              onAdd={handleAddItem}
                              onDecrement={handleDecrementItem}
                            />
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* SECTION 3: ENTRADAS (PANELA ASADA, ESPECIALIDADES, QUESO FUNDIDO) */}
          {showEntradasSection && (
            <section
              id="entradas"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24"
            >
              <div className="lg:col-span-7 bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6">
                <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2 mb-4">
                  <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[0.75px] md:tracking-[1px] text-dark-on-surface uppercase">
                    ENTRADAS
                  </h2>
                </div>

                {filteredPanela.length > 0 && (
                  <>
                    <h3 className="font-label font-bold text-[15px] tracking-[0.5px] text-dark-tertiary uppercase mb-1">
                      PANELA ASADA
                    </h3>
                    <ul className="divide-y divide-dark-outline-variant mb-6">
                      {filteredPanela.map((item) => (
                        <MenuItemRow
                          key={item.id}
                          item={item}
                          hideOrderButton
                          getQuantity={getQuantity}
                          onAdd={handleAddItem}
                          onDecrement={handleDecrementItem}
                        />
                      ))}
                    </ul>
                  </>
                )}

                {filteredEntradasMain.length > 0 && (
                  <ul className="divide-y divide-dark-outline-variant mb-6">
                    {filteredEntradasMain.map((item) => (
                      <MenuItemRow
                        key={item.id}
                        item={item}
                        hideOrderButton
                        getQuantity={getQuantity}
                        onAdd={handleAddItem}
                        onDecrement={handleDecrementItem}
                      />
                    ))}
                  </ul>
                )}

                {filteredQuesoFundido.length > 0 && (
                  <>
                    <h3 className="font-label font-bold text-[15px] tracking-[0.5px] text-dark-tertiary uppercase mb-1">
                      QUESO FUNDIDO
                    </h3>
                    <ul className="divide-y divide-dark-outline-variant">
                      {filteredQuesoFundido.map((item) => (
                        <MenuItemRow
                          key={item.id}
                          item={item}
                          hideOrderButton
                          getQuantity={getQuantity}
                          onAdd={handleAddItem}
                          onDecrement={handleDecrementItem}
                        />
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <article className="rounded-md bg-dark-surface-container overflow-hidden">
                  <ResilientImage
                    src={SECTION_MEDIA.tuetanosEntradas.src}
                    alt={SECTION_MEDIA.tuetanosEntradas.alt}
                    fallbackLabel={SECTION_MEDIA.tuetanosEntradas.fallbackLabel}
                    className="w-full h-72 object-cover"
                  />
                </article>
              </div>
            </section>
          )}

          {/* SECTION 4: BEBIDAS */}
          {showBebidasSection && (
            <section
              id="bebidas"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch scroll-mt-24"
            >
              <div className="lg:col-span-8 bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-2 mb-4">
                    <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[0.75px] md:tracking-[1px] text-dark-on-surface uppercase">
                      BEBIDAS
                    </h2>
                    <span className="font-label font-bold text-[11px] leading-[16px] tracking-[0.75px] text-dark-secondary uppercase">
                      Refrescos, Cerveza y Shots
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredBebidasLeft.length > 0 && (
                      <ul className="divide-y divide-dark-outline-variant">
                        {filteredBebidasLeft.map((item) => (
                          <MenuItemRow
                            key={item.id}
                            item={item}
                            hideOrderButton
                            getQuantity={getQuantity}
                            onAdd={handleAddItem}
                            onDecrement={handleDecrementItem}
                          />
                        ))}
                      </ul>
                    )}

                    {filteredBebidasRight.length > 0 && (
                      <ul className="divide-y divide-dark-outline-variant">
                        {filteredBebidasRight.map((item) => (
                          <MenuItemRow
                            key={item.id}
                            item={item}
                            compact={!item.featured}
                            hideOrderButton
                            getQuantity={getQuantity}
                            onAdd={handleAddItem}
                            onDecrement={handleDecrementItem}
                          />
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <article className="h-full rounded-md bg-dark-surface-container overflow-hidden flex flex-col">
                  <ResilientImage
                    src={SECTION_MEDIA.bebidasCervezas.src}
                    alt={SECTION_MEDIA.bebidasCervezas.alt}
                    fallbackLabel={SECTION_MEDIA.bebidasCervezas.fallbackLabel}
                    className="w-full h-56 flex-1 object-cover"
                  />
                </article>
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />

      {/* Mobile compact floating order summary bar (only shown when cart has items, <= 56px height) */}
      {totalCount > 0 && !isOrderOpen && (
        <div className="md:hidden fixed bottom-3 inset-x-4 z-40">
          <button
            type="button"
            onClick={() => setIsOrderOpen(true)}
            className="w-full h-12 px-4 rounded-md bg-ember-red text-on-ember-red shadow-xl border border-dark-outline-variant flex items-center justify-between gap-3 cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-label font-bold text-sm">
              <ShoppingBag className="w-4 h-4 text-delivery-gold" aria-hidden="true" />
              <span>Ver Pedido ({totalCount})</span>
            </span>
            <span className="font-mono font-semibold text-sm tabular-nums text-delivery-gold">
              {formatMxn(totalAmount)}
            </span>
          </button>
        </div>
      )}

      {/* Subtle add-to-order toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-6 right-4 md:right-6 z-40 px-4 py-2.5 rounded-md bg-dark-surface-container-high border border-delivery-gold/70 text-dark-on-surface shadow-lg flex items-center gap-2.5"
        >
          <span className="font-body text-xs font-bold">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsOrderOpen(true)}
            className="font-label font-bold text-xs text-delivery-gold hover:underline cursor-pointer"
          >
            Ver
          </button>
        </div>
      )}

      <OrderDrawer
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        lines={orderLines}
        totalAmount={totalAmount}
        hasConsultPriceItems={hasConsultPriceItems}
        onIncrement={handleIncrementByKey}
        onDecrement={handleDecrementByKey}
        onRemove={handleRemoveByKey}
        onClear={handleClearOrder}
      />
    </div>
  );
}
