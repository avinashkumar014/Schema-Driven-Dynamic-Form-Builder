import React, { useState } from 'react';
import { FieldSchema } from '../../core/types';
import { useFormContext } from '../../core/FormContext';

interface ArrayFieldProps {
    field: FieldSchema;
}

export function ArrayField({ field }: ArrayFieldProps): JSX.Element {
    const { updateField } = useFormContext();
    const [items, setItems] = useState<number[]>([0]);

    const addItem = (): void => {
        if (field.max && items.length >= field.max) {
            return;
        }
        setItems([...items, items.length]);
    };

    const removeItem = (index: number): void => {
        if (field.min && items.length <= field.min) {
            return;
        }
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);

        // Clean up form data for removed item
        if (field.children) {
            field.children.forEach((childField) => {
                const fieldId = `${field.id}.${index}.${childField.id}`;
                updateField(fieldId, undefined);
            });
        }
    };

    const canAdd = !field.max || items.length < field.max;
    const canRemove = !field.min || items.length > field.min;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-base font-semibold text-gray-900">{field.label}</h3>
                    {field.description && (
                        <p className="text-sm text-gray-600 mt-1">{field.description}</p>
                    )}
                </div>
                <button
                    type="button"
                    onClick={addItem}
                    disabled={!canAdd}
                    className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    aria-label={`Add ${field.label}`}
                >
                    Add Item
                </button>
            </div>

            <div className="space-y-3">
                {items.map((itemIndex, arrayIndex) => (
                    <div
                        key={itemIndex}
                        className="border border-gray-200 rounded-lg p-4 relative"
                        role="group"
                        aria-label={`${field.label} item ${arrayIndex + 1}`}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-gray-700">
                                Item {arrayIndex + 1}
                            </span>
                            <button
                                type="button"
                                onClick={() => removeItem(arrayIndex)}
                                disabled={!canRemove}
                                className="text-sm text-red-600 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 disabled:text-gray-400 disabled:cursor-not-allowed"
                                aria-label={`Remove ${field.label} item ${arrayIndex + 1}`}
                            >
                                Remove
                            </button>
                        </div>
                        <div className="space-y-4">
                            {field.children?.map((childField) => {
                                // Create a unique field ID for this array item
                                const arrayFieldSchema: FieldSchema = {
                                    ...childField,
                                    id: `${field.id}.${arrayIndex}.${childField.id}`,
                                };

                                // Lazy import to avoid circular dependency
                                // eslint-disable-next-line @typescript-eslint/no-require-imports
                                const { DynamicField } = require('./DynamicField');
                                return <DynamicField key={arrayFieldSchema.id} field={arrayFieldSchema} />;
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {items.length === 0 && (
                <div className="text-sm text-gray-500 text-center py-4">
                    No items yet. Click "Add Item" to get started.
                </div>
            )}
        </div>
    );
}
