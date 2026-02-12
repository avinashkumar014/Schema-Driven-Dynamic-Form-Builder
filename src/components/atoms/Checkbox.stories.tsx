import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
    title: 'Atoms/Checkbox',
    component: Checkbox,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
    args: {
        id: 'terms-checkbox',
        label: 'I agree to the terms and conditions',
    },
};

export const WithDescription: Story = {
    args: {
        id: 'newsletter-checkbox',
        label: 'Subscribe to newsletter',
        description: 'Get weekly updates about new features and products.',
    },
};

export const Required: Story = {
    args: {
        id: 'required-checkbox',
        label: 'I confirm that I am over 18 years old',
        required: true,
    },
};

export const WithError: Story = {
    args: {
        id: 'error-checkbox',
        label: 'Accept privacy policy',
        error: 'You must accept the privacy policy to continue',
    },
};

export const Checked: Story = {
    args: {
        id: 'checked-checkbox',
        label: 'Remember me',
        checked: true,
    },
};

export const Disabled: Story = {
    args: {
        id: 'disabled-checkbox',
        label: 'This option is not available',
        disabled: true,
    },
};
