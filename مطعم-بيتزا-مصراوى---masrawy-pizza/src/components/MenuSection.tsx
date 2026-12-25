import { Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurant';
import type { MenuCategory, MenuItem } from '../types/order';
import { formatEGP } from '../utils/format';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function MenuSection({ onSelectItem, onQuickAdd }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.englishName.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  const photoItems = filteredItems.filter((item) => Boolean(item.image));
  const listItems = filteredItems.filter((item) => !item.image);

  return (
    <section id="menu" className="py-14 sm:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171614] mb-2">
              قائمة الطعام والأسعار
            </h2>
            <p className="text-sm sm:text-[15px] text-[#57534D]">
              اختر أي صنف لتحديد الحجم والعجينة والإضافات، ثم أضفه للسلة. الأسعار المعروضة نموذج مبدئي بالجنيه المصري.
            </p>
          </div>

          {/* Live search input */}
          <div className="relative w-full md:w-[300px] shrink-0">
            <Search
              className="w-4 h-4 text-[#767169] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن بيتزا أو مكون..."
              aria-label="ابحث في القائمة"
              className="w-full h-11 pr-10 pl-9 rounded-xl border border-[#E7E3DC] bg-white text-sm text-[#171614] placeholder:text-[#8E887E] focus:border-[#C8232C] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="w-7 h-7 flex items-center justify-center rounded-md text-[#767169] hover:text-[#171614] absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category segmented filter bar */}
        <div
          role="tablist"
          aria-label="تصنيفات القائمة"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-10 border-b border-[#E7E3DC]"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2.5 min-h-[42px] text-sm font-medium rounded-t-lg border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#C8232C] text-[#C8232C] bg-[#FDF2F2]/60 font-bold'
                    : 'border-transparent text-[#57534D] hover:text-[#171614] hover:bg-[#F3F1ED]/60'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-[#E7E3DC] bg-white">
            <p className="font-display text-xl font-bold text-[#171614] mb-2">
              لا توجد أصناف مطابقة لبحثك
            </p>
            <p className="text-sm text-[#57534D] mb-5">
              جرب كلمة بحث مختلفة أو اعرض جميع أقسام المنيو.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-5 py-2.5 rounded-lg bg-[#171614] text-white text-sm font-medium hover:bg-[#C8232C] transition-colors cursor-pointer"
            >
              عرض المنيو بالكامل
            </button>
          </div>
        ) : (
          <>
            {/* Featured Photo Grid (3-column desktop) */}
            {photoItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-14">
                {photoItems.map((item) => {
                  const minPrice = Math.min(...item.sizes.map((s) => s.price));
                  const isBroken = brokenImages[item.id];
                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col rounded-2xl border border-[#E7E3DC] bg-white overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F1ED] text-right cursor-pointer"
                      >
                        {!isBroken && item.image ? (
                          <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                              }
                              className={`w-full h-full object-cover ${
                                item.imageCropClass ?? 'object-center'
                              }`}
                            />
                          </div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F3F1ED] to-[#E7E3DC] p-6 text-center">
                            <span className="font-display text-lg font-bold text-[#57534D]">
                              {item.name}
                            </span>
                          </div>
                        )}
                      </button>

                      <div className="flex flex-col flex-1 p-5">
                        <p className="text-xs text-[#767169] mb-1.5 flex items-center gap-1.5">
                          <span>{item.categoryLabel}</span>
                          {item.noteTag && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#C8232C] font-medium">{item.noteTag}</span>
                            </>
                          )}
                        </p>

                        <h3 className="font-display text-[19px] font-bold text-[#171614] mb-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectItem(item)}
                            className="text-right hover:text-[#C8232C] transition-colors cursor-pointer"
                          >
                            {item.name}
                          </button>
                        </h3>

                        <p className="text-sm leading-relaxed text-[#57534D] line-clamp-2 mb-5">
                          {item.description}
                        </p>

                        <div className="mt-auto pt-4 border-t border-[#F0ECE6] flex items-center justify-between gap-3">
                          <div className="flex flex-col">
                            <span className="text-[11px] text-[#767169]">
                              {item.sizes.length > 1 ? 'يبدأ من' : 'السعر'}
                            </span>
                            <span className="text-[17px] font-bold text-[#171614] tabular-nums">
                              {formatEGP(minPrice)}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onSelectItem(item)}
                              className="px-3.5 py-2 min-h-[40px] rounded-lg border border-[#E7E3DC] hover:border-[#171614] text-[#171614] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                            >
                              التفاصيل
                            </button>
                            <button
                              type="button"
                              onClick={() => onQuickAdd(item)}
                              aria-label={`أضف ${item.name} إلى السلة`}
                              className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#C8232C] hover:bg-[#A91C24] text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5 shrink-0" />
                              <span>إضافة</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Classic Trattoria Menu List (secondary items) */}
            {listItems.length > 0 && (
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-3 mb-6 border-b border-[#E7E3DC]">
                  <h3 className="font-display text-2xl font-bold text-[#171614]">
                    {photoItems.length > 0 ? 'باقي أصناف القائمة' : 'الأصناف المتاحة'}
                  </h3>
                  <span className="text-xs text-[#767169] tabular-nums">
                    {listItems.length} صنف
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
                  {listItems.map((item) => {
                    const priceSummary =
                      item.sizes.length > 1
                        ? `${item.sizes[0].price} – ${item.sizes[item.sizes.length - 1].price} ج.م`
                        : formatEGP(item.sizes[0].price);

                    return (
                      <div
                        key={item.id}
                        className="py-5 border-b border-[#E7E3DC] flex items-start justify-between gap-4 group"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                            <button
                              type="button"
                              onClick={() => onSelectItem(item)}
                              className="font-display text-[17px] font-bold text-[#171614] hover:text-[#C8232C] transition-colors text-right cursor-pointer"
                            >
                              {item.name}
                            </button>
                            <span className="text-xs text-[#767169]">· {item.categoryLabel}</span>
                          </div>
                          <p className="text-sm text-[#57534D] leading-relaxed line-clamp-2 mb-2">
                            {item.description}
                          </p>
                          <p className="text-xs text-[#767169]">
                            {item.sizes.map((s) => `${s.label} (${s.price} ج.م)`).join(' · ')}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-2.5 shrink-0">
                          <span className="text-[15px] font-bold text-[#171614] tabular-nums whitespace-nowrap">
                            {priceSummary}
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectItem(item)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#D8D3CA] bg-white hover:border-[#C8232C] hover:text-[#C8232C] text-[#171614] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>اختر</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
