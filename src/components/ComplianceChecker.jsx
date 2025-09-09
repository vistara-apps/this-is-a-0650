import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { ComplianceBadge } from './ComplianceBadge'
import { 
  ArrowLeft, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  FileText,
  Scan,
  RefreshCw
} from 'lucide-react'
import { useDocuments } from '../context/DocumentContext'

export const ComplianceChecker = ({ onNavigate }) => {
  const { documents, updateDocument } = useDocuments()
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [complianceResults, setComplianceResults] = useState(null)

  const complianceRules = [
    {
      ruleId: 'gdpr_data_retention',
      name: 'GDPR Data Retention',
      description: 'Document must specify data retention periods',
      standard: 'GDPR'
    },
    {
      ruleId: 'contract_termination',
      name: 'Contract Termination Clause',
      description: 'Service contracts must include termination procedures',
      standard: 'Contract Law'
    },
    {
      ruleId: 'payment_terms',
      name: 'Clear Payment Terms',
      description: 'Business documents must specify payment terms clearly',
      standard: 'Business Standards'
    },
    {
      ruleId: 'privacy_rights',
      name: 'Privacy Rights Disclosure',
      description: 'Privacy policies must disclose user rights under GDPR',
      standard: 'GDPR'
    }
  ]

  const simulateComplianceCheck = (document) => {
    const content = document.content.toLowerCase()
    const results = []

    // Simulate compliance checking logic
    complianceRules.forEach(rule => {
      let status = 'compliant'
      let message = 'Requirement met'

      switch (rule.ruleId) {
        case 'gdpr_data_retention':
          if (!content.includes('retention') && !content.includes('period')) {
            status = 'error'
            message = 'No data retention period specified'
          }
          break
        case 'contract_termination':
          if (document.templateType.includes('Contract') && !content.includes('termination')) {
            status = 'warning'
            message = 'Termination clause should be more explicit'
          }
          break
        case 'payment_terms':
          if (!content.includes('payment') && !content.includes('compensation')) {
            status = 'error'
            message = 'Payment terms not clearly specified'
          }
          break
        case 'privacy_rights':
          if (document.templateType.includes('Privacy') && !content.includes('right')) {
            status = 'warning'
            message = 'User rights could be more comprehensive'
          }
          break
      }

      results.push({
        ...rule,
        status,
        message
      })
    })

    return results
  }

  const handleScanDocument = async (document) => {
    setSelectedDocument(document)
    setIsScanning(true)
    
    // Simulate scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const results = simulateComplianceCheck(document)
    setComplianceResults(results)
    setIsScanning(false)

    // Update document compliance status based on results
    const hasErrors = results.some(r => r.status === 'error')
    const hasWarnings = results.some(r => r.status === 'warning')
    const overallStatus = hasErrors ? 'error' : hasWarnings ? 'warning' : 'compliant'
    
    updateDocument(document.documentId, { complianceStatus: overallStatus })
  }

  const getOverallComplianceStats = () => {
    const compliant = documents.filter(doc => doc.complianceStatus === 'compliant').length
    const warnings = documents.filter(doc => doc.complianceStatus === 'warning').length
    const errors = documents.filter(doc => doc.complianceStatus === 'error').length
    const total = documents.length

    return { compliant, warnings, errors, total }
  }

  const stats = getOverallComplianceStats()

  return (
    <div className="space-y-8 animate-fade-in">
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
          <h1 className="text-4xl font-bold text-white">Compliance Checker</h1>
          <p className="text-white/70 text-lg mt-2">Ensure your documents meet industry standards</p>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">{stats.compliant}</p>
          <p className="text-green-300 text-sm">Compliant</p>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">{stats.warnings}</p>
          <p className="text-yellow-300 text-sm">Need Review</p>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <XCircle className="w-6 h-6 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">{stats.errors}</p>
          <p className="text-red-300 text-sm">Non-Compliant</p>
        </Card>
        
        <Card className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
          <p className="text-blue-300 text-sm">Total Documents</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Document List */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">Documents</h2>
          <div className="space-y-4">
            {documents.length > 0 ? (
              documents.map((doc) => (
                <Card key={doc.documentId} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <FileText className="w-5 h-5 text-accent flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-white font-medium truncate">{doc.fileName}</h4>
                        <p className="text-white/70 text-sm">{doc.templateType}</p>
                      </div>
                      <ComplianceBadge status={doc.complianceStatus} />
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleScanDocument(doc)}
                      disabled={isScanning}
                      className="gap-2 ml-3"
                    >
                      <Scan className="w-4 h-4" />
                      Scan
                    </Button>
                  </div>
                </Card>
              ))
            ) : (
              <Card className="p-8 text-center">
                <Shield className="w-12 h-12 text-white/50 mx-auto mb-3" />
                <p className="text-white/70">No documents to check</p>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('generator')}
                  className="mt-3"
                >
                  Generate your first document
                </Button>
              </Card>
            )}
          </div>
        </div>

        {/* Compliance Results */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">
            {selectedDocument ? `Results: ${selectedDocument.fileName}` : 'Compliance Results'}
          </h2>
          
          {isScanning ? (
            <Card className="p-8 text-center">
              <div className="animate-spin w-12 h-12 border-4 border-white/20 border-t-accent rounded-full mx-auto mb-4" />
              <p className="text-white">Scanning document for compliance issues...</p>
            </Card>
          ) : complianceResults ? (
            <div className="space-y-4">
              {complianceResults.map((result) => (
                <Card key={result.ruleId} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {result.status === 'compliant' && <CheckCircle className="w-5 h-5 text-green-400" />}
                      {result.status === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
                      {result.status === 'error' && <XCircle className="w-5 h-5 text-red-400" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white font-medium">{result.name}</h4>
                        <span className="px-2 py-1 bg-white/10 rounded text-xs text-white/70">
                          {result.standard}
                        </span>
                      </div>
                      <p className="text-white/70 text-sm mb-2">{result.description}</p>
                      <p className={`text-sm ${
                        result.status === 'compliant' ? 'text-green-300' :
                        result.status === 'warning' ? 'text-yellow-300' : 'text-red-300'
                      }`}>
                        {result.message}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
              
              <Button 
                variant="outline" 
                onClick={() => handleScanDocument(selectedDocument)}
                className="w-full gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Re-scan Document
              </Button>
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Scan className="w-12 h-12 text-white/50 mx-auto mb-3" />
              <p className="text-white/70">Select a document to check compliance</p>
            </Card>
          )}
        </div>
      </div>

      {/* Compliance Rules Reference */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">Compliance Standards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {complianceRules.map((rule) => (
            <Card key={rule.ruleId} className="p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white font-medium">{rule.name}</h4>
                    <span className="px-2 py-1 bg-white/10 rounded text-xs text-white/70">
                      {rule.standard}
                    </span>
                  </div>
                  <p className="text-white/70 text-sm">{rule.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}