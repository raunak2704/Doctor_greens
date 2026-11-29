import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Info, Mail, ShoppingBag } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Select, type SelectOption } from '../components/ui/Select';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useCart } from '../context';
import { useDocumentTitle } from '../hooks';
import { formatINR } from '../utils/formatters';
import { ROUTES } from '../routes/paths';

interface CheckoutFormValues {
  name: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pin: string;
}

type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>;

const INITIAL_VALUES: CheckoutFormValues = {
  name: '',
  mobile: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pin: '',
};

const INDIAN_STATES_AND_UTS: readonly SelectOption[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
].map((stateName) => ({ label: stateName, value: stateName }));

function validateCheckout(values: CheckoutFormValues): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const cleanedMobile = values.mobile.trim().replace(/\s+/g, '');
  if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.address.trim() || values.address.trim().length < 8) {
    errors.address = 'Please enter your complete street/house address.';
  }

  if (!values.city.trim() || values.city.trim().length < 2) {
    errors.city = 'Please enter your city or town.';
  }

  if (!values.state.trim()) {
    errors.state = 'Please select your state or union territory.';
  }

  if (!/^[1-9]\d{5}$/.test(values.pin.trim())) {
    errors.pin = 'Enter a valid 6-digit Indian PIN code.';
  }

  return errors;
}

export const CheckoutPage: React.FC = () => {
  useDocumentTitle('Checkout');
  const { items, itemCount, subtotal } = useCart();
  const [values, setValues] = useState<CheckoutFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [checkedOutAttempted, setCheckedOutAttempted] = useState(false);

  const handleFieldChange = (field: keyof CheckoutFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (checkedOutAttempted) {
      setCheckedOutAttempted(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateCheckout(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setCheckedOutAttempted(true);
    } else {
      setCheckedOutAttempted(false);
    }
  };

  return (
    <div className="flex flex-col w-full py-10 sm:py-16 bg-cream flex-1">
      <Container width="wide">
        <Breadcrumbs
          items={[
            { label: 'Cart', to: ROUTES.CART },
            { label: 'Checkout' },
          ]}
        />
        <div className="mb-6 sm:mb-8">
          <Link
            to={ROUTES.CART}
            className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-primary-green transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Cart</span>
          </Link>
        </div>

        <div className="mb-8">
          <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
            Order Details
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-3">
            Checkout
          </h1>
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-cream-surface border border-forest/15 text-xs sm:text-sm text-forest max-w-2xl">
            <AlertCircle className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Online ordering is not live yet. Please contact us to order. Address details entered below are not stored.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Customer & Delivery Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <h2 className="font-serif text-2xl font-bold text-forest mb-1">
              Delivery Information
            </h2>

            <Input
              label="Full Name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              error={errors.name}
              placeholder="Enter your full name"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Mobile Number"
                name="mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel"
                required
                value={values.mobile}
                onChange={(e) => handleFieldChange('mobile', e.target.value)}
                error={errors.mobile}
                helperText="10-digit Indian mobile number"
                placeholder="9876543210"
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                error={errors.email}
                placeholder="you@example.com"
              />
            </div>

            <Textarea
              label="Address"
              name="address"
              autoComplete="street-address"
              rows={3}
              required
              value={values.address}
              onChange={(e) => handleFieldChange('address', e.target.value)}
              error={errors.address}
              placeholder="House/Flat No., Street, Locality"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <Input
                label="City"
                name="city"
                type="text"
                autoComplete="address-level2"
                required
                value={values.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                error={errors.city}
                placeholder="City / Town"
              />

              <Select
                label="State"
                name="state"
                required
                value={values.state}
                onChange={(e) => handleFieldChange('state', e.target.value)}
                error={errors.state}
                placeholder="Select state"
                options={INDIAN_STATES_AND_UTS}
              />

              <Input
                label="PIN Code"
                name="pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                autoComplete="postal-code"
                required
                value={values.pin}
                onChange={(e) => handleFieldChange('pin', e.target.value)}
                error={errors.pin}
                placeholder="821307"
              />
            </div>

            <div className="pt-3 border-t border-forest/10 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  Online ordering is not live yet
                </Button>
                <Button
                  to={ROUTES.CONTACT}
                  variant="outline"
                  size="lg"
                  icon={<Mail className="w-4 h-4" />}
                  className="w-full sm:w-auto"
                >
                  Contact Us to Order
                </Button>
              </div>

              {checkedOutAttempted && (
                <div
                  role="status"
                  className="rounded-xl bg-cream-surface border border-forest/15 p-4 text-xs sm:text-sm text-forest flex flex-col gap-2"
                >
                  <p className="font-semibold m-0">
                    Online ordering is not live yet. Please contact us to order.
                  </p>
                  <p className="text-charcoal-muted m-0">
                    Your details have been checked for format only and have not been saved or submitted.
                  </p>
                </div>
              )}
            </div>
          </form>

          {/* Order Summary */}
          <aside className="lg:col-span-5 bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 shadow-card">
            <h2 className="font-serif text-2xl font-bold text-forest mb-4">
              Order Summary
            </h2>

            {items.length === 0 ? (
              <div className="py-6 text-center bg-cream-surface rounded-xl border border-forest/10 px-4">
                <ShoppingBag className="w-7 h-7 mx-auto text-primary-green mb-2" aria-hidden="true" />
                <p className="text-sm text-charcoal-muted mb-4">
                  Your cart is currently empty.
                </p>
                <Button to={ROUTES.SHOP} variant="outline" size="sm">
                  Browse Shop
                </Button>
              </div>
            ) : (
              <>
                <ul className="divide-y divide-forest/10 mb-5" role="list">
                  {items.map((item) => (
                    <li key={item.productId} className="py-3.5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif text-lg font-bold text-forest">
                            {item.name}
                          </span>
                          <Badge variant="neutral" size="sm">
                            {item.packSize}
                          </Badge>
                        </div>
                        <p className="text-xs text-charcoal-muted m-0 mt-0.5">
                          Qty: {item.quantity} &times; {formatINR(item.unitPrice)}
                        </p>
                      </div>
                      <span className="font-serif text-lg font-bold text-forest shrink-0">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-forest/10 pt-4 space-y-2 mb-5">
                  <div className="flex items-center justify-between text-sm text-charcoal-muted">
                    <span>Items ({itemCount})</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-sans text-base font-semibold text-forest">
                      Reference Subtotal
                    </span>
                    <span className="font-serif text-3xl font-bold text-forest">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-lg bg-cream-surface border border-forest/10 text-xs text-charcoal-muted">
                  <Info className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Preview - product details to be confirmed. Payment and online checkout are not enabled.
                  </span>
                </div>
              </>
            )}
          </aside>
        </div>
      </Container>
    </div>
  );
};
