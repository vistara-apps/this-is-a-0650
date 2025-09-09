import React from 'react'
import { 
  LayoutDashboard, 
  FileText, 
  FolderOpen, 
  Shield, 
  Settings,
  Users,
  HelpCircle,
  User
} from 'lucide-react'
import { useUser } from '../context/UserContext'

export const Sidebar = ({ currentView, onNavigate }) => {
  const { user } = useUser()

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'generator', label: 'AI Generator', icon: FileText },
    { id: 'hub', label: 'Document Hub', icon: FolderOpen },
    { id: 'compliance', label: 'Compliance', icon: Shield },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'help', label: 'Help Center', icon: HelpCircle },
  ]

  return (
    <div className="w-64 h-full glass-effect border-r border-white/20">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">DocuGenius</span>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentView === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-white/20 text-white shadow-card' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="flex items-center gap-3 p-4 bg-white/10 rounded-lg">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium truncate">{user.name}</p>
            <p className="text-white/70 text-sm">{user.subscriptionTier}</p>
          </div>
        </div>
      </div>
    </div>
  )
}