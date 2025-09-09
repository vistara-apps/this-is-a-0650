import React from 'react'

export const Textarea = ({ 
  label,
  error,
  rows = 4,
  className = '',
  ...props 
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-white">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={`w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent backdrop-blur-sm resize-vertical ${className}`}
        {...props}
      />
      {error && (
        <p className="text-red-300 text-sm">{error}</p>
      )}
    </div>
  )
}