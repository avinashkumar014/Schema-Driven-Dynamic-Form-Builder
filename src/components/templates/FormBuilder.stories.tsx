import type { Meta, StoryObj } from '@storybook/react';
import { FormBuilder } from './FormBuilder';
import type { FormSchema } from '../../core/types';

const meta: Meta<typeof FormBuilder> = {
    title: 'Templates/FormBuilder',
    component: FormBuilder,
    parameters: {
        layout: 'padded',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FormBuilder>;

const simpleSchema: FormSchema = {
    id: 'simple-form',
    title: 'Contact Form',
    description: 'Please fill out this form to get in touch with us.',
    fields: [
        {
            id: 'name',
            type: 'text',
            label: 'Full Name',
            placeholder: 'John Doe',
            required: true,
            validations: [
                {
                    type: 'required',
                    message: 'Name is required',
                },
                {
                    type: 'minLength',
                    value: 2,
                    message: 'Name must be at least 2 characters',
                },
            ],
        },
        {
            id: 'email',
            type: 'email',
            label: 'Email Address',
            placeholder: 'john@example.com',
            required: true,
            validations: [
                {
                    type: 'required',
                    message: 'Email is required',
                },
                {
                    type: 'pattern',
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email',
                },
            ],
        },
        {
            id: 'message',
            type: 'textarea',
            label: 'Message',
            placeholder: 'Your message here...',
            description: 'Tell us what you need help with',
            required: true,
        },
    ],
};

export const SimpleForm: Story = {
    args: {
        schema: simpleSchema,
        onSubmit: (data) => {
            console.log('Form submitted:', data);
            alert('Form submitted! Check console for data.');
        },
    },
};

const conditionalSchema: FormSchema = {
    id: 'conditional-form',
    title: 'Event Registration',
    description: 'Register for our upcoming event',
    fields: [
        {
            id: 'attendingInPerson',
            type: 'checkbox',
            label: 'I will attend in person',
        },
        {
            id: 'address',
            type: 'text',
            label: 'Mailing Address',
            placeholder: '123 Main St',
            conditions: [
                {
                    field: 'attendingInPerson',
                    operator: 'equals',
                    value: true,
                },
            ],
        },
        {
            id: 'dietaryRestrictions',
            type: 'select',
            label: 'Dietary Restrictions',
            placeholder: 'Select one',
            options: [
                { label: 'None', value: 'none' },
                { label: 'Vegetarian', value: 'vegetarian' },
                { label: 'Vegan', value: 'vegan' },
                { label: 'Gluten-Free', value: 'gluten-free' },
            ],
            conditions: [
                {
                    field: 'attendingInPerson',
                    operator: 'equals',
                    value: true,
                },
            ],
        },
    ],
};

export const ConditionalFields: Story = {
    args: {
        schema: conditionalSchema,
        onSubmit: (data) => console.log('Submitted:', data),
    },
};

const nestedSchema: FormSchema = {
    id: 'nested-form',
    title: 'User Profile',
    fields: [
        {
            id: 'personalInfo',
            type: 'group',
            label: 'Personal Information',
            description: 'Basic details about you',
            children: [
                {
                    id: 'firstName',
                    type: 'text',
                    label: 'First Name',
                    required: true,
                },
                {
                    id: 'lastName',
                    type: 'text',
                    label: 'Last Name',
                    required: true,
                },
            ],
        },
        {
            id: 'contactInfo',
            type: 'group',
            label: 'Contact Information',
            children: [
                {
                    id: 'email',
                    type: 'email',
                    label: 'Email',
                    required: true,
                },
                {
                    id: 'phone',
                    type: 'text',
                    label: 'Phone Number',
                },
            ],
        },
    ],
};

export const NestedGroups: Story = {
    args: {
        schema: nestedSchema,
        onSubmit: (data) => console.log('Submitted:', data),
    },
};

const arraySchema: FormSchema = {
    id: 'array-form',
    title: 'Work Experience',
    description: 'Add your previous work experiences',
    fields: [
        {
            id: 'experiences',
            type: 'array',
            label: 'Work Experience',
            description: 'List your previous jobs',
            min: 1,
            max: 5,
            children: [
                {
                    id: 'company',
                    type: 'text',
                    label: 'Company Name',
                    required: true,
                },
                {
                    id: 'position',
                    type: 'text',
                    label: 'Position',
                    required: true,
                },
                {
                    id: 'years',
                    type: 'number',
                    label: 'Years Worked',
                },
            ],
        },
    ],
};

export const ArrayFields: Story = {
    args: {
        schema: arraySchema,
        onSubmit: (data) => console.log('Submitted:', data),
    },
};

const autosaveSchema: FormSchema = {
    id: 'autosave-form',
    title: 'Draft Article',
    description: 'Your progress is automatically saved',
    fields: [
        {
            id: 'title',
            type: 'text',
            label: 'Article Title',
            required: true,
        },
        {
            id: 'content',
            type: 'textarea',
            label: 'Content',
            required: true,
        },
    ],
};

export const WithAutosave: Story = {
    args: {
        schema: autosaveSchema,
        enableAutosave: true,
        autosaveKey: 'draft-article',
        onSubmit: (data) => console.log('Published:', data),
    },
};
