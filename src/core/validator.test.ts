import { describe, it, expect } from 'vitest';
import { validateField, evaluateCondition, shouldShowField } from './validator';
import type { ValidationRule, FormData, FieldSchema } from './types';

describe('Validator', () => {
    describe('validateField', () => {
        const mockFieldSchema: FieldSchema = {
            id: 'test',
            type: 'text',
            label: 'Test Field',
        };

        it('returns null when no validation rules', async () => {
            const result = await validateField('test', undefined, {}, mockFieldSchema);
            expect(result).toBeNull();
        });

        it('validates required fields', async () => {
            const rules: ValidationRule[] = [
                { type: 'required', message: 'Field is required' },
            ];

            const result = await validateField('', rules, {}, mockFieldSchema);
            expect(result).toBe('Field is required');

            const validResult = await validateField('value', rules, {}, mockFieldSchema);
            expect(validResult).toBeNull();
        });

        it('validates minLength', async () => {
            const rules: ValidationRule[] = [
                { type: 'minLength', value: 3, message: 'Min 3 chars' },
            ];

            const result = await validateField('ab', rules, {}, mockFieldSchema);
            expect(result).toBe('Min 3 chars');

            const validResult = await validateField('abc', rules, {}, mockFieldSchema);
            expect(validResult).toBeNull();
        });

        it('validates pattern', async () => {
            const rules: ValidationRule[] = [
                { type: 'pattern', value: /^[a-z]+$/, message: 'Only lowercase' },
            ];

            const result = await validateField('ABC', rules, {}, mockFieldSchema);
            expect(result).toBe('Only lowercase');

            const validResult = await validateField('abc', rules, {}, mockFieldSchema);
            expect(validResult).toBeNull();
        });

        it('validates custom sync validator', async () => {
            const rules: ValidationRule[] = [
                {
                    type: 'custom',
                    message: 'Must be even',
                    validator: (value) => typeof value === 'number' && value % 2 === 0,
                },
            ];

            const result = await validateField(3, rules, {}, mockFieldSchema);
            expect(result).toBe('Must be even');

            const validResult = await validateField(4, rules, {}, mockFieldSchema);
            expect(validResult).toBeNull();
        });

        it('validates async validator', async () => {
            const rules: ValidationRule[] = [
                {
                    type: 'async',
                    message: 'Username taken',
                    validator: async (value) => {
                        await new Promise((resolve) => setTimeout(resolve, 10));
                        return value !== 'admin';
                    },
                },
            ];

            const result = await validateField('admin', rules, {}, mockFieldSchema);
            expect(result).toBe('Username taken');

            const validResult = await validateField('user', rules, {}, mockFieldSchema);
            expect(validResult).toBeNull();
        });
    });

    describe('evaluateCondition', () => {
        const formData: FormData = {
            age: 25,
            country: 'US',
            name: 'John Doe',
        };

        it('evaluates equals condition', () => {
            expect(evaluateCondition({ field: 'country', operator: 'equals', value: 'US' }, formData)).toBe(true);
            expect(evaluateCondition({ field: 'country', operator: 'equals', value: 'UK' }, formData)).toBe(false);
        });

        it('evaluates notEquals condition', () => {
            expect(evaluateCondition({ field: 'country', operator: 'notEquals', value: 'UK' }, formData)).toBe(true);
            expect(evaluateCondition({ field: 'country', operator: 'notEquals', value: 'US' }, formData)).toBe(false);
        });

        it('evaluates contains condition', () => {
            expect(evaluateCondition({ field: 'name', operator: 'contains', value: 'John' }, formData)).toBe(true);
            expect(evaluateCondition({ field: 'name', operator: 'contains', value: 'Jane' }, formData)).toBe(false);
        });

        it('evaluates greaterThan condition', () => {
            expect(evaluateCondition({ field: 'age', operator: 'greaterThan', value: 20 }, formData)).toBe(true);
            expect(evaluateCondition({ field: 'age', operator: 'greaterThan', value: 30 }, formData)).toBe(false);
        });

        it('evaluates lessThan condition', () => {
            expect(evaluateCondition({ field: 'age', operator: 'lessThan', value: 30 }, formData)).toBe(true);
            expect(evaluateCondition({ field: 'age', operator: 'lessThan', value: 20 }, formData)).toBe(false);
        });
    });

    describe('shouldShowField', () => {
        it('shows field when no conditions', () => {
            const field: FieldSchema = {
                id: 'test',
                type: 'text',
                label: 'Test',
            };

            expect(shouldShowField(field, {})).toBe(true);
        });

        it('shows field when all conditions are met', () => {
            const field: FieldSchema = {
                id: 'test',
                type: 'text',
                label: 'Test',
                conditions: [
                    { field: 'age', operator: 'greaterThan', value: 18 },
                    { field: 'country', operator: 'equals', value: 'US' },
                ],
            };

            const formData: FormData = { age: 25, country: 'US' };
            expect(shouldShowField(field, formData)).toBe(true);
        });

        it('hides field when any condition fails', () => {
            const field: FieldSchema = {
                id: 'test',
                type: 'text',
                label: 'Test',
                conditions: [
                    { field: 'age', operator: 'greaterThan', value: 18 },
                    { field: 'country', operator: 'equals', value: 'US' },
                ],
            };

            const formData: FormData = { age: 25, country: 'UK' };
            expect(shouldShowField(field, formData)).toBe(false);
        });
    });
});
