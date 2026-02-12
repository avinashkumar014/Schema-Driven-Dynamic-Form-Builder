import React, { createContext, useContext, useReducer, useCallback, useEffect, useRef } from 'react';
import type { FormSchema, FormContextValue, FormData } from './types';
import { formReducer, FormReducerState } from './reducer';
import { validateField, shouldShowField } from './validator';

const FormContext = createContext<FormContextValue | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useFormContext(): FormContextValue {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error('useFormContext must be used within FormProvider');
    }
    return context;
}

interface FormProviderProps {
    schema: FormSchema;
    onSubmit?: (data: FormData) => void | Promise<void>;
    enableAutosave?: boolean;
    autosaveKey?: string;
    children: React.ReactNode;
}

export function FormProvider({
    schema,
    onSubmit,
    enableAutosave = false,
    autosaveKey,
    children,
}: FormProviderProps): JSX.Element {
    const [state, dispatch] = useReducer(formReducer, { schema } as FormReducerState, (initial) => {
        // Try to restore from localStorage if autosave is enabled
        if (enableAutosave && autosaveKey) {
            const saved = localStorage.getItem(autosaveKey);
            if (saved) {
                try {
                    const savedData = JSON.parse(saved) as FormData;
                    const initialized = formReducer(initial, { type: 'INITIALIZE_FORM', schema });
                    return {
                        ...initialized,
                        formData: { ...initialized.formData, ...savedData },
                    };
                } catch {
                    // If parsing fails, just initialize normally
                }
            }
        }
        return formReducer(initial, { type: 'INITIALIZE_FORM', schema });
    });

    const autosaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Autosave logic
    useEffect(() => {
        if (!enableAutosave || !autosaveKey) return;

        if (autosaveTimeoutRef.current) {
            clearTimeout(autosaveTimeoutRef.current);
        }

        autosaveTimeoutRef.current = setTimeout(() => {
            localStorage.setItem(autosaveKey, JSON.stringify(state.formData));
        }, 1000); // Debounce 1 second

        return () => {
            if (autosaveTimeoutRef.current) {
                clearTimeout(autosaveTimeoutRef.current);
            }
        };
    }, [state.formData, enableAutosave, autosaveKey]);

    const updateField = useCallback((fieldId: string, value: unknown) => {
        dispatch({ type: 'SET_FIELD_VALUE', fieldId, value });
    }, []);

    const setFieldTouched = useCallback((fieldId: string, touched: boolean) => {
        dispatch({ type: 'SET_FIELD_TOUCHED', fieldId, touched });
    }, []);

    const validateFieldById = useCallback(
        async (fieldId: string) => {
            const fieldSchema = findFieldById(schema.fields, fieldId);
            if (!fieldSchema) return;

            dispatch({ type: 'SET_FIELD_VALIDATING', fieldId, validating: true });

            const error = await validateField(
                state.formData[fieldId],
                fieldSchema.validations,
                state.formData,
                fieldSchema
            );

            dispatch({
                type: 'SET_FIELD_ERROR',
                fieldId,
                error: error ? { message: error, type: 'validation' } : null,
            });

            dispatch({ type: 'SET_FIELD_VALIDATING', fieldId, validating: false });
        },
        [schema, state.formData]
    );

    const validateForm = useCallback(async (): Promise<boolean> => {
        const allFieldIds = getAllFieldIds(schema.fields);
        await Promise.all(allFieldIds.map((id) => validateFieldById(id)));

        // Check if there are any errors
        return Object.values(state.errors).every((error) => !error);
    }, [schema, state.errors, validateFieldById]);

    const resetForm = useCallback(() => {
        dispatch({ type: 'RESET_FORM' });
        if (enableAutosave && autosaveKey) {
            localStorage.removeItem(autosaveKey);
        }
    }, [enableAutosave, autosaveKey]);

    const submitForm = useCallback(async () => {
        dispatch({ type: 'SET_SUBMITTING', isSubmitting: true });

        const isValid = await validateForm();

        if (isValid && onSubmit) {
            await onSubmit(state.formData);
        }

        dispatch({ type: 'SET_SUBMITTING', isSubmitting: false });
    }, [validateForm, onSubmit, state.formData]);

    const isDirty = Object.values(state.formState).some((field) => field.dirty);
    const isValid = Object.values(state.errors).every((error) => !error);

    const value: FormContextValue = {
        schema,
        formData: state.formData,
        formState: state.formState,
        errors: state.errors,
        isSubmitting: state.isSubmitting,
        isDirty,
        isValid,
        updateField,
        setFieldTouched,
        validateField: validateFieldById,
        validateForm,
        resetForm,
        submitForm,
    };

    return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
}

// Helper functions
function findFieldById(fields: FormSchema['fields'], id: string): FormSchema['fields'][0] | null {
    for (const field of fields) {
        if (field.id === id) return field;
        if (field.children) {
            const found = findFieldById(field.children, id);
            if (found) return found;
        }
    }
    return null;
}

function getAllFieldIds(fields: FormSchema['fields']): string[] {
    const ids: string[] = [];
    for (const field of fields) {
        ids.push(field.id);
        if (field.children) {
            ids.push(...getAllFieldIds(field.children));
        }
    }
    return ids;
}

// eslint-disable-next-line react-refresh/only-export-components
export { shouldShowField };
