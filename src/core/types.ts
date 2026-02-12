// Core schema types for the dynamic form builder

export type FieldType = 'text' | 'email' | 'number' | 'select' | 'checkbox' | 'textarea' | 'group' | 'array';

export interface Option {
    label: string;
    value: string | number;
}

export type AsyncOptionLoader = () => Promise<Option[]>;

export interface ValidationRule {
    type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom' | 'async';
    message: string;
    value?: string | number | RegExp;
    validator?: (value: unknown, formData: FormData) => boolean | Promise<boolean>;
}

export interface ConditionRule {
    field: string;
    operator: 'equals' | 'notEquals' | 'contains' | 'greaterThan' | 'lessThan';
    value: unknown;
}

export interface FieldSchema {
    id: string;
    type: FieldType;
    label: string;
    placeholder?: string;
    description?: string;
    defaultValue?: unknown;
    required?: boolean;
    disabled?: boolean;
    validations?: ValidationRule[];
    conditions?: ConditionRule[];
    options?: Option[] | AsyncOptionLoader;
    children?: FieldSchema[]; // for group/array
    min?: number; // for array minimum items
    max?: number; // for array maximum items
}

export interface FormSchema {
    id: string;
    title: string;
    description?: string;
    fields: FieldSchema[];
}

export type FormData = Record<string, unknown>;

export interface FieldError {
    message: string;
    type: string;
}

export type FormErrors = Record<string, FieldError | undefined>;

export interface FieldState {
    value: unknown;
    error: FieldError | null;
    touched: boolean;
    dirty: boolean;
    validating: boolean;
}

export type FormState = Record<string, FieldState>;

export interface FormContextValue {
    schema: FormSchema;
    formData: FormData;
    formState: FormState;
    errors: FormErrors;
    isSubmitting: boolean;
    isDirty: boolean;
    isValid: boolean;
    updateField: (fieldId: string, value: unknown) => void;
    setFieldTouched: (fieldId: string, touched: boolean) => void;
    validateField: (fieldId: string) => Promise<void>;
    validateForm: () => Promise<boolean>;
    resetForm: () => void;
    submitForm: () => Promise<void>;
}
