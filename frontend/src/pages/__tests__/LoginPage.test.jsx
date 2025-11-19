import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import LoginPage from '../LoginPage';
import * as api from '../../api';
import useAuthStore from '../../store/authStore';

vi.mock('../../api');
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => vi.fn() };
});

describe('LoginPage', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, user: null });
  });

  it('submits login form', async () => {
    api.login.mockResolvedValue({ token: '123', user: { name: 'Tester' } });
    render(<LoginPage />);
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));
    expect(api.login).toHaveBeenCalled();
  });
});

