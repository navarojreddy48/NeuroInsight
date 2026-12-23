import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {render, screen, fireEvent, waitFor, cleanup} from '@testing-library/react';
import {Routes, Route, MemoryRouter} from 'react-router-dom';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import {AuthProvider} from '../context/AuthContext';
import * as api from '../services/api';

vi.mock('../services/api', () => ({
  API_BASE_URL: 'http://127.0.0.1:8000',
  SERVICE_TOKEN: 'mock-service-token',
  getAuthToken: vi.fn(() => 'mock-token'),
  apiLogin: vi.fn(),
  apiRegister: vi.fn(),
  apiGetMe: vi.fn(),
  apiLogout: vi.fn(),
  fetchHealth: vi.fn().mockResolvedValue({connected: true, health: {ready: true}}),
}));

describe('NeuroInsight Authentication & Navigation Flow Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  describe('1. Public Homepage Navigation & Hero CTAs', () => {
    it('renders Navbar with Home, About, Research / Methodology, Login, and Get Started', () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/']}>
            <Navbar />
          </MemoryRouter>
        </AuthProvider>
      );

      // Verify branding
      expect(screen.getByText(/Neuro/i)).toBeDefined();
      expect(screen.getByText(/Insight/i)).toBeDefined();

      // Verify public navigation items
      expect(screen.getByRole('link', {name: /^Home$/i})).toBeDefined();
      expect(screen.getByRole('link', {name: /^About$/i})).toBeDefined();
      expect(screen.getByRole('link', {name: /^Research \/ Methodology$/i})).toBeDefined();

      // Verify secondary Login button and primary Get Started CTA
      const loginLinks = screen.getAllByRole('link', {name: /^Login$/i});
      expect(loginLinks.length).toBeGreaterThanOrEqual(1);
      expect(loginLinks[0].getAttribute('href')).toBe('/login');

      const getStartedLinks = screen.getAllByRole('link', {name: /^Get Started/i});
      expect(getStartedLinks.length).toBeGreaterThanOrEqual(1);
      expect(getStartedLinks[0].getAttribute('href')).toBe('/register');
    });

    it('renders HeroSection with Get Started, Login, and Explore Platform buttons', () => {
      render(
        <MemoryRouter initialEntries={['/']}>
          <HeroSection />
        </MemoryRouter>
      );

      const getStarted = screen.getByRole('link', {name: /^Get Started/i});
      expect(getStarted.getAttribute('href')).toBe('/register');

      const login = screen.getByRole('link', {name: /^Login$/i});
      expect(login.getAttribute('href')).toBe('/login');

      const explore = screen.getByRole('link', {name: /^Explore Platform$/i});
      expect(explore.getAttribute('href')).toBe('#features');
    });
  });

  describe('2. Login Page Functionality & Validation', () => {
    it('renders login form with all required fields, toggles, and register link', () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/login']}>
            <Login />
          </MemoryRouter>
        </AuthProvider>
      );

      expect(screen.getByText('Welcome back')).toBeDefined();
      expect(screen.getByLabelText(/Email Address/i)).toBeDefined();
      expect(screen.getByLabelText(/^Password$/i)).toBeDefined();
      expect(screen.getByRole('button', {name: /^Sign In$/i})).toBeDefined();
      expect(screen.getByRole('link', {name: /Create one/i})).toBeDefined();

      // Show/Hide password toggle
      const pwdInput = screen.getByLabelText(/^Password$/i) as HTMLInputElement;
      expect(pwdInput.type).toBe('password');
      const toggleBtn = screen.getByLabelText(/Show password/i);
      fireEvent.click(toggleBtn);
      expect(pwdInput.type).toBe('text');
      fireEvent.click(screen.getByLabelText(/Hide password/i));
      expect(pwdInput.type).toBe('password');
    });

    it('displays validation message when submitting empty fields', async () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/login']}>
            <Login />
          </MemoryRouter>
        </AuthProvider>
      );

      const form = screen.getByRole('button', {name: /^Sign In$/i}).closest('form')!;
      fireEvent.submit(form);
      expect(screen.getByText(/Please enter your email address/i)).toBeDefined();

      fireEvent.change(screen.getByLabelText(/Email Address/i), {target: {value: 'doctor@hospital.edu'}});
      fireEvent.submit(form);
      expect(screen.getByText(/Please enter your password/i)).toBeDefined();
    });

    it('handles authentication error when apiLogin fails', async () => {
      vi.mocked(api.apiLogin).mockRejectedValueOnce(new Error('Invalid email or password.'));

      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/login']}>
            <Login />
          </MemoryRouter>
        </AuthProvider>
      );

      const form = screen.getByRole('button', {name: /^Sign In$/i}).closest('form')!;
      fireEvent.change(screen.getByLabelText(/Email Address/i), {target: {value: 'wrong@hospital.edu'}});
      fireEvent.change(screen.getByLabelText(/^Password$/i), {target: {value: 'WrongPassword123!'}});
      fireEvent.submit(form);

      await waitFor(() => {
        expect(screen.getByText(/Invalid email or password/i)).toBeDefined();
      });
    });
  });

  describe('3. Registration Page Functionality & Validation', () => {
    it('renders registration form with name, email, passwords, acknowledgement, and login link', () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/register']}>
            <Register />
          </MemoryRouter>
        </AuthProvider>
      );

      expect(screen.getByText('Create Research Account')).toBeDefined();
      expect(screen.getByLabelText(/Full Name/i)).toBeDefined();
      expect(screen.getByLabelText(/Institutional Email Address/i)).toBeDefined();
      expect(screen.getByLabelText(/^Password$/i)).toBeDefined();
      expect(screen.getByLabelText(/^Confirm Password$/i)).toBeDefined();
      expect(screen.getByRole('button', {name: /^Create Account$/i})).toBeDefined();
      expect(screen.getAllByRole('link', {name: /Sign in/i}).length).toBeGreaterThanOrEqual(1);
    });

    it('validates password length and password match', async () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/register']}>
            <Register />
          </MemoryRouter>
        </AuthProvider>
      );

      const form = screen.getByRole('button', {name: /^Create Account$/i}).closest('form')!;
      fireEvent.change(screen.getByLabelText(/Full Name/i), {target: {value: 'Dr. Connor'}});
      fireEvent.change(screen.getByLabelText(/Institutional Email Address/i), {target: {value: 'sarah@research.org'}});
      fireEvent.change(screen.getByLabelText(/^Password$/i), {target: {value: 'short'}});
      fireEvent.change(screen.getByLabelText(/^Confirm Password$/i), {target: {value: 'short'}});
      fireEvent.submit(form);

      expect(screen.getByText(/Use at least 10 characters for your password/i)).toBeDefined();

      fireEvent.change(screen.getByLabelText(/^Password$/i), {target: {value: 'LongPassword123!'}});
      fireEvent.change(screen.getByLabelText(/^Confirm Password$/i), {target: {value: 'MismatchedPassword123!'}});
      fireEvent.submit(form);

      expect(screen.getByText(/Passwords do not match/i)).toBeDefined();
    });

    it('requires research use acknowledgement before registration', async () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/register']}>
            <Register />
          </MemoryRouter>
        </AuthProvider>
      );

      const form = screen.getByRole('button', {name: /^Create Account$/i}).closest('form')!;
      fireEvent.change(screen.getByLabelText(/Full Name/i), {target: {value: 'Dr. Connor'}});
      fireEvent.change(screen.getByLabelText(/Institutional Email Address/i), {target: {value: 'sarah@research.org'}});
      fireEvent.change(screen.getByLabelText(/^Password$/i), {target: {value: 'ValidPassword2026!'}});
      fireEvent.change(screen.getByLabelText(/^Confirm Password$/i), {target: {value: 'ValidPassword2026!'}});
      fireEvent.submit(form);

      expect(screen.getByText(/Please acknowledge that NeuroInsight is an investigational research platform/i)).toBeDefined();
    });
  });

  describe('4. ProtectedRoute & Session Authorization', () => {
    it('redirects unauthenticated users to /login when accessing protected routes', async () => {
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/dashboard']}>
            <Routes>
              <Route path="/login" element={<div data-testid="login-page">Login Destination</div>} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <div data-testid="dashboard-page">Private Dashboard Content</div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </MemoryRouter>
        </AuthProvider>
      );

      // Should be redirected to /login
      await waitFor(() => {
        expect(screen.getByTestId('login-page')).toBeDefined();
      });
      expect(screen.queryByTestId('dashboard-page')).toBeNull();
    });

    it('forgets the session with the browser tab when "Keep me signed in" is off', async () => {
      const user = {id: 1, email: 'user@test.org', full_name: 'Test', role: 'researcher'};
      vi.mocked(api.apiLogin).mockResolvedValue({token: 'nis_short', user});
      localStorage.clear();
      sessionStorage.clear();
      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/login']}>
            <Login />
          </MemoryRouter>
        </AuthProvider>
      );
      fireEvent.click(screen.getByRole('checkbox'));
      fireEvent.change(screen.getByLabelText(/email/i), {target: {value: 'user@test.org'}});
      fireEvent.change(document.querySelector('input[type=password]')!, {target: {value: 'quiet-river-lamp-42'}});
      fireEvent.click(screen.getByRole('button', {name: /^Sign In/i}));
      await waitFor(() => expect(sessionStorage.getItem('neuroinsight_token')).toBe('nis_short'));
      expect(localStorage.getItem('neuroinsight_token')).toBeNull();
      sessionStorage.clear();
    });

    it('allows access to protected route when authenticated', async () => {
      const mockUser = {
        id: 1,
        email: 'user@test.org',
        full_name: 'Dr. Test',
        role: 'researcher',
        created_at: '2026-01-01T00:00:00Z',
        is_active: true,
      };

      localStorage.setItem('neuroinsight_token', 'nis_valid_session_token_123');
      localStorage.setItem('neuroinsight_user', JSON.stringify(mockUser));

      vi.mocked(api.apiGetMe).mockResolvedValue(mockUser);

      render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/dashboard']}>
            <Routes>
              <Route path="/login" element={<div>Login Page</div>} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <div data-testid="dashboard-page">Private Dashboard Content</div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </MemoryRouter>
        </AuthProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('dashboard-page')).toBeDefined();
      });
    });
  });
});
