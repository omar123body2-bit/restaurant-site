import {
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';
import type { CartItem, ConfirmedOrder, CustomerDetails, FulfillmentType } from '../types/order';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatEGP,
  generateOrderNumber,
} from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    orderNote: '',
  });
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'confirmed' && items.length > 0) {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const isFreeDelivery = subtotal >= RESTAURANT_INFO.freeDeliveryThreshold;
  const deliveryFee =
    fulfillment === 'delivery' && items.length > 0 && !isFreeDelivery
      ? RESTAURANT_INFO.deliveryFee
      : 0;
  const total = subtotal + deliveryFee;
  const remainingForFreeDelivery = Math.max(0, RESTAURANT_INFO.freeDeliveryThreshold - subtotal);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customer.name.trim()) {
      setFormError('يرجى إدخال الاسم بالكامل.');
      return;
    }
    const cleanPhone = customer.phone.trim();
    if (cleanPhone.length < 8) {
      setFormError('يرجى إدخال رقم هاتف صحيح للتواصل.');
      return;
    }
    if (fulfillment === 'delivery' && !customer.address.trim()) {
      setFormError('يرجى كتابة عنوان التوصيل بالتفصيل داخل فيصل أو السويس.');
      return;
    }

    setFormError('');
    const orderNumber = generateOrderNumber();
    const whatsappMessage = buildWhatsAppOrderMessage({
      orderNumber,
      items,
      fulfillment,
      subtotal,
      deliveryFee,
      total,
      customer,
    });

    setConfirmedOrder({
      orderNumber,
      createdAt: new Date().toLocaleTimeString('ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...items],
      fulfillment,
      subtotal,
      deliveryFee,
      total,
      customer: { ...customer },
      whatsappMessage,
    });
    onClearCart();
    setStep('confirmed');
  };

  const handleCopyMessage = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={handleCloseDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات وإتمام الطلب"
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF9F7] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="px-5 py-4 bg-white border-b border-[#E7E3DC] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('cart');
                }}
                aria-label="العودة للسلة"
                className="w-8 h-8 rounded-lg hover:bg-[#F3F1ED] flex items-center justify-center text-[#171614] cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-bold text-[#171614]">
              {step === 'cart' && 'سلة المشتريات'}
              {step === 'checkout' && 'إتمام الطلب'}
              {step === 'confirmed' && 'تم تجهيز طلبك'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="إغلاق السلة"
            className="w-9 h-9 rounded-lg border border-[#E7E3DC] hover:bg-[#F3F1ED] text-[#171614] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: Cart Items */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-2xl bg-[#F3F1ED] flex items-center justify-center text-[#767169] mb-4">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-display text-xl font-bold text-[#171614] mb-1.5">
                    السلة فارغة حالياً
                  </p>
                  <p className="text-sm text-[#57534D] max-w-[26ch] mb-6">
                    تصفح قائمة مطعم بيتزا مصراوى وأضف أصنافك المفضلة للطلب.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="px-6 py-2.5 rounded-xl bg-[#C8232C] hover:bg-[#A91C24] text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    تصفح المنيو
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Fulfillment selector */}
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EFECE6]">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`py-2 px-3 text-sm font-bold rounded-lg transition-colors cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-white text-[#171614] shadow-sm'
                          : 'text-[#57534D] hover:text-[#171614]'
                      }`}
                    >
                      توصيل للمنزل
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`py-2 px-3 text-sm font-bold rounded-lg transition-colors cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-white text-[#171614] shadow-sm'
                          : 'text-[#57534D] hover:text-[#171614]'
                      }`}
                    >
                      استلام من الفرع
                    </button>
                  </div>

                  {/* Free delivery indicator */}
                  {fulfillment === 'delivery' && (
                    <div className="p-3 rounded-xl bg-white border border-[#E7E3DC] text-xs text-[#57534D]">
                      {isFreeDelivery ? (
                        <span className="font-bold text-[#1F5C3A]">
                          طلبك مؤهل للتوصيل المجاني داخل فيصل والسويس.
                        </span>
                      ) : (
                        <span>
                          أضف{' '}
                          <strong className="text-[#171614] tabular-nums">
                            {formatEGP(remainingForFreeDelivery)}
                          </strong>{' '}
                          للحصول على توصيل مجاني.
                        </span>
                      )}
                    </div>
                  )}

                  {/* Cart items list */}
                  <ul className="divide-y divide-[#E7E3DC] bg-white rounded-2xl border border-[#E7E3DC] px-4">
                    {items.map((item) => (
                      <li key={item.cartKey} className="py-4">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div className="min-w-0">
                            <h3 className="text-[15px] font-bold text-[#171614] leading-snug">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#767169] mt-0.5 leading-relaxed">
                              {item.sizeLabel}
                              {item.crustLabel ? ` · ${item.crustLabel}` : ''}
                              {item.extras.length > 0
                                ? ` · إضافات: ${item.extras.map((e) => e.label).join('، ')}`
                                : ''}
                            </p>
                            {item.notes && (
                              <p className="text-xs text-[#57534D] mt-0.5">
                                ملاحظة: {item.notes}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`حذف ${item.name}`}
                            className="p-1.5 rounded-lg text-[#767169] hover:text-[#C8232C] hover:bg-[#FDF2F2] transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-3 mt-3">
                          <div className="inline-flex items-center border border-[#E7E3DC] rounded-lg bg-[#FAF9F7]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, -1)}
                              aria-label="تقليل الكمية"
                              className="w-8 h-8 flex items-center justify-center text-[#171614] hover:text-[#C8232C] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, 1)}
                              aria-label="زيادة الكمية"
                              className="w-8 h-8 flex items-center justify-center text-[#171614] hover:text-[#C8232C] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#171614] tabular-nums">
                            {formatEGP(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 bg-white border-t border-[#E7E3DC] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#57534D]">
                    <span>المجموع الفرعي</span>
                    <span className="tabular-nums">{formatEGP(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#57534D]">
                    <span>رسوم التوصيل</span>
                    <span className="tabular-nums">
                      {fulfillment === 'pickup'
                        ? 'مجاني (استلام)'
                        : deliveryFee === 0
                        ? 'مجاني'
                        : formatEGP(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[16px] font-bold text-[#171614] pt-2 border-t border-[#F0ECE6]">
                    <span>الإجمالي</span>
                    <span className="tabular-nums">{formatEGP(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#C8232C] hover:bg-[#A91C24] text-white text-[15px] font-bold transition-colors cursor-pointer"
                >
                  متابعة لإتمام الطلب
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout form */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="p-3.5 rounded-xl bg-white border border-[#E7E3DC] text-xs text-[#57534D] flex items-center justify-between">
                <span>
                  {fulfillment === 'delivery' ? 'توصيل للمنزل' : 'استلام من الفرع'} · الدفع نقداً عند الاستلام
                </span>
                <span className="font-bold text-[#171614] tabular-nums">{formatEGP(total)}</span>
              </div>

              <div>
                <label htmlFor="customer-name" className="block text-sm font-bold text-[#171614] mb-1.5">
                  الاسم بالكامل <span className="text-[#C8232C]">*</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="مثال: أحمد محمد"
                  className="w-full h-11 px-4 rounded-xl border border-[#E7E3DC] bg-white text-sm text-[#171614] focus:border-[#C8232C]"
                />
              </div>

              <div>
                <label htmlFor="customer-phone" className="block text-sm font-bold text-[#171614] mb-1.5">
                  رقم الهاتف / واتساب <span className="text-[#C8232C]">*</span>
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={customer.phone}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="01XXXXXXXXX"
                  className="w-full h-11 px-4 rounded-xl border border-[#E7E3DC] bg-white text-sm text-[#171614] text-right focus:border-[#C8232C]"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label htmlFor="customer-address" className="block text-sm font-bold text-[#171614] mb-1.5">
                    عنوان التوصيل بالتفصيل <span className="text-[#C8232C]">*</span>
                  </label>
                  <textarea
                    id="customer-address"
                    required
                    rows={3}
                    value={customer.address}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
                    placeholder="المنطقة / الشارع / رقم العمارة والشقة / أقرب علامة مميزة..."
                    className="w-full p-3.5 rounded-xl border border-[#E7E3DC] bg-white text-sm text-[#171614] focus:border-[#C8232C] resize-none"
                  />
                </div>
              )}

              <div>
                <label htmlFor="customer-note" className="block text-sm font-bold text-[#171614] mb-1.5">
                  ملاحظات عامة للطلب <span className="font-normal text-[#767169]">(اختياري)</span>
                </label>
                <input
                  id="customer-note"
                  type="text"
                  value={customer.orderNote}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, orderNote: e.target.value }))}
                  placeholder="مثال: رن الجرس مرتين، إحضار فكة..."
                  className="w-full h-11 px-4 rounded-xl border border-[#E7E3DC] bg-white text-sm text-[#171614] focus:border-[#C8232C]"
                />
              </div>

              {formError && (
                <p role="alert" className="p-3 rounded-xl bg-[#FDF2F2] border border-[#F5C2C5] text-xs font-medium text-[#A91C24]">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-5 bg-white border-t border-[#E7E3DC] space-y-2.5">
              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#1F5C3A] hover:bg-[#17482D] text-white text-[15px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>تأكيد الطلب وإرساله عبر واتساب</span>
              </button>
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-xl border border-[#E7E3DC] hover:border-[#171614] text-[#171614] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8232C]" />
                <span>أو اطلب بالاتصال المباشر: {RESTAURANT_INFO.phone}</span>
              </a>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            <div className="p-5 rounded-2xl bg-white border border-[#E7E3DC] text-center">
              <div className="w-12 h-12 rounded-full bg-[#EAF4EE] text-[#1F5C3A] mx-auto mb-3 flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <p className="text-xs text-[#767169] mb-1">
                رقم الطلب <span className="tabular-nums font-bold text-[#171614]">{confirmedOrder.orderNumber}</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-[#171614] mb-1.5">
                طلبك جاهز للإرسال
              </h3>
              <p className="text-sm text-[#57534D]">
                اضغط الزر التالي لفتح رسالة الطلب الجاهزة على واتساب المطعم مباشرة، أو انسخ التفاصيل واتصل بنا.
              </p>
            </div>

            {/* Order message preview */}
            <div className="p-4 rounded-xl bg-white border border-[#E7E3DC]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#171614]">ملخص الطلب</span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#C8232C] hover:text-[#A91C24] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'تم النسخ' : 'نسخ النص'}</span>
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-xs leading-relaxed text-[#57534D] font-sans">
                {confirmedOrder.whatsappMessage}
              </pre>
            </div>

            <div className="space-y-2.5">
              <a
                href={buildWhatsAppUrl(confirmedOrder.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#1F5C3A] hover:bg-[#17482D] text-white text-[15px] font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>إرسال الآن عبر واتساب</span>
              </a>

              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-xl border border-[#E7E3DC] bg-white hover:border-[#171614] text-[#171614] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8232C]" />
                <span className="tabular-nums">اتصال بالفرع: {RESTAURANT_INFO.phone}</span>
              </a>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-2.5 text-sm font-medium text-[#57534D] hover:text-[#171614] transition-colors cursor-pointer"
              >
                العودة إلى الموقع
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
