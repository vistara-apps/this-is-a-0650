import React from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { 
  FileText, 
  TrendingUp, 
  Shield, 
  Users,
  Plus,
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react'
import { useDocuments } from '../context/DocumentContext'
import { useUser } from '../context/UserContext'

export const Dashboard = ({ onNavigate }) => {
  const { documents, templates } = useDocuments()
  const { user } = useUser()

  const stats = [
    {
      title: 'Documents Generated',
      value: documents.length,
      icon: FileText,
      trend: '+12%',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Compliance Rate',
      value: '94%',
      icon: Shield,
      trend: '+3%',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Time Saved',
      value: '24h',
      icon: Clock,
      trend: '+8h',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Active Templates',
      value: templates.length,
      icon: BarChart3,
      trend: '+2',
      color: 'from-orange-500 to-red-500'
    }
  ]

  const recentDocuments = documents.slice(0, 3)

  const quickActions = [
    {
      title: 'Generate Contract',
      description: 'Create a new service contract',
      icon: FileText,
      action: () => onNavigate('generator')
    },
    {
      title: 'Check Compliance',
      description: 'Review document compliance',
      icon: Shield,
      action: () => onNavigate('compliance')
    },
    {
      title: 'View All Documents',
      description: 'Access your document hub',
      icon: Users,
      action: () => onNavigate('hub')
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back, {user.name.split(' ')[0]}!</h1>
          <p className="text-white/70 text-lg">Manage your AI-powered documents efficiently and stay compliant.</p>
        </div>
        <Button 
          onClick={() => onNavigate('generator')}
          className="gap-2 shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Generate Document
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white/70 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">{stat.trend}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Card 
                  key={index} 
                  hover 
                  onClick={action.action}
                  className="text-center p-6"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{action.title}</h3>
                  <p className="text-white/70 text-sm">{action.description}</p>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recent Documents */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">Recent Documents</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('hub')}
            >
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {recentDocuments.length > 0 ? (
              recentDocuments.map((doc, index) => (
                <Card key={doc.documentId} className="p-4">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">{doc.fileName}</h4>
                      <p className="text-white/70 text-sm">{doc.templateType}</p>
                      <p className="text-white/50 text-xs mt-1">
                        {new Date(doc.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-6 text-center">
                <FileText className="w-8 h-8 text-white/50 mx-auto mb-3" />
                <p className="text-white/70">No documents yet</p>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => onNavigate('generator')}
                  className="mt-3"
                >
                  Create your first document
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}