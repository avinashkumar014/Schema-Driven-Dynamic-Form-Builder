import React, { forwardRef, InputHTMLAttributes } from 'react';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    id: string;
    label?: string;
    error?: string;
    description?: string;
    type?: 'text' | 'email' | 'number';
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
    ({ id, label, error, description, type = 'text', className = '', ...props }, ref) => {
        const hasError = Boolean(error);
        const describedBy = [
            description ? `${id}-description` : null,
            error ? `${id}-error` : null,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label htmlFor={id} className="text-sm font-medium text-gray-900">
                        {label}
                        {props.required && <span className="text-red-600 ml-1" aria-label="required">*</span>}
                    </label>
                )}
                {description && (
                    <p id={`${id}-description`} className="text-sm text-gray-600">
                        {description}
                    </p>
                )}
                <input
                    ref={ref}
                    id={id}
                    type={type}
                    aria-invalid={hasError}
                    aria-describedby={describedBy || undefined}
                    className={`
            px-3 py-2 border rounded-md text-sm
            focus:outline-none focus:ring-2 focus:ring-offset-1
            disabled:bg-gray-100 disabled:cursor-not-allowed
            ${hasError
                            ? 'border-red-500 focus:ring-red-500'
                            : 'border-gray-300 focus:ring-blue-500'
                        }
            ${className}
          `}
                    {...props}
                />
                {error && (
                    <p id={`${id}-error`} className="text-sm text-red-600" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

TextInput.displayName = 'TextInput';
