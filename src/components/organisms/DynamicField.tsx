import React, { useCallback, useEffect, useState } from 'react';
import { FieldSchema, Option, AsyncOptionLoader } from '../../core/types';
import { useFormContext, shouldShowField } from '../../core/FormContext';
import { TextInput } from '../atoms/TextInput';
import { TextArea } from '../atoms/TextArea';
import { Select } from '../atoms/Select';
import { Checkbox } from '../atoms/Checkbox';
import { ArrayField } from './ArrayField';
import { FieldGroup } from './FieldGroup';

interface DynamicFieldProps {
    field: FieldSchema;
}

export function DynamicField({ field }: DynamicFieldProps): JSX.Element | null {
    const { formData, formState, errors, updateField, setFieldTouched, validateField } =
        useFormContext();

    const [options, setOptions] = useState<Option[]>([]);
    const [loadingOptions, setLoadingOptions] = useState(false);

    // Load async options if needed
    useEffect(() => {
        if (field.type === 'select' && typeof field.options === 'function') {
            const loadOptions = async (): Promise<void> => {
                setLoadingOptions(true);
                try {
                    const loadedOptions = await (field.options as AsyncOptionLoader)();
                    setOptions(loadedOptions);
                } catch {
                    setOptions([]);
                } finally {
                    setLoadingOptions(false);
                }
            };
            void loadOptions();
        } else if (field.type === 'select' && Array.isArray(field.options)) {
            setOptions(field.options);
        }
    }, [field.type, field.options]);

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            const value =
                e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
            updateField(field.id, value);
        },
        [field.id, updateField]
    );

    const handleBlur = useCallback(() => {
        setFieldTouched(field.id, true);
        validateField(field.id);
    }, [field.id, setFieldTouched, validateField]);

    // Check if field should be shown based on conditions
    if (!shouldShowField(field, formData)) {
        return null;
    }

    const fieldState = formState[field.id];
    const error = fieldState?.touched ? errors[field.id]?.message : undefined;
    const value = formData[field.id];

    // Handle different field types
    switch (field.type) {
        case 'text':
        case 'email':
        case 'number':
            return (
                <TextInput
                    id={field.id}
                    type={field.type}
                    label={field.label}
                    description={field.description}
                    placeholder={field.placeholder}
                    value={(value as string) || ''}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={error}
                    required={field.required}
                    disabled={field.disabled || fieldState?.validating}
                />
            );

        case 'textarea':
            return (
                <TextArea
                    id={field.id}
                    label={field.label}
                    description={field.description}
                    placeholder={field.placeholder}
                    value={(value as string) || ''}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={error}
                    required={field.required}
                    disabled={field.disabled || fieldState?.validating}
                />
            );

        case 'select':
            if (loadingOptions) {
                return (
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-900">{field.label}</label>
                        <div className="px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-500">
                            Loading options...
                        </div>
                    </div>
                );
            }
            return (
                <Select
                    id={field.id}
                    label={field.label}
                    description={field.description}
                    placeholder={field.placeholder}
                    options={options}
                    value={(value as string) || ''}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={error}
                    required={field.required}
                    disabled={field.disabled || fieldState?.validating}
                />
            );

        case 'checkbox':
            return (
                <Checkbox
                    id={field.id}
                    label={field.label}
                    description={field.description}
                    checked={(value as boolean) || false}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={error}
                    required={field.required}
                    disabled={field.disabled || fieldState?.validating}
                />
            );

        case 'group':
            return <FieldGroup field={field} />;

        case 'array':
            return <ArrayField field={field} />;

        default:
            return null;
    }
}
