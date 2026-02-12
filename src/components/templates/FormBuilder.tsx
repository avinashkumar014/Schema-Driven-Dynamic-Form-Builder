import React from 'react';
import { FormProvider } from '../../core/FormContext';
import { FormSchema, FormData } from '../../core/types';
import { DynamicField } from '../organisms/DynamicField';

interface FormBuilderProps {
    schema: FormSchema;
    onSubmit?: (data: FormData) => void | Promise<void>;
    enableAutosave?: boolean;
    autosaveKey?: string;
    className?: string;
}

export function FormBuilder({
    schema,
    onSubmit,
    enableAutosave = false,
    autosaveKey,
    className = '',
}: FormBuilderProps): JSX.Element {
    return (
        <FormProvider
            schema={schema}
            onSubmit={onSubmit}
            enableAutosave={enableAutosave}
            autosaveKey={autosaveKey}
        >
            <FormBuilderContent schema={schema} className={className} />
        </FormProvider>
    );
}

function FormBuilderContent({
    schema,
    className,
}: {
    schema: FormSchema;
    className: string;
}): JSX.Element {
    const { submitForm, resetForm, isSubmitting, isDirty, isValid } =
        require('../../core/FormContext').useFormContext();

    const handleSubmit = (e: React.FormEvent): void => {
        e.preventDefault();
        submitForm();
    };

    return (
        <form onSubmit={handleSubmit} className={`space-y-6 ${className}`} noValidate>
            <div>
                <h2 className="text-2xl font-bold text-gray-900">{schema.title}</h2>
                {schema.description && (
                    <p className="mt-2 text-sm text-gray-600">{schema.description}</p>
                )}
            </div>

            <div className="space-y-6">
                {schema.fields.map((field) => (
                    <DynamicField key={field.id} field={field} />
                ))}
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button
                    type="submit"
                    disabled={isSubmitting || !isValid}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
                <button
                    type="button"
                    onClick={resetForm}
                    disabled={!isDirty || isSubmitting}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                    Reset
                </button>
            </div>
        </form>
    );
}
