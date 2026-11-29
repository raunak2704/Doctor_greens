import React from 'react';
import { Navigate } from 'react-router-dom';
import { LogOut, Mail, User } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context';
import { useDocumentTitle } from '../hooks';
import { ROUTES } from '../routes/paths';

export const AccountPage: React.FC = () => {
  useDocumentTitle('My Account');
  const { isLoggedIn, user, logout } = useAuth();

  if (!isLoggedIn || !user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-cream flex-1">
      <Container width="narrow">
        <div className="bg-white border border-forest/10 rounded-2xl p-6 sm:p-10 shadow-card">
          <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
            Demo Account
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-6">
            My Account
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-cream-surface border border-forest/10 rounded-xl p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-2">
                <User className="w-4 h-4 text-primary-green shrink-0" aria-hidden="true" />
                <span>Name</span>
              </div>
              <p className="font-serif text-xl font-bold text-forest m-0">
                {user.name}
              </p>
            </div>

            <div className="bg-cream-surface border border-forest/10 rounded-xl p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-2">
                <Mail className="w-4 h-4 text-primary-green shrink-0" aria-hidden="true" />
                <span>Email</span>
              </div>
              <p className="font-sans text-sm font-medium text-forest m-0 break-all">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-forest/10">
            <Button
              type="button"
              onClick={logout}
              variant="outline"
              size="md"
              icon={<LogOut className="w-4 h-4" />}
            >
              Logout
            </Button>
            <Button to={ROUTES.SHOP} variant="primary" size="md">
              Browse Shop
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
