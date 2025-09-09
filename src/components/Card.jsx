import React from 'react'

export const Card = ({ 
  children, 
  className = '',
  hover = false,
  ...props 
}) => {
  const hoverClasses = hover ? 'card-hover cursor-pointer' : ''
  
  return (
    <div
      className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}