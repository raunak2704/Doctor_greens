import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, UserPlus } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context';
import { useDocumentTitle } from '../hooks';
import { ROUTES } from '../routes/paths';

interface LocationState {
  from?: string;
}

export const SignupPage: React.FC = () => {
  useDocumentTitle('Create Account');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState | null) ?? null;

  const [name, setName] = useState('Demo User');
  const [email, setEmail] = useState('demo@example.com');
  const [mobile, setMobile] = useState('9000000000');
  const [password, setPassword] = useState('demo1234');

  const returnTo =
    state?.from &&
    state.from.startsWith('/') &&
    state.from !== ROUTES.LOGIN &&
    state.from !== ROUTES.SIGNUP
      ? state.from
      : ROUTES.HOME;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login();
    navigate(returnTo, { replace: true });
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-cream flex-1 flex items-center">
      <Container width="narrow">
        <div className="max-w-md mx-auto bg-white border border-forest/10 rounded-2xl p-6 sm:p-8 shadow-card">
          <span className="font-label text-primary-green text-xs uppercase tracking-widest block mb-2">
            Client Preview Access
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest mb-2">
            Create Account
          </h1>
          <p className="font-sans text-sm text-charcoal-muted mb-5">
            Preview registration using prefilled demo details.
          </p>

          <div
            role="note"
            className="flex items-start gap-2.5 p-3 rounded-xl bg-cream-surface border border-forest/15 text-xs text-forest mb-6"
          >
            <AlertCircle className="w-4 h-4 text-primary-green shrink-0 mt-0.5" aria-hidden="true" />
            <span>Demo login - do not enter real details.</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Full Name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Mobile Number"
              name="mobile"
              type="tel"
              inputMode="numeric"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={<UserPlus className="w-4 h-4" />}
              className="w-full mt-2"
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-forest/10 text-center text-xs sm:text-sm text-charcoal-muted">
            <span>Already have an account? </span>
            <Link
              to={ROUTES.LOGIN}
              state={{ from: returnTo }}
              className="font-semibold text-forest hover:text-primary-green underline underline-offset-4"
            >
              Sign In
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};
