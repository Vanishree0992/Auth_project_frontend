// src/components/__tests__/RegisterForm.test.jsx
import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import RegisterForm from '../RegisterForm';
import api from '../../api/auth';

jest.mock('../../api/auth');

describe('RegisterForm', () => {
  test('renders register form inputs and button', () => {
    render(<RegisterForm />);
    expect(screen.getByPlaceholderText(/username/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
  });

  test('shows success message on successful registration', async () => {
    api.post.mockResolvedValueOnce({}); // simulate successful registration
    render(<RegisterForm />);
    fireEvent.change(screen.getByPlaceholderText(/username/i), { target: { value: 'newuser' } });
    fireEvent.change(screen.getByPlaceholderText(/email/i), { target: { value: 'newuser@test.com' } });
    fireEvent.change(screen.getByPlaceholderText(/^password$/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText(/confirm password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /register/i }));

    const successMsg = await screen.findByText(/registration successful/i);
    expect(successMsg).toBeInTheDocument();
  });

  test('shows error message on failed registration', async () => {
    api.post.mockRejectedValueOnce({}); // simulate failure
    render(<RegisterForm />);
    fireEvent.change(screen.getByPlaceholderText(/username/i), { target: { value: 'existinguser' } });
    fireEvent.change(screen.getByPlaceholderText(/email/i), { target: { value: 'existing@test.com' } });
    fireEvent.change(screen.getByPlaceholderText(/^password$/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByPlaceholderText(/confirm password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /register/i }));

    const errorMsg = await screen.findByText(/registration failed/i);
    expect(errorMsg).toBeInTheDocument();
  });
});
