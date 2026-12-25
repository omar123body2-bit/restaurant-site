import { RESTAURANT_INFO } from '../data/restaurant';

export function Footer() {
  return (
    <footer className="bg-[#171614] text-white/85 pt-12 pb-8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-10 border-b border-white/15">
          <div>
            <p className="font-display text-2xl font-bold text-white mb-2">
              {RESTAURANT_INFO.shortNameAr}
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-[34ch]">
              {RESTAURANT_INFO.nameEn} — بيتزا إيطالي وشرقي ومكرونة وكريب طازجة يومياً في فيصل،
              محافظة السويس.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white mb-3">روابط سريعة</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  قائمة الطعام والأسعار
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  عن المطعم
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  تواصل معنا وموقعنا
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white mb-3">بيانات التواصل</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>{RESTAURANT_INFO.address}</li>
              <li>{RESTAURANT_INFO.hours}</li>
              <li>
                <a
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  dir="ltr"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
          <p>© 2026 {RESTAURANT_INFO.nameAr} – فيصل، السويس. جميع الحقوق محفوظة.</p>
          <p>تقييم {RESTAURANT_INFO.rating}/5 من {RESTAURANT_INFO.reviewCount} تقييم</p>
        </div>
      </div>
    </footer>
  );
}
