import React from 'react'

export const Input = ({ 
  label,
  error,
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
      <input
        className={`w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent backdrop-blur-sm ${className}`}
        {...props}
      />
      {error && (
        <p className="text-red-300 text-sm">{error}</p>
      )}
    </div>
  )
}