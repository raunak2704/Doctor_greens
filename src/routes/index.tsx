import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { HomePage } from '../pages/HomePage';
import { ShopPage } from '../pages/ShopPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { AboutPage } from '../pages/AboutPage';
import { BenefitsPage } from '../pages/BenefitsPage';
import { ArticleDetailPage } from '../pages/ArticleDetailPage';
import { CertificationsPage } from '../pages/CertificationsPage';
import { FaqsPage } from '../pages/FaqsPage';
import { ContactPage } from '../pages/ContactPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountPage } from '../pages/AccountPage';
import { ShippingReturnsPage } from '../pages/ShippingReturnsPage';
import { ReturnsRefundPage } from '../pages/ReturnsRefundPage';
import { PrivacyPolicyPage } from '../pages/PrivacyPolicyPage';
import { TermsPage } from '../pages/TermsPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ROUTES } from './paths';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ROUTES.SHOP,
        element: <ShopPage />,
      },
      {
        path: ROUTES.PRODUCT_MORINGA,
        element: <ProductDetailPage />,
      },
      {
        path: ROUTES.ABOUT,
        element: <AboutPage />,
      },
      {
        path: ROUTES.BENEFITS,
        element: <BenefitsPage />,
      },
      {
        path: ROUTES.BENEFITS_ARTICLE,
        element: <ArticleDetailPage />,
      },
      {
        path: ROUTES.CERTIFICATIONS,
        element: <CertificationsPage />,
      },
      {
        path: '/certifications',
        element: <CertificationsPage />,
      },
      {
        path: ROUTES.FAQS,
        element: <FaqsPage />,
      },
      {
        path: ROUTES.CONTACT,
        element: <ContactPage />,
      },
      {
        path: ROUTES.CART,
        element: <CartPage />,
      },
      {
        path: ROUTES.CHECKOUT,
        element: <CheckoutPage />,
      },
      {
        path: ROUTES.LOGIN,
        element: <LoginPage />,
      },
      {
        path: ROUTES.SIGNUP,
        element: <SignupPage />,
      },
      {
        path: ROUTES.ACCOUNT,
        element: <AccountPage />,
      },
      {
        path: ROUTES.SHIPPING_RETURNS,
        element: <ShippingReturnsPage />,
      },
      {
        path: ROUTES.RETURNS_REFUND,
        element: <ReturnsRefundPage />,
      },
      {
        path: ROUTES.PRIVACY_POLICY,
        element: <PrivacyPolicyPage />,
      },
      {
        path: ROUTES.TERMS_OF_SERVICE,
        element: <TermsPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
