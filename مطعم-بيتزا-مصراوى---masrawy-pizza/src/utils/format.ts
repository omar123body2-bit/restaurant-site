import { RESTAURANT_INFO } from '../data/restaurant';
import type { CartItem, CustomerDetails, FulfillmentType } from '../types/order';

export function formatEGP(amount: number): string {
  return `${amount.toLocaleString('en-US')} ج.م`;
}

export function generateOrderNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MP-${num}`;
}

export function buildWhatsAppOrderMessage(params: {
  orderNumber: string;
  items: CartItem[];
  fulfillment: FulfillmentType;
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerDetails;
}): string {
  const { orderNumber, items, fulfillment, subtotal, deliveryFee, total, customer } = params;

  const lines: string[] = [
    `طلب جديد من موقع ${RESTAURANT_INFO.nameAr}`,
    `رقم الطلب: ${orderNumber}`,
    `نوع الطلب: ${fulfillment === 'delivery' ? 'توصيل للمنزل' : 'استلام من الفرع'}`,
    '--------------------',
    'تفاصيل الطلب:',
  ];

  items.forEach((item, index) => {
    const extrasText = item.extras.length > 0 ? ` + ${item.extras.map((e) => e.label).join('، ')}` : '';
    const crustText = item.crustLabel ? ` | ${item.crustLabel}` : '';
    lines.push(`${index + 1}. ${item.name} (${item.sizeLabel}${crustText}${extrasText}) × ${item.quantity} = ${item.unitPrice * item.quantity} ج.م`);
    if (item.notes.trim()) {
      lines.push(`   ملاحظة: ${item.notes.trim()}`);
    }
  });

  lines.push('--------------------');
  lines.push(`المجموع الفرعي: ${subtotal} ج.م`);
  lines.push(`التوصيل: ${fulfillment === 'delivery' ? (deliveryFee === 0 ? 'مجاني' : `${deliveryFee} ج.م`) : 'مجاني (استلام من الفرع)'}`);
  lines.push(`الإجمالي المطلوب: ${total} ج.م (نقداً عند الاستلام)`);
  lines.push('--------------------');
  lines.push(`الاسم: ${customer.name.trim()}`);
  lines.push(`الهاتف: ${customer.phone.trim()}`);
  if (fulfillment === 'delivery') {
    lines.push(`العنوان: ${customer.address.trim()}`);
  }
  if (customer.orderNote.trim()) {
    lines.push(`ملاحظات عامة: ${customer.orderNote.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappPhone}?text=${encodeURIComponent(message)}`;
}
