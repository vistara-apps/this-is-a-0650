import React from 'react'
import { Sidebar } from './Sidebar'

export const AppShell = ({ children, currentView, onNavigate }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar currentView={currentView} onNavigate={onNavigate} />
      <main className="flex-1 overflow-auto">
        <div className="p-6 sm:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}