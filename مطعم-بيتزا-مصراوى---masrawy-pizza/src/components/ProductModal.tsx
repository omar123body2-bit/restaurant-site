import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CRUST_OPTIONS, EXTRA_TOPPINGS } from '../data/restaurant';
import type { CartItem, ExtraTopping, MenuItem } from '../types/order';
import { formatEGP } from '../utils/format';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export function ProductModal({ item, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [selectedCrustId, setSelectedCrustId] = useState<string>('classic');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!item) return;
    // Default to middle size for pizzas (most popular), else first size
    const defaultSize =
      item.customizablePizza && item.sizes.length >= 2 ? item.sizes[1] : item.sizes[0];
    setSelectedSizeId(defaultSize.id);
    setSelectedCrustId('classic');
    setSelectedExtras([]);
    setNotes('');
    setQuantity(1);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const selectedSize = item.sizes.find((s) => s.id === selectedSizeId) ?? item.sizes[0];
  const selectedCrust = item.customizablePizza
    ? CRUST_OPTIONS.find((c) => c.id === selectedCrustId) ?? CRUST_OPTIONS[0]
    : null;

  const chosenExtras: ExtraTopping[] = item.customizablePizza
    ? EXTRA_TOPPINGS.filter((extra) => selectedExtras.includes(extra.id))
    : [];

  const extrasTotal = chosenExtras.reduce((sum, e) => sum + e.price, 0);
  const unitPrice = selectedSize.price + (selectedCrust?.extraPrice ?? 0) + extrasTotal;
  const lineTotal = unitPrice * quantity;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    const extrasKey = chosenExtras
      .map((e) => e.id)
      .sort()
      .join(',');
    const cartKey = `${item.id}::${selectedSize.id}::${selectedCrust?.id ?? 'none'}::${extrasKey}::${notes.trim()}`;

    onAddToCart({
      cartKey,
      itemId: item.id,
      name: item.name,
      image: item.image,
      sizeLabel: selectedSize.label,
      crustLabel: selectedCrust?.label,
      extras: chosenExtras,
      notes: notes.trim(),
      unitPrice,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="w-full sm:max-w-xl max-h-[92vh] bg-[#FAF9F7] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          {/* Header image or clean typographic header */}
          {item.image ? (
            <div className="relative aspect-[16/10] w-full bg-[#1D1B18] overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${item.imageCropClass ?? 'object-center'}`}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق التفاصيل"
                className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#171614] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#E7E3DC] bg-white">
              <span className="text-xs font-medium text-[#767169]">{item.categoryLabel}</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق التفاصيل"
                className="w-9 h-9 rounded-lg border border-[#E7E3DC] hover:bg-[#F3F1ED] text-[#171614] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="p-6 space-y-6">
            <div>
              <p className="text-xs text-[#767169] mb-1">
                {item.categoryLabel} · {item.englishName}
              </p>
              <h2 id="product-modal-title" className="font-display text-2xl font-bold text-[#171614] mb-2">
                {item.name}
              </h2>
              <p className="text-sm leading-relaxed text-[#57534D] mb-3">{item.description}</p>
              <p className="text-xs text-[#767169]">
                المكونات: {item.ingredients.join('، ')}
              </p>
            </div>

            {/* Size selection */}
            <fieldset>
              <legend className="text-sm font-bold text-[#171614] mb-3">اختر الحجم</legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {item.sizes.map((size) => {
                  const active = selectedSize.id === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`p-3 rounded-xl border text-right transition-colors cursor-pointer flex sm:flex-col items-center sm:items-start justify-between gap-1 ${
                        active
                          ? 'border-[#C8232C] bg-[#FDF2F2] text-[#171614]'
                          : 'border-[#E7E3DC] bg-white hover:border-[#B8B1A6] text-[#171614]'
                      }`}
                    >
                      <div>
                        <span className="text-sm font-bold block">{size.label}</span>
                        {size.detail && (
                          <span className="text-[11px] text-[#767169] block">{size.detail}</span>
                        )}
                      </div>
                      <span className="text-sm font-bold text-[#C8232C] tabular-nums">
                        {formatEGP(size.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Crust options for pizza */}
            {item.customizablePizza && (
              <fieldset>
                <legend className="text-sm font-bold text-[#171614] mb-3">نوع العجينة</legend>
                <div className="space-y-2">
                  {CRUST_OPTIONS.map((crust) => {
                    const active = selectedCrustId === crust.id;
                    return (
                      <button
                        key={crust.id}
                        type="button"
                        onClick={() => setSelectedCrustId(crust.id)}
                        className={`w-full px-4 py-3 rounded-xl border flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C8232C] bg-[#FDF2F2]'
                            : 'border-[#E7E3DC] bg-white hover:border-[#B8B1A6]'
                        }`}
                      >
                        <span className="text-sm font-medium text-[#171614]">{crust.label}</span>
                        <span className="text-xs font-bold tabular-nums text-[#57534D]">
                          {crust.extraPrice > 0 ? `+${crust.extraPrice} ج.م` : 'بدون زيادة'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* Extra toppings for pizza */}
            {item.customizablePizza && (
              <fieldset>
                <legend className="text-sm font-bold text-[#171614] mb-3">
                  إضافات اختيارية <span className="font-normal text-[#767169]">(اختياري)</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXTRA_TOPPINGS.map((topping) => {
                    const checked = selectedExtras.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        type="button"
                        onClick={() => toggleExtra(topping.id)}
                        aria-pressed={checked}
                        className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#C8232C] bg-[#FDF2F2]'
                            : 'border-[#E7E3DC] bg-white hover:border-[#B8B1A6]'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm text-[#171614]">
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                              checked
                                ? 'bg-[#C8232C] border-[#C8232C] text-white'
                                : 'border-[#C7C1B7] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </span>
                          {topping.label}
                        </span>
                        <span className="text-xs font-medium text-[#57534D] tabular-nums">
                          +{topping.price} ج.م
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {/* Order notes */}
            <div>
              <label htmlFor="item-notes" className="block text-sm font-bold text-[#171614] mb-2">
                ملاحظات على الصنف <span className="font-normal text-[#767169]">(اختياري)</span>
              </label>
              <input
                id="item-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="مثال: بدون بصل، تسوية زيادة، سبايسي..."
                className="w-full h-11 px-4 rounded-xl border border-[#E7E3DC] bg-white text-sm text-[#171614] placeholder:text-[#8E887E] focus:border-[#C8232C]"
              />
            </div>
          </div>
        </div>

        {/* Sticky footer CTA */}
        <div className="p-4 sm:px-6 bg-white border-t border-[#E7E3DC] flex items-center gap-3">
          <div className="inline-flex items-center border border-[#E7E3DC] rounded-xl bg-[#FAF9F7] shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="تقليل الكمية"
              className="w-10 h-11 flex items-center justify-center text-[#171614] hover:text-[#C8232C] transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center text-sm font-bold tabular-nums">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="زيادة الكمية"
              className="w-10 h-11 flex items-center justify-center text-[#171614] hover:text-[#C8232C] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C8232C] hover:bg-[#A91C24] text-white text-sm font-bold flex items-center justify-between transition-colors cursor-pointer"
          >
            <span>أضف إلى السلة</span>
            <span className="tabular-nums">{formatEGP(lineTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
