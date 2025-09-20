import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginForm from '../LoginForm';
import api from '../../api/auth';

jest.mock('../../api/auth');

describe('LoginForm', () => {
  test('renders login form inputs and button', () => {
    render(<LoginForm />);
    expect(screen.getByTestId('username-input')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.getByTestId('login-button')).toBeInTheDocument();
  });

  test('shows error message on invalid login', async () => {
    api.post.mockRejectedValueOnce({}); // simulate login failure
    render(<LoginForm />);
    fireEvent.change(screen.getByTestId('username-input'), { target: { value: 'user' } });
    fireEvent.change(screen.getByTestId('password-input'), { target: { value: 'wrong' } });
    fireEvent.click(screen.getByTestId('login-button'));

    const errorMsg = await screen.findByText(/invalid credentials/i);
    expect(errorMsg).toBeInTheDocument();
  });

  test('calls onLoginSuccess on successful login', async () => {
    const mockSuccess = jest.fn();
    api.post.mockResolvedValueOnce({ data: { access: 'access123', refresh: 'refresh123' } });

    render(<LoginForm onLoginSuccess={mockSuccess} />);
    fireEvent.change(screen.getByTestId('username-input'), { target: { value: 'user' } });
    fireEvent.change(screen.getByTestId('password-input'), { target: { value: 'pass' } });
    fireEvent.click(screen.getByTestId('login-button'));

    await waitFor(() => {
      expect(mockSuccess).toHaveBeenCalledTimes(1);
      expect(localStorage.getItem('access_token')).toBe('access123');
      expect(localStorage.getItem('refresh_token')).toBe('refresh123');
    });
  });
});
