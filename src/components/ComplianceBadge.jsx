import React from 'react'
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

export const ComplianceBadge = ({ status, className = '' }) => {
  const variants = {
    compliant: {
      icon: CheckCircle,
      text: 'Compliant',
      classes: 'bg-green-500/20 text-green-300 border-green-500/30'
    },
    warning: {
      icon: AlertTriangle,
      text: 'Review Needed',
      classes: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    },
    error: {
      icon: XCircle,
      text: 'Non-Compliant',
      classes: 'bg-red-500/20 text-red-300 border-red-500/30'
    }
  }
  
  const variant = variants[status] || variants.warning
  const Icon = variant.icon
  
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium ${variant.classes} ${className}`}>
      <Icon className="w-4 h-4" />
      {variant.text}
    </div>
  )
}