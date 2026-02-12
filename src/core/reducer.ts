import {
    FormData,
    FormState,
    FormErrors,
    FieldError,
    FieldSchema,
    FormSchema,
} from './types';

export type FormAction =
    | { type: 'SET_FIELD_VALUE'; fieldId: string; value: unknown }
    | { type: 'SET_FIELD_TOUCHED'; fieldId: string; touched: boolean }
    | { type: 'SET_FIELD_ERROR'; fieldId: string; error: FieldError | null }
    | { type: 'SET_FIELD_VALIDATING'; fieldId: string; validating: boolean }
    | { type: 'SET_SUBMITTING'; isSubmitting: boolean }
    | { type: 'RESET_FORM' }
    | { type: 'INITIALIZE_FORM'; schema: FormSchema };

export interface FormReducerState {
    schema: FormSchema;
    formData: FormData;
    formState: FormState;
    errors: FormErrors;
    isSubmitting: boolean;
}

function initializeFormState(schema: FormSchema): FormReducerState {
    const formData: FormData = {};
    const formState: FormState = {};
    const errors: FormErrors = {};

    const initializeField = (field: FieldSchema): void => {
        formData[field.id] = field.defaultValue ?? '';
        formState[field.id] = {
            value: field.defaultValue ?? '',
            error: null,
            touched: false,
            dirty: false,
            validating: false,
        };
        errors[field.id] = undefined;

        if (field.children) {
            field.children.forEach(initializeField);
        }
    };

    schema.fields.forEach(initializeField);

    return {
        schema,
        formData,
        formState,
        errors,
        isSubmitting: false,
    };
}

export function formReducer(state: FormReducerState, action: FormAction): FormReducerState {
    switch (action.type) {
        case 'INITIALIZE_FORM':
            return initializeFormState(action.schema);

        case 'SET_FIELD_VALUE': {
            const { fieldId, value } = action;
            return {
                ...state,
                formData: {
                    ...state.formData,
                    [fieldId]: value,
                },
                formState: {
                    ...state.formState,
                    [fieldId]: {
                        ...state.formState[fieldId]!,
                        value,
                        dirty: true,
                    },
                },
            };
        }

        case 'SET_FIELD_TOUCHED': {
            const { fieldId, touched } = action;
            return {
                ...state,
                formState: {
                    ...state.formState,
                    [fieldId]: {
                        ...state.formState[fieldId]!,
                        touched,
                    },
                },
            };
        }

        case 'SET_FIELD_ERROR': {
            const { fieldId, error } = action;
            return {
                ...state,
                errors: {
                    ...state.errors,
                    [fieldId]: error ?? undefined,
                },
                formState: {
                    ...state.formState,
                    [fieldId]: {
                        ...state.formState[fieldId]!,
                        error,
                    },
                },
            };
        }

        case 'SET_FIELD_VALIDATING': {
            const { fieldId, validating } = action;
            return {
                ...state,
                formState: {
                    ...state.formState,
                    [fieldId]: {
                        ...state.formState[fieldId]!,
                        validating,
                    },
                },
            };
        }

        case 'SET_SUBMITTING':
            return {
                ...state,
                isSubmitting: action.isSubmitting,
            };

        case 'RESET_FORM':
            return initializeFormState(state.schema);

        default:
            return state;
    }
}
