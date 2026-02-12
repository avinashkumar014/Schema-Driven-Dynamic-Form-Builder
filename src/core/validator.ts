import { ValidationRule, FormData, FieldSchema } from './types';

export async function validateField(
    value: unknown,
    rules: ValidationRule[] | undefined,
    formData: FormData,
    fieldSchema: FieldSchema
): Promise<string | null> {
    if (!rules || rules.length === 0) {
        return null;
    }

    for (const rule of rules) {
        const error = await validateRule(value, rule, formData, fieldSchema);
        if (error) {
            return error;
        }
    }

    return null;
}

async function validateRule(
    value: unknown,
    rule: ValidationRule,
    formData: FormData,
    fieldSchema: FieldSchema
): Promise<string | null> {
    switch (rule.type) {
        case 'required':
            if (value === null || value === undefined || value === '') {
                return rule.message || `${fieldSchema.label} is required`;
            }
            break;

        case 'minLength':
            if (typeof value === 'string' && typeof rule.value === 'number') {
                if (value.length < rule.value) {
                    return rule.message || `Minimum length is ${rule.value}`;
                }
            }
            break;

        case 'maxLength':
            if (typeof value === 'string' && typeof rule.value === 'number') {
                if (value.length > rule.value) {
                    return rule.message || `Maximum length is ${rule.value}`;
                }
            }
            break;

        case 'pattern':
            if (typeof value === 'string' && rule.value instanceof RegExp) {
                if (!rule.value.test(value)) {
                    return rule.message || 'Invalid format';
                }
            }
            break;

        case 'custom':
            if (rule.validator) {
                const isValid = rule.validator(value, formData);
                if (typeof isValid === 'boolean' && !isValid) {
                    return rule.message || 'Validation failed';
                }
            }
            break;

        case 'async':
            if (rule.validator) {
                const isValid = await rule.validator(value, formData);
                if (!isValid) {
                    return rule.message || 'Validation failed';
                }
            }
            break;
    }

    return null;
}

export function evaluateCondition(
    condition: { field: string; operator: string; value: unknown },
    formData: FormData
): boolean {
    const fieldValue = formData[condition.field];

    switch (condition.operator) {
        case 'equals':
            return fieldValue === condition.value;
        case 'notEquals':
            return fieldValue !== condition.value;
        case 'contains':
            if (typeof fieldValue === 'string' && typeof condition.value === 'string') {
                return fieldValue.includes(condition.value);
            }
            return false;
        case 'greaterThan':
            if (typeof fieldValue === 'number' && typeof condition.value === 'number') {
                return fieldValue > condition.value;
            }
            return false;
        case 'lessThan':
            if (typeof fieldValue === 'number' && typeof condition.value === 'number') {
                return fieldValue < condition.value;
            }
            return false;
        default:
            return true;
    }
}

export function shouldShowField(
    field: FieldSchema,
    formData: FormData
): boolean {
    if (!field.conditions || field.conditions.length === 0) {
        return true;
    }

    // All conditions must be true (AND logic)
    return field.conditions.every((condition) => evaluateCondition(condition, formData));
}
