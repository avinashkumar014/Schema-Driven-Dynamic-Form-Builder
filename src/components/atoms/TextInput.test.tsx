import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextInput } from './TextInput';

describe('TextInput', () => {
    it('renders with label', () => {
        render(<TextInput id="test" label="Test Label" />);
        expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    });

    it('displays error message when error prop is provided', () => {
        render(<TextInput id="test" label="Test" error="This field is required" />);
        expect(screen.getByRole('alert')).toHaveTextContent('This field is required');
    });

    it('shows required indicator when required', () => {
        render(<TextInput id="test" label="Test" required />);
        expect(screen.getByLabelText('required')).toBeInTheDocument();
    });

    it('displays description text', () => {
        render(<TextInput id="test" label="Test" description="Helper text" />);
        expect(screen.getByText('Helper text')).toBeInTheDocument();
    });

    it('handles user input', async () => {
        const user = userEvent.setup();
        render(<TextInput id="test" label="Test" />);

        const input = screen.getByLabelText('Test');
        await user.type(input, 'Hello');

        expect(input).toHaveValue('Hello');
    });

    it('sets aria-invalid when error is present', () => {
        render(<TextInput id="test" label="Test" error="Error" />);
        expect(screen.getByLabelText('Test')).toHaveAttribute('aria-invalid', 'true');
    });

    it('is disabled when disabled prop is true', () => {
        render(<TextInput id="test" label="Test" disabled />);
        expect(screen.getByLabelText('Test')).toBeDisabled();
    });
});
