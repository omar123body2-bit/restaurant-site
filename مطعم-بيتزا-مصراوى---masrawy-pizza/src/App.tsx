import { Check, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AboutAndContact } from './components/AboutAndContact';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ProductModal } from './components/ProductModal';
import type { CartItem, MenuItem } from './types/order';
import { formatEGP } from './utils/format';

const CART_STORAGE_KEY = 'masrawy_pizza_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.cartKey === newItem.cartKey);
      if (existingIndex === -1) {
        return [...prev, newItem];
      }
      const next = [...prev];
      next[existingIndex] = {
        ...next[existingIndex],
        quantity: next[existingIndex].quantity + newItem.quantity,
      };
      return next;
    });
    setToastMessage(`تمت إضافة "${newItem.name}" إلى السلة`);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultSize =
      item.customizablePizza && item.sizes.length >= 2 ? item.sizes[1] : item.sizes[0];
    const crustLabel = item.customizablePizza ? 'عجينة كلاسيك مقرمشة' : undefined;
    const cartKey = `${item.id}::${defaultSize.id}::${item.customizablePizza ? 'classic' : 'none'}::::`;
    handleAddToCart({
      cartKey,
      itemId: item.id,
      name: item.name,
      image: item.image,
      sizeLabel: defaultSize.label,
      crustLabel,
      extras: [],
      notes: '',
      unitPrice: defaultSize.price,
      quantity: 1,
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => setCart([]);

  const handleBrowseMenu = () => {
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#171614]">
      <Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero onBrowseMenu={handleBrowseMenu} />
        <MenuSection onSelectItem={setSelectedItem} onQuickAdd={handleQuickAdd} />
        <AboutAndContact />
      </main>

      <Footer />

      {/* Product customization modal */}
      <ProductModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-over cart & checkout drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Compact mobile cart bar (visible only when cart has items) */}
      {totalCount > 0 && !isCartOpen && !selectedItem && (
        <div className="md:hidden fixed bottom-3 inset-x-4 z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full h-12 px-4 rounded-xl bg-[#171614] text-white shadow-lg flex items-center justify-between text-sm font-bold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#F87171]" />
              <span>عرض السلة ({totalCount})</span>
            </span>
            <span className="tabular-nums">{formatEGP(subtotal)}</span>
          </button>
        </div>
      )}

      {/* Subtle add-to-cart toast feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#171614] text-white text-sm font-medium shadow-lg flex items-center gap-2 whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#4ADE80] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
