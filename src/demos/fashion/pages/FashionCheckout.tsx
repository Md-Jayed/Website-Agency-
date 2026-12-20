import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import { useFashionCart } from '../FashionCartContext';
import { FashionLayout } from '../components/FashionLayout';
import {
  FASHION_BRAND,
  FASHION_COPY,
  FASHION_PRODUCTS,
  formatTaka,
} from '../fashionData';

type DeliveryArea = 'inside' | 'outside';
type PaymentMethod = 'cod' | 'bkash' | 'nagad';

interface Errors {
  name?: string;
  phone?: string;
  address?: string;
}

export function FashionCheckout() {
  const { lang } = useLanguage();
  const copy = FASHION_COPY[lang].checkout;
  const cartCopy = FASHION_COPY[lang].cart;
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useFashionCart();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [area, setArea] = useState<DeliveryArea>('inside');
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Errors>({});

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Cormorant_Garamond',Georgia,serif]";

  const deliveryFee =
    subtotal >= FASHION_BRAND.freeDeliveryThreshold
      ? 0
      : area === 'inside'
        ? FASHION_BRAND.deliveryInsideCity
        : FASHION_BRAND.deliveryOutsideCity;
  const finalTotal = subtotal + deliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = copy.errors.name;
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      next.phone = copy.errors.phone;
    }
    if (!address.trim() || address.trim().length < 5) {
      next.address = copy.errors.address;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const demoRef = `DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryPayload = {
      demoRef,
      paymentMethod: copy.payments[payment],
      total: finalTotal,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    };

    clearCart();
    navigate('/demo/fashion/success', { state: summaryPayload });
  };

  const inputClass =
    'w-full rounded-xl border border-[#141214]/15 bg-[#FAF7F8] px-4 py-3 text-sm text-[#141214] placeholder-[#8A7E82] focus:border-[#9F3A5E] focus:bg-white focus:outline-none transition-colors';

  return (
    <FashionLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
          {copy.kicker}
        </p>
        <h1
          className={`${serifClass} mt-1 text-4xl sm:text-5xl font-semibold text-[#141214]`}
        >
          {copy.title}
        </h1>

        <div className="mt-5 rounded-xl border border-[#9F3A5E]/30 bg-[#F6ECEF] px-4 py-3 text-xs sm:text-sm font-medium text-[#6B2640]">
          {copy.sampleBanner}
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#141214]/10 bg-white p-12 text-center">
            <p className="text-sm text-[#5C5356]">{copy.emptyCartRedirect}</p>
            <Link
              to="/demo/fashion/shop"
              className="mt-5 inline-flex rounded-full bg-[#141214] px-6 py-2.5 text-sm font-medium text-white"
            >
              {cartCopy.continueShopping}
            </Link>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12"
          >
            {/* Form Fields */}
            <div className="lg:col-span-7 space-y-6 rounded-2xl border border-[#141214]/10 bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1.5 block text-xs font-semibold text-[#141214]"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder={copy.namePlaceholder}
                    className={inputClass}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-700" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#141214]"
                  >
                    {copy.phoneLabel}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder={copy.phonePlaceholder}
                    className={inputClass}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 block text-xs font-semibold text-[#141214]"
                >
                  {copy.addressLabel}
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (errors.address)
                      setErrors({ ...errors, address: undefined });
                  }}
                  placeholder={copy.addressPlaceholder}
                  className={`${inputClass} resize-y`}
                />
                {errors.address && (
                  <p className="mt-1.5 text-xs text-rose-700" role="alert">
                    {errors.address}
                  </p>
                )}
              </div>

              {/* Delivery Area */}
              <div>
                <p className="mb-2.5 text-xs font-semibold text-[#141214]">
                  {copy.areaLabel}
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(['inside', 'outside'] as const).map((option) => {
                    const active = area === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setArea(option)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium cursor-pointer transition-colors ${
                          active
                            ? 'border-[#141214] bg-[#141214] text-white'
                            : 'border-[#141214]/15 bg-[#FAF7F8] text-[#141214] hover:border-[#9F3A5E]/50'
                        }`}
                      >
                        {option === 'inside' ? copy.insideCity : copy.outsideCity}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Choice */}
              <div>
                <p className="mb-2.5 text-xs font-semibold text-[#141214]">
                  {copy.paymentLabel}
                </p>
                <div className="space-y-2.5">
                  {(['cod', 'bkash', 'nagad'] as const).map((method) => {
                    const active = payment === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPayment(method)}
                        className={`flex w-full items-start justify-between rounded-xl border px-4 py-3.5 text-left cursor-pointer transition-colors ${
                          active
                            ? 'border-[#9F3A5E] bg-[#F6ECEF]'
                            : 'border-[#141214]/15 bg-[#FAF7F8] hover:border-[#9F3A5E]/40'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#141214]">
                            {copy.payments[method]}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5C5356]">
                            {copy.paymentHints[method]}
                          </p>
                        </div>
                        <span
                          className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${
                            active
                              ? 'border-[#9F3A5E] bg-[#9F3A5E]'
                              : 'border-[#141214]/30'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-[#141214]/10 bg-white p-6">
                <h2 className={`${serifClass} text-2xl font-semibold text-[#141214]`}>
                  {copy.summaryHeading}
                </h2>

                <ul className="mt-4 divide-y divide-[#141214]/8 text-sm">
                  {items.map((item) => {
                    const product = FASHION_PRODUCTS.find(
                      (p) => p.slug === item.slug
                    );
                    if (!product) return null;
                    return (
                      <li
                        key={item.key}
                        className="flex items-start justify-between gap-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-[#141214]">
                            {product.name[lang]}
                          </p>
                          <p className="text-xs text-[#6B6165]">
                            {item.size} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-medium tabular-nums text-[#141214] whitespace-nowrap">
                          {formatTaka(item.unitPrice * item.quantity, lang)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 space-y-2 border-t border-[#141214]/10 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5C5356]">{cartCopy.subtotal}</span>
                    <span className="tabular-nums text-[#141214]">
                      {formatTaka(subtotal, lang)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5356]">{cartCopy.delivery}</span>
                    <span className="tabular-nums text-[#141214]">
                      {deliveryFee === 0
                        ? cartCopy.freeLabel
                        : formatTaka(deliveryFee, lang)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#141214]/10 pt-3 text-base font-semibold text-[#141214]">
                    <span>{cartCopy.total}</span>
                    <span className="text-xl tabular-nums">
                      {formatTaka(finalTotal, lang)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-[#141214] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#9F3A5E] transition-colors cursor-pointer"
                >
                  {copy.placeOrder}
                </button>
              </div>
            </aside>
          </form>
        )}
      </div>
    </FashionLayout>
  );
}
