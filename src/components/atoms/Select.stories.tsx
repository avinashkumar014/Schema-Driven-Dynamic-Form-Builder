import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const meta: Meta<typeof Select> = {
    title: 'Atoms/Select',
    component: Select,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Select>;

const countryOptions = [
    { label: 'United States', value: 'us' },
    { label: 'Canada', value: 'ca' },
    { label: 'United Kingdom', value: 'uk' },
    { label: 'Australia', value: 'au' },
];

export const Default: Story = {
    args: {
        id: 'country-select',
        label: 'Country',
        options: countryOptions,
    },
};

export const WithPlaceholder: Story = {
    args: {
        id: 'country-select-placeholder',
        label: 'Select Country',
        placeholder: 'Choose a country',
        options: countryOptions,
    },
};

export const Required: Story = {
    args: {
        id: 'required-select',
        label: 'Preferred Language',
        required: true,
        options: [
            { label: 'English', value: 'en' },
            { label: 'Spanish', value: 'es' },
            { label: 'French', value: 'fr' },
        ],
    },
};

export const WithError: Story = {
    args: {
        id: 'error-select',
        label: 'Department',
        error: 'Please select a department',
        options: [
            { label: 'Engineering', value: 'eng' },
            { label: 'Marketing', value: 'mkt' },
            { label: 'Sales', value: 'sales' },
        ],
    },
};

export const Disabled: Story = {
    args: {
        id: 'disabled-select',
        label: 'Status',
        disabled: true,
        value: 'active',
        options: [
            { label: 'Active', value: 'active' },
            { label: 'Inactive', value: 'inactive' },
        ],
    },
};
