import React, { useState } from 'react';
import { FieldSchema } from '../../core/types';

interface FieldGroupProps {
    field: FieldSchema;
}

export function FieldGroup({ field }: FieldGroupProps): JSX.Element {
    const [isExpanded, setIsExpanded] = useState(true);

    if (!field.children || field.children.length === 0) {
        return <div className="text-sm text-gray-500">No fields in this group</div>;
    }

    return (
        <div className="border border-gray-200 rounded-lg p-4">
            <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                aria-expanded={isExpanded}
                className="flex items-center justify-between w-full text-left mb-3"
            >
                <h3 className="text-base font-semibold text-gray-900">{field.label}</h3>
                <svg
                    className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {field.description && (
                <p className="text-sm text-gray-600 mb-3">{field.description}</p>
            )}
            {isExpanded && (
                <div className="space-y-4">
                    {field.children.map((childField) => {
                        // Lazy import to avoid circular dependency
                        // eslint-disable-next-line @typescript-eslint/no-require-imports
                        const { DynamicField } = require('./DynamicField');
                        return <DynamicField key={childField.id} field={childField} />;
                    })}
                </div>
            )}
        </div>
    );
}
