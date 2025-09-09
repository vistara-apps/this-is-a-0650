import React, { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { DocumentGenerator } from './components/DocumentGenerator'
import { DocumentHub } from './components/DocumentHub'
import { ComplianceChecker } from './components/ComplianceChecker'
import { UserProvider } from './context/UserContext'
import { DocumentProvider } from './context/DocumentContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />
      case 'generator':
        return <DocumentGenerator onNavigate={setCurrentView} />
      case 'hub':
        return <DocumentHub onNavigate={setCurrentView} />
      case 'compliance':
        return <ComplianceChecker onNavigate={setCurrentView} />
      default:
        return <Dashboard onNavigate={setCurrentView} />
    }
  }

  return (
    <UserProvider>
      <DocumentProvider>
        <div className="min-h-screen gradient-bg">
          <AppShell currentView={currentView} onNavigate={setCurrentView}>
            {renderView()}
          </AppShell>
        </div>
      </DocumentProvider>
    </UserProvider>
  )
}

export default App