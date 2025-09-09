import React from 'react'

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-gradient-to-r from-accent to-primary text-white hover:shadow-lg hover:scale-105 focus:ring-accent/50',
    secondary: 'bg-white/20 text-white hover:bg-white/30 focus:ring-white/50 backdrop-blur-sm',
    outline: 'border-2 border-white/30 text-white hover:bg-white/10 focus:ring-white/50',
    destructive: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500/50',
    ghost: 'text-white hover:bg-white/10 focus:ring-white/50'
  }
  
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg'
  }
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}