import React, { forwardRef, InputHTMLAttributes } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    id: string;
    label: string;
    error?: string;
    description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({ id, label, error, description, className = '', ...props }, ref) => {
        const hasError = Boolean(error);
        const describedBy = [
            description ? `${id}-description` : null,
            error ? `${id}-error` : null,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className="flex flex-col gap-1.5">
                <div className="flex items-start gap-2">
                    <input
                        ref={ref}
                        id={id}
                        type="checkbox"
                        aria-invalid={hasError}
                        aria-describedby={describedBy || undefined}
                        className={`
              mt-0.5 h-4 w-4 rounded border-gray-300
              text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
              disabled:cursor-not-allowed disabled:opacity-50
              ${hasError ? 'border-red-500' : ''}
              ${className}
            `}
                        {...props}
                    />
                    <div className="flex flex-col gap-1">
                        <label htmlFor={id} className="text-sm font-medium text-gray-900 cursor-pointer">
                            {label}
                            {props.required && <span className="text-red-600 ml-1" aria-label="required">*</span>}
                        </label>
                        {description && (
                            <p id={`${id}-description`} className="text-sm text-gray-600">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
                {error && (
                    <p id={`${id}-error`} className="text-sm text-red-600" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

Checkbox.displayName = 'Checkbox';
