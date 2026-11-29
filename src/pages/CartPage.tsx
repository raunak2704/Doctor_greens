import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useCart } from '../context';
import { useDocumentTitle } from '../hooks';
import { formatINR } from '../utils/formatters';
import { MORINGA_TABLETS_PRODUCT } from '../data/products';
import { ROUTES } from '../routes/paths';

export const CartPage: React.FC = () => {
  useDocumentTitle('Your Cart', 'Review items in your Doctor Greens shopping cart.');
  const { items, itemCount, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <div className="flex flex-col w-full py-12 sm:py-16 bg-cream flex-1">
      <Container width="wide">
        <Breadcrumbs items={[{ label: 'Cart' }]} />
        <div className="mb-8">
          <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
            Order Bag
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest tracking-tight">
            Your Cart
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white border border-forest/10 rounded-2xl p-8 sm:p-12 text-center shadow-sm">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-cream-surface text-forest flex items-center justify-center border border-forest/10">
              <ShoppingBag className="w-7 h-7 text-primary-green" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest mb-2">
              Your cart is empty
            </h2>
            <p className="font-sans text-sm sm:text-base text-charcoal-muted leading-relaxed mb-7">
              You have not added any items yet. Browse our shop to view Moringa Tablets.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button to={ROUTES.SHOP} variant="primary" size="md">
                Explore Shop
              </Button>
              <Button to={ROUTES.PRODUCT_MORINGA} variant="outline" size="md">
                View Moringa Tablets
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              {items.map((item) => (
                <article
                  key={item.productId}
                  className="bg-white border border-forest/10 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center gap-5"
                >
                  {/* Product Bottle Thumbnail */}
                  <div className="w-20 h-20 rounded-xl bg-cream-surface border border-forest/10 overflow-hidden shrink-0 flex items-center justify-center">
                    <img
                      src={MORINGA_TABLETS_PRODUCT.image}
                      alt={MORINGA_TABLETS_PRODUCT.imageAlt}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Link
                        to={item.routePath}
                        className="font-serif text-xl sm:text-2xl font-bold text-forest hover:text-primary-green transition-colors"
                      >
                        {item.name}
                      </Link>
                      <Badge variant="neutral" size="sm">
                        {item.packSize}
                      </Badge>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal-muted font-sans mb-0">
                      {formatINR(item.unitPrice)} each (Preview - product details to be confirmed)
                    </p>
                  </div>

                  {/* Quantity & Line Total */}
                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-forest/10">
                    <div className="inline-flex items-center rounded-full border border-forest/20 bg-cream-surface p-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-forest hover:bg-forest/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="w-9 text-center text-sm font-semibold text-forest tabular-nums"
                        aria-label={`Quantity of ${item.name}: ${item.quantity}`}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        disabled={item.quantity >= 99}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-forest hover:bg-forest/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right min-w-[72px]">
                      <span className="font-serif text-xl font-bold text-forest">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B2C2C] hover:underline px-2 py-1.5 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Summary Panel */}
            <aside className="lg:col-span-4 bg-white border border-forest/10 rounded-2xl p-6 shadow-card">
              <h2 className="font-serif text-2xl font-bold text-forest mb-4">
                Cart Summary
              </h2>

              <div className="space-y-3 text-sm font-sans border-b border-forest/10 pb-4 mb-4">
                <div className="flex items-center justify-between text-charcoal-muted">
                  <span>Items ({itemCount})</span>
                  <span className="font-semibold text-forest">{formatINR(subtotal)}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between mb-4">
                <span className="font-sans text-base font-semibold text-forest">Subtotal</span>
                <span className="font-serif text-3xl font-bold text-forest">
                  {formatINR(subtotal)}
                </span>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-lg bg-cream-surface border border-forest/10 mb-6 text-xs text-charcoal-muted">
                <Info className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Preview - product details to be confirmed. Shipping and taxes are not calculated here.
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  to={ROUTES.CHECKOUT}
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="end"
                  className="w-full"
                >
                  Proceed to Checkout
                </Button>

                <Button to={ROUTES.SHOP} variant="outline" size="md" className="w-full">
                  Continue Shopping
                </Button>
              </div>
            </aside>
          </div>
        )}
      </Container>
    </div>
  );
};
