import { Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { buildWhatsAppUrl } from '../utils/format';

export function AboutAndContact() {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.address);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2000);
    } catch {
      setAddressCopied(false);
    }
  };

  // Keyless OpenStreetMap embed centered on Faisal, Suez
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    RESTAURANT_INFO.mapLng - 0.012
  }%2C${RESTAURANT_INFO.mapLat - 0.008}%2C${RESTAURANT_INFO.mapLng + 0.012}%2C${
    RESTAURANT_INFO.mapLat + 0.008
  }&layer=mapnik&marker=${RESTAURANT_INFO.mapLat}%2C${RESTAURANT_INFO.mapLng}`;

  const quickWhatsAppUrl = buildWhatsAppUrl(
    `مرحباً ${RESTAURANT_INFO.nameAr}، أرغب في الاستفسار أو طلب أوردر.`
  );

  return (
    <>
      {/* About section */}
      <section id="about" className="py-14 sm:py-20 bg-white border-y border-[#E7E3DC]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#C8232C] mb-2">عن مطعمنا</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171614] leading-tight [text-wrap:balance]">
                مذاق البيتزا الطازجة بين الشرق وإيطاليا في فيصل
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-[16px] leading-[1.85] text-[#57534D]">
                يقدم <strong>{RESTAURANT_INFO.nameAr}</strong> لعملائه في فيصل ومحافظة السويس
                تشكيلة تجمع بين البيتزا الإيطالي المقرمشة والبيتزا الشرقي بالخلطة المصرية
                الأصيلة، إلى جانب طواجن المكرونة بالجبنة والكريب والمقبلات الساخنة. نحرص على
                تجهيز العجينة طازجة يومياً والخدمة المتواصلة على مدار 24 ساعة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E7E3DC]">
                <div>
                  <p className="font-display text-2xl font-bold text-[#171614] tabular-nums flex items-center gap-1.5 mb-1">
                    {RESTAURANT_INFO.rating}/5
                    <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                  </p>
                  <p className="text-sm text-[#57534D] tabular-nums">
                    متوسط {RESTAURANT_INFO.reviewCount} تقييم من عملائنا
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#171614] mb-1">24 ساعة</p>
                  <p className="text-sm text-[#57534D]">جاهزون لخدمتك صباحاً ومساءً</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#171614] mb-1">تجهيز فوري</p>
                  <p className="text-sm text-[#57534D]">استلام من الفرع أو توصيل لباب البيت</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Map section */}
      <section id="contact" className="py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171614] mb-2">
              تواصل معنا وموقعنا
            </h2>
            <p className="text-sm sm:text-[15px] text-[#57534D]">
              يسعدنا استقبال طلباتك واستفساراتك عبر الهاتف أو واتساب أو زيارتنا في فرع فيصل.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-white border border-[#E7E3DC]">
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C8232C] mt-1 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-bold text-[#171614] mb-1">العنوان</h3>
                    <p className="text-sm text-[#57534D] leading-relaxed mb-2">
                      {RESTAURANT_INFO.address}
                      <br />
                      {RESTAURANT_INFO.city}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#171614] hover:text-[#C8232C] transition-colors cursor-pointer"
                    >
                      {addressCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#1F5C3A]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{addressCopied ? 'تم نسخ العنوان' : 'نسخ العنوان'}</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#F0ECE6]">
                  <Phone className="w-5 h-5 text-[#C8232C] mt-1 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#171614] mb-1">رقم الهاتف</h3>
                    <a
                      href={`tel:${RESTAURANT_INFO.phone}`}
                      dir="ltr"
                      className="text-[16px] font-bold text-[#171614] hover:text-[#C8232C] transition-colors tabular-nums inline-block"
                    >
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 border-t border-[#F0ECE6]">
                  <Clock className="w-5 h-5 text-[#C8232C] mt-1 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#171614] mb-1">مواعيد العمل</h3>
                    <p className="text-sm text-[#57534D]">{RESTAURANT_INFO.hours}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8 pt-6 border-t border-[#F0ECE6]">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1F5C3A] hover:bg-[#17482D] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>راسلنا واتساب</span>
                </a>
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border border-[#171614] hover:bg-[#171614] hover:text-white text-[#171614] text-sm font-bold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>اتصل الآن</span>
                </a>
              </div>
            </div>

            {/* Keyless OpenStreetMap interactive embed + Google Maps directions link */}
            <div className="lg:col-span-7 flex flex-col rounded-2xl overflow-hidden border border-[#E7E3DC] bg-white">
              <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] bg-[#EFECE6]">
                <iframe
                  title={`خريطة موقع ${RESTAURANT_INFO.nameAr} في فيصل، السويس`}
                  src={osmEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full border-0 absolute inset-0"
                />
              </div>
              <div className="p-4 sm:px-6 bg-white border-t border-[#E7E3DC] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#57534D]">
                  خريطة منطقة فيصل، السويس — موقع تقريبي لرمز Plus Code:{' '}
                  <span dir="ltr" className="font-bold text-[#171614]">
                    2F2R+45C
                  </span>
                </p>
                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C8232C] hover:text-[#A91C24] transition-colors whitespace-nowrap"
                >
                  <span>فتح الاتجاهات على خرائط جوجل</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
