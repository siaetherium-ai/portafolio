import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, onFocus, onBlur, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!props.value);

    return (
      <div className="relative mb-4 group">
        <input
          ref={ref}
          className={cn(
            "block w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 peer placeholder-transparent",
            error && "border-red-500 focus:ring-red-500/50 focus:border-red-500",
            className
          )}
          placeholder={label}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(!!e.target.value);
            onBlur?.(e);
          }}
          {...props}
        />
        <label
          className={cn(
            "absolute left-4 transition-all duration-200 pointer-events-none text-gray-500",
            (isFocused || hasValue || props.value) 
              ? "-top-2.5 text-xs bg-background px-2 text-primary font-medium" 
              : "top-3.5 text-base"
          )}
        >
          {label}
        </label>
        {error && <span className="text-xs text-red-500 mt-1 ml-1 block">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, error, onFocus, onBlur, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!props.value);

    return (
      <div className="relative mb-4 group">
        <textarea
          ref={ref}
          className={cn(
            "block w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 peer placeholder-transparent resize-none",
            error && "border-red-500 focus:ring-red-500/50 focus:border-red-500",
            className
          )}
          placeholder={label}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            setHasValue(!!e.target.value);
            onBlur?.(e);
          }}
          {...props}
        />
        <label
          className={cn(
            "absolute left-4 transition-all duration-200 pointer-events-none text-gray-500",
            (isFocused || hasValue || props.value) 
              ? "-top-2.5 text-xs bg-background px-2 text-primary font-medium" 
              : "top-3.5 text-base"
          )}
        >
          {label}
        </label>
        {error && <span className="text-xs text-red-500 mt-1 ml-1 block">{error}</span>}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';