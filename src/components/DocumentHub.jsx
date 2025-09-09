import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { Input } from './Input'
import { ComplianceBadge } from './ComplianceBadge'
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  FileText, 
  Download, 
  Edit, 
  Trash2,
  Eye,
  Calendar,
  Clock
} from 'lucide-react'
import { useDocuments } from '../context/DocumentContext'

export const DocumentHub = ({ onNavigate }) => {
  const { documents, deleteDocument } = useDocuments()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [filterType, setFilterType] = useState('all')

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.templateType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || doc.templateType.toLowerCase().includes(filterType)
    return matchesSearch && matchesFilter
  })

  const handleDelete = (docId) => {
    if (confirm('Are you sure you want to delete this document?')) {
      deleteDocument(docId)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  if (selectedDocument) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedDocument(null)}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Hub
          </Button>
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-white">{selectedDocument.fileName}</h1>
            <div className="flex items-center gap-4 mt-2">
              <p className="text-white/70">{selectedDocument.templateType}</p>
              <ComplianceBadge status={selectedDocument.complianceStatus} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Download
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <Card className="p-6">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 max-h-96 overflow-y-auto">
                <pre className="text-white/90 whitespace-pre-wrap font-mono text-sm">
                  {selectedDocument.content}
                </pre>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Document Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Created:</span>
                  <span className="text-white">{formatDate(selectedDocument.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Updated:</span>
                  <span className="text-white">{formatDate(selectedDocument.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Versions:</span>
                  <span className="text-white">{selectedDocument.versionHistory?.length || 1}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Status:</span>
                  <ComplianceBadge status={selectedDocument.complianceStatus} />
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Version History</h3>
              <div className="space-y-2">
                {selectedDocument.versionHistory?.map((version, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-white/5 rounded">
                    <div>
                      <p className="text-white text-sm">Version {version.version}</p>
                      <p className="text-white/70 text-xs">{formatDate(version.timestamp)}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                )) || (
                  <p className="text-white/70 text-sm">No version history available</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('dashboard')}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Button>
          <div>
            <h1 className="text-4xl font-bold text-white">Document Hub</h1>
            <p className="text-white/70 text-lg mt-2">Manage all your generated documents</p>
          </div>
        </div>
        <Button 
          onClick={() => onNavigate('generator')}
          className="gap-2"
        >
          <FileText className="w-4 h-4" />
          Generate New
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
          <Input
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-accent/50"
          >
            <option value="all">All Types</option>
            <option value="contract">Contracts</option>
            <option value="proposal">Proposals</option>
            <option value="policy">Policies</option>
          </select>
        </div>
      </div>

      {/* Documents Grid */}
      {filteredDocuments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocuments.map((doc, index) => (
            <Card 
              key={doc.documentId} 
              hover
              onClick={() => setSelectedDocument(doc)}
              className="p-6 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold truncate">{doc.fileName}</h3>
                    <p className="text-white/70 text-sm">{doc.templateType}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedDocument(doc)
                    }}
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(doc.documentId)
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <ComplianceBadge status={doc.complianceStatus} />
                
                <div className="flex items-center gap-4 text-sm text-white/70">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(doc.createdAt)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    v{doc.versionHistory?.length || 1}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <FileText className="w-16 h-16 text-white/50 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            {searchTerm || filterType !== 'all' ? 'No documents found' : 'No documents yet'}
          </h3>
          <p className="text-white/70 mb-6">
            {searchTerm || filterType !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Start by generating your first document'
            }
          </p>
          <Button 
            onClick={() => onNavigate('generator')}
            className="gap-2"
          >
            <FileText className="w-4 h-4" />
            Generate Document
          </Button>
        </Card>
      )}
    </div>
  )
}