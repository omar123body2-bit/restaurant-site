import { Phone, Star } from 'lucide-react';
import { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';

interface HeroProps {
  onBrowseMenu: () => void;
}

export function Hero({ onBrowseMenu }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm text-[#57534D] mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-medium text-[#171614]">{RESTAURANT_INFO.nameEn}</span>
              <span aria-hidden="true" className="text-[#B8B1A6]">·</span>
              <span>فيصل، السويس</span>
              <span aria-hidden="true" className="text-[#B8B1A6]">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                {RESTAURANT_INFO.rating}/5 ({RESTAURANT_INFO.reviewCount} تقييم)
              </span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.2] text-[#171614] [text-wrap:balance] mb-5">
              بيتزا طازجة من الفرن على مدار 24 ساعة في قلب فيصل
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.75] text-[#57534D] max-w-[54ch] mb-8">
              عجينة محضرة يومياً، جبنة موتزاريلا غنية، وخلطاتنا الخاصة بين البيتزا الإيطالي
              والشرقي والمكرونة والكريب. تصفح القائمة، خصص طلبك، وأرسله مباشرة عبر واتساب أو
              الهاتف خلال ثوانٍ.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseMenu}
                className="px-7 py-3.5 min-h-[48px] rounded-xl bg-[#C8232C] hover:bg-[#A91C24] text-white text-[15px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                اطلب الآن من المنيو
              </button>

              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl border border-[#D8D3CA] bg-white hover:border-[#171614] text-[#171614] text-[15px] font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#C8232C] shrink-0" />
                <span className="tabular-nums" dir="ltr">
                  {RESTAURANT_INFO.phone}
                </span>
              </a>
            </div>
          </div>

          {/* Hero appetizing photograph */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden bg-[#1D1B18]">
            {!imageError ? (
              <img
                src={RESTAURANT_INFO.heroImage}
                alt="بيتزا طازجة ساخنة بالبيبروني والجبنة الموتزاريلا من فرن مطعم بيتزا مصراوى"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-[20%_70%] scale-[1.16] transition-transform duration-700 hover:scale-[1.2]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#2B2621] to-[#171614] text-white">
                <p className="font-display text-3xl font-bold mb-2">{RESTAURANT_INFO.shortNameAr}</p>
                <p className="text-sm text-white/75">فيصل، محافظة السويس</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
            />
            <div className="absolute bottom-4 right-5 left-5 flex items-center justify-between text-white text-sm">
              <span className="font-medium">سوبر سوبريم مصراوى</span>
              <span className="tabular-nums text-white/90">تبدأ من 135 ج.م</span>
            </div>
          </div>
        </div>

        {/* Full-width 4-column service strip below hero split */}
        <div className="mt-10 sm:mt-14 pt-6 pb-6 border-y border-[#E7E3DC] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-[17px] font-bold text-[#171614] mb-1">مفتوح 24 ساعة</p>
            <p className="text-sm text-[#57534D]">نستقبل طلباتك في أي وقت طوال الأسبوع</p>
          </div>
          <div>
            <p className="font-display text-[17px] font-bold text-[#171614] mb-1">توصيل سريع</p>
            <p className="text-sm text-[#57534D]">{RESTAURANT_INFO.estimatedDelivery}</p>
          </div>
          <div>
            <p className="font-display text-[17px] font-bold text-[#171614] mb-1">توصيل مجاني</p>
            <p className="text-sm text-[#57534D] tabular-nums">
              للطلبات من {RESTAURANT_INFO.freeDeliveryThreshold} ج.م فأكثر
            </p>
          </div>
          <div>
            <p className="font-display text-[17px] font-bold text-[#171614] mb-1">طلب سهل ومباشر</p>
            <p className="text-sm text-[#57534D]">أكمل سلتك وأرسلها عبر واتساب أو الهاتف</p>
          </div>
        </div>
      </div>
    </section>
  );
}
