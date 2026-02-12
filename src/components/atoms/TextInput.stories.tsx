import type { Meta, StoryObj } from '@storybook/react';
import { TextInput } from './TextInput';

const meta: Meta<typeof TextInput> = {
    title: 'Atoms/TextInput',
    component: TextInput,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'select',
            options: ['text', 'email', 'number'],
        },
    },
};

export default meta;
type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
    args: {
        id: 'default-input',
        label: 'Full Name',
        placeholder: 'Enter your full name',
    },
};

export const WithDescription: Story = {
    args: {
        id: 'with-description',
        label: 'Email Address',
        description: 'We will never share your email with anyone else.',
        placeholder: 'you@example.com',
        type: 'email',
    },
};

export const Required: Story = {
    args: {
        id: 'required-input',
        label: 'Username',
        required: true,
        placeholder: 'Choose a username',
    },
};

export const WithError: Story = {
    args: {
        id: 'error-input',
        label: 'Password',
        error: 'Password must be at least 8 characters',
        placeholder: 'Enter password',
        type: 'text',
    },
};

export const Disabled: Story = {
    args: {
        id: 'disabled-input',
        label: 'Account ID',
        value: 'ACC-12345',
        disabled: true,
    },
};

export const NumberType: Story = {
    args: {
        id: 'number-input',
        label: 'Age',
        type: 'number',
        placeholder: 'Enter your age',
    },
};
