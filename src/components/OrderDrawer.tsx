import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { formatMxn, RESTAURANT_INFO } from '../data/menuData';

export interface OrderLine {
  key: string;
  itemId: string;
  name: string;
  variant?: string;
  categoryLabel: string;
  price: number | null;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lines: OrderLine[];
  totalAmount: number;
  hasConsultPriceItems: boolean;
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export function OrderDrawer({
  isOpen,
  onClose,
  lines,
  totalAmount,
  hasConsultPriceItems,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: OrderDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildOrderMessage = () => {
    const header = `*Pedido — ${RESTAURANT_INFO.name}*`;
    const modeLine =
      deliveryMode === 'delivery'
        ? 'Tipo: Servicio a Domicilio'
        : 'Tipo: Recoger en Sucursal';

    const itemsBlock = lines
      .map((line) => {
        const label = line.variant ? `${line.name} (${line.variant})` : line.name;
        const linePrice =
          line.price !== null
            ? formatMxn(line.price * line.quantity)
            : 'Precio a consultar';
        return `• ${line.quantity}x ${label} — ${linePrice}`;
      })
      .join('\n');

    const totalLine = hasConsultPriceItems
      ? `*Total estimado:* ${formatMxn(totalAmount)} (+ artículos a consultar)`
      : `*Total:* ${formatMxn(totalAmount)}`;

    const details: string[] = [];
    if (customerName.trim()) details.push(`Nombre: ${customerName.trim()}`);
    if (deliveryMode === 'delivery' && address.trim()) {
      details.push(`Dirección: ${address.trim()}`);
    }
    if (notes.trim()) details.push(`Notas: ${notes.trim()}`);

    return [
      header,
      modeLine,
      '',
      itemsBlock,
      '',
      totalLine,
      ...(details.length > 0 ? ['', ...details] : []),
    ].join('\n');
  };

  const whatsappUrl = `${RESTAURANT_INFO.whatsappHref}?text=${encodeURIComponent(
    buildOrderMessage()
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div
        className="fixed inset-0 bg-black/70 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-md bg-dark-surface-container-low border-l border-dark-outline-variant flex flex-col h-full shadow-2xl">
        <div className="h-2 wood-grain-bar w-full shrink-0" aria-hidden="true" />

        <header className="px-5 py-4 border-b border-dark-outline-variant flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-delivery-gold" aria-hidden="true" />
            <h2
              id="order-drawer-title"
              className="font-headline text-xl text-dark-on-surface uppercase tracking-wide"
            >
              Mi Pedido
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {lines.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="px-2.5 py-1.5 rounded text-xs font-label font-bold text-dark-on-surface-variant hover:text-dark-error hover:bg-dark-surface-container transition-colors cursor-pointer"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar pedido"
              className="w-9 h-9 inline-flex items-center justify-center rounded border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-delivery-gold"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {lines.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-dark-secondary" aria-hidden="true" />
              </div>
              <h3 className="font-title font-bold text-lg text-dark-on-surface">
                Tu pedido está vacío
              </h3>
              <p className="font-body text-sm text-dark-on-surface-variant max-w-xs">
                Agrega tacos, cortes finos, entradas o bebidas desde el menú para armar tu orden y enviarla directo por WhatsApp.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded bg-ember-red text-on-ember-red font-label font-bold text-sm hover:bg-dark-primary-container transition-colors cursor-pointer"
              >
                Explorar el Menú
              </button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-dark-outline-variant border border-dark-outline-variant rounded-md bg-dark-surface-container/60 px-3.5">
                {lines.map((line) => (
                  <li key={line.key} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-body font-bold text-sm text-dark-on-surface leading-snug">
                        {line.name}
                      </p>
                      <p className="font-body text-xs text-dark-on-surface-variant mt-0.5">
                        {line.variant ? `${line.categoryLabel} · ${line.variant}` : line.categoryLabel}
                      </p>
                      <p className="font-mono text-xs text-dark-secondary tabular-nums mt-1">
                        {line.price !== null
                          ? `${formatMxn(line.price)} c/u`
                          : 'Precio a consultar'}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <div className="inline-flex items-center rounded border border-dark-outline-variant bg-dark-surface-container">
                        <button
                          type="button"
                          onClick={() => onDecrement(line.key)}
                          aria-label={`Disminuir cantidad de ${line.name}`}
                          className="w-8 h-8 flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-semibold text-dark-on-surface tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onIncrement(line.key)}
                          aria-label={`Aumentar cantidad de ${line.name}`}
                          className="w-8 h-8 flex items-center justify-center text-dark-on-surface hover:bg-ember-red hover:text-on-ember-red transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-dark-on-surface tabular-nums">
                          {line.price !== null
                            ? formatMxn(line.price * line.quantity)
                            : 'Consultar'}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemove(line.key)}
                          aria-label={`Eliminar ${line.name}`}
                          className="text-dark-on-surface-variant hover:text-dark-error transition-colors p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery / Pickup mode */}
              <div className="space-y-3">
                <span className="block font-label font-bold text-xs uppercase tracking-wider text-dark-on-surface-variant">
                  Modalidad de entrega
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-md bg-dark-surface-container border border-dark-outline-variant">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('delivery')}
                    className={`py-2 px-3 rounded text-xs font-label font-bold transition-colors cursor-pointer ${
                      deliveryMode === 'delivery'
                        ? 'bg-delivery-gold text-on-delivery-gold'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    A Domicilio
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('pickup')}
                    className={`py-2 px-3 rounded text-xs font-label font-bold transition-colors cursor-pointer ${
                      deliveryMode === 'pickup'
                        ? 'bg-delivery-gold text-on-delivery-gold'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    Recoger en Sucursal
                  </button>
                </div>

                <div className="space-y-2.5">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block font-label font-bold text-xs text-dark-on-surface-variant mb-1"
                    >
                      Tu nombre (opcional)
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full px-3 py-2 rounded border border-dark-outline-variant bg-dark-surface-container text-sm text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-delivery-gold"
                    />
                  </div>

                  {deliveryMode === 'delivery' && (
                    <div>
                      <label
                        htmlFor="order-address"
                        className="flex items-center gap-1.5 font-label font-bold text-xs text-dark-on-surface-variant mb-1"
                      >
                        <MapPin className="w-3.5 h-3.5 text-delivery-gold" aria-hidden="true" />
                        <span>Dirección y referencias</span>
                      </label>
                      <input
                        id="order-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Calle, número, colonia..."
                        className="w-full px-3 py-2 rounded border border-dark-outline-variant bg-dark-surface-container text-sm text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-delivery-gold"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block font-label font-bold text-xs text-dark-on-surface-variant mb-1"
                    >
                      Notas para parrilla (opcional)
                    </label>
                    <textarea
                      id="order-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Término de corte, sin cebolla, salsas aparte..."
                      className="w-full px-3 py-2 rounded border border-dark-outline-variant bg-dark-surface-container text-sm text-dark-on-surface placeholder:text-dark-outline focus:outline-none focus:border-delivery-gold resize-none"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="px-5 py-4 border-t border-dark-outline-variant bg-dark-surface-container space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs text-dark-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-delivery-gold" aria-hidden="true" />
                <span>Horario: {RESTAURANT_INFO.schedule}</span>
              </span>
              <span>Pago contra entrega o en caja</span>
            </div>

            <div className="flex items-baseline justify-between pt-1 border-t border-dark-outline-variant">
              <span className="font-title font-bold text-base text-dark-on-surface">
                {hasConsultPriceItems ? 'Subtotal estimado' : 'Total del pedido'}
              </span>
              <span className="font-mono font-semibold text-xl text-delivery-gold tabular-nums">
                {formatMxn(totalAmount)}
              </span>
            </div>

            {hasConsultPriceItems && (
              <p className="text-[11px] text-dark-on-surface-variant">
                Incluye destilados cuyo precio por shot se confirma por WhatsApp o en mesa.
              </p>
            )}

            <div className="flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-whatsapp-green text-on-whatsapp-green hover:bg-delivery-gold hover:text-on-delivery-gold font-label font-bold text-sm transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar Pedido por WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface hover:bg-dark-surface-container-high font-label font-bold text-xs transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-whatsapp-green" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar resumen</span>
                    </>
                  )}
                </button>

                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded bg-ember-red text-on-ember-red hover:bg-dark-primary-container font-label font-bold text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
