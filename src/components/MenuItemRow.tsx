import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { formatMxn, MenuItem } from '../data/menuData';

interface MenuItemRowProps {
  item: MenuItem;
  compact?: boolean;
  hideOrderButton?: boolean;
  getQuantity: (itemId: string, variant?: string) => number;
  onAdd: (item: MenuItem, variant?: string) => void;
  onDecrement: (itemId: string, variant?: string) => void;
}

export function MenuItemRow({
  item,
  compact = false,
  hideOrderButton = false,
  getQuantity,
  onAdd,
  onDecrement,
}: MenuItemRowProps) {
  const [showVariants, setShowVariants] = useState(false);

  const hasVariants = Boolean(item.variants && item.variants.length > 0);
  const directQty = hasVariants
    ? (item.variants ?? []).reduce((sum, v) => sum + getQuantity(item.id, v), 0)
    : getQuantity(item.id);

  const priceText =
    item.price === null
      ? 'Consultar'
      : item.priceDisplay ?? formatMxn(item.price);

  return (
    <li className="py-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <span
            className={
              item.featured
                ? 'font-title font-bold text-base text-dark-on-surface uppercase'
                : compact
                ? 'font-body text-[15px] leading-[22px] text-dark-on-surface'
                : 'font-body text-base leading-6 text-dark-on-surface'
            }
          >
            {item.name}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span
            className={
              item.price === null
                ? 'font-label font-bold text-xs text-dark-on-surface-variant uppercase tracking-wide'
                : 'font-mono font-semibold text-[15px] text-dark-on-surface tabular-nums'
            }
          >
            {priceText}
          </span>

          {!hideOrderButton && (!hasVariants ? (
            directQty > 0 ? (
              <div className="inline-flex items-center rounded border border-dark-outline-variant bg-dark-surface-container overflow-hidden">
                <button
                  type="button"
                  onClick={() => onDecrement(item.id)}
                  aria-label={`Quitar uno de ${item.name}`}
                  className="w-8 h-8 flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-7 text-center font-mono text-xs font-semibold text-delivery-gold tabular-nums">
                  {directQty}
                </span>
                <button
                  type="button"
                  onClick={() => onAdd(item)}
                  aria-label={`Agregar otro ${item.name}`}
                  className="w-8 h-8 flex items-center justify-center text-dark-on-surface hover:bg-ember-red hover:text-on-ember-red transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAdd(item)}
                aria-label={`Agregar ${item.name} al pedido`}
                className="w-8 h-8 inline-flex items-center justify-center rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:bg-ember-red hover:border-ember-red hover:text-on-ember-red transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={() => setShowVariants((prev) => !prev)}
              aria-expanded={showVariants}
              aria-label={`Elegir sabor de ${item.name}`}
              className="px-2.5 h-8 inline-flex items-center justify-center gap-1.5 rounded border border-dark-outline-variant bg-dark-surface-container text-xs font-label font-bold text-dark-on-surface hover:border-delivery-gold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold whitespace-nowrap"
            >
              <span>{directQty > 0 ? `Elegir (${directQty})` : 'Elegir'}</span>
              <Plus className="w-3.5 h-3.5 text-delivery-gold" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {hasVariants && showVariants && (
        <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-1">
          {item.variants!.map((variant) => {
            const vQty = getQuantity(item.id, variant);
            return (
              <div
                key={variant}
                className="inline-flex items-center gap-1.5 rounded border border-dark-outline-variant bg-dark-surface-container px-2.5 py-1"
              >
                <span className="font-body text-xs text-dark-on-surface">
                  {variant}
                </span>
                {vQty > 0 && (
                  <button
                    type="button"
                    onClick={() => onDecrement(item.id, variant)}
                    aria-label={`Quitar ${variant}`}
                    className="w-6 h-6 inline-flex items-center justify-center rounded hover:bg-dark-surface-container-high text-dark-on-surface cursor-pointer"
                  >
                    <Minus className="w-3 h-3" aria-hidden="true" />
                  </button>
                )}
                {vQty > 0 && (
                  <span className="font-mono text-xs font-semibold text-delivery-gold tabular-nums px-0.5">
                    {vQty}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onAdd(item, variant)}
                  aria-label={`Agregar ${variant}`}
                  className="w-6 h-6 inline-flex items-center justify-center rounded bg-ember-red text-on-ember-red hover:bg-dark-primary-container transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </li>
  );
}
