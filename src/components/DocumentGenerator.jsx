import React, { useState } from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { Input } from './Input'
import { Textarea } from './Textarea'
import { ArrowLeft, Wand2, FileText, Download, Send } from 'lucide-react'
import { useDocuments } from '../context/DocumentContext'
import { useUser } from '../context/UserContext'

export const DocumentGenerator = ({ onNavigate }) => {
  const { templates, addDocument } = useDocuments()
  const { user } = useUser()
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [formData, setFormData] = useState({})
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [fileName, setFileName] = useState('')

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template)
    setFormData({})
    setGeneratedContent('')
    setFileName('')
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const simulateAIGeneration = (template, data) => {
    // Simulate AI document generation
    const templates = {
      contract_1: `
# SERVICE AGREEMENT

**Client:** ${data.clientName || '[Client Name]'}
**Service Provider:** ${user.name}
**Date:** ${new Date().toLocaleDateString()}

## 1. SERVICE DESCRIPTION
${data.serviceDescription || '[Service Description]'}

## 2. DURATION
This agreement shall commence on the date signed and continue for ${data.duration || '[Duration]'}.

## 3. PAYMENT TERMS
Total compensation: ${data.payment || '[Payment Amount]'}
Payment schedule: Net 30 days from invoice date.

## 4. RESPONSIBILITIES
- Service Provider will deliver services as described
- Client will provide necessary information and feedback
- Both parties will maintain professional communication

## 5. TERMINATION
Either party may terminate this agreement with 30 days written notice.

**Signatures:**
Service Provider: _________________
Client: _________________
Date: _________________
      `,
      proposal_1: `
# PROJECT PROPOSAL

**Project:** ${data.projectName || '[Project Name]'}
**Prepared for:** [Client Name]
**Prepared by:** ${user.name}
**Date:** ${new Date().toLocaleDateString()}

## PROJECT OVERVIEW
We are excited to present this proposal for ${data.projectName || '[Project Name]'}.

## BUDGET
Total Project Cost: ${data.budget || '[Budget Amount]'}

## TIMELINE
Project Duration: ${data.timeline || '[Timeline]'}

## DELIVERABLES
${data.deliverables || '[List of deliverables]'}

## NEXT STEPS
Upon approval, we will begin work immediately and deliver exceptional results.

Thank you for considering our proposal.
      `,
      policy_1: `
# PRIVACY POLICY

**Company:** ${data.companyName || '[Company Name]'}
**Last Updated:** ${new Date().toLocaleDateString()}

## 1. INFORMATION WE COLLECT
We collect the following types of information:
${data.dataTypes || '[Types of data collected]'}

## 2. HOW WE USE YOUR INFORMATION
Your information is used to provide and improve our services.

## 3. DATA RETENTION
We retain your data for ${data.retentionPeriod || '[Retention Period]'}.

## 4. YOUR RIGHTS
Under GDPR, you have the right to:
- Access your personal data
- Correct inaccurate data
- Delete your data
- Object to processing

## 5. CONTACT US
For privacy-related questions, contact us at:
${data.contactInfo || '[Contact Information]'}

This policy complies with GDPR requirements.
      `
    }
    
    return templates[template.templateId] || 'Generated document content...'
  }

  const handleGenerate = async () => {
    if (!selectedTemplate) return
    
    setIsGenerating(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const content = simulateAIGeneration(selectedTemplate, formData)
    setGeneratedContent(content)
    setFileName(`${selectedTemplate.name}_${Date.now()}`)
    setIsGenerating(false)
  }

  const handleSave = () => {
    if (!generatedContent || !fileName) return
    
    const document = addDocument({
      fileName: fileName,
      templateType: selectedTemplate.name,
      content: generatedContent,
      userId: user.userId,
      complianceStatus: selectedTemplate.templateId.includes('policy') ? 'compliant' : 'warning'
    })
    
    // Navigate to document hub to show the saved document
    onNavigate('hub')
  }

  if (!selectedTemplate) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('dashboard')}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div>
            <h1 className="text-4xl font-bold text-white">AI Document Generator</h1>
            <p className="text-white/70 text-lg mt-2">Select a template to get started</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => (
            <Card 
              key={template.templateId} 
              hover
              onClick={() => handleTemplateSelect(template)}
              className="p-6 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{template.name}</h3>
                <p className="text-white/70 text-sm mb-4">{template.description}</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {template.fields.slice(0, 3).map(field => (
                    <span 
                      key={field}
                      className="px-2 py-1 bg-white/10 rounded text-white/80 text-xs"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          onClick={() => setSelectedTemplate(null)}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Templates
        </Button>
        <div>
          <h1 className="text-4xl font-bold text-white">{selectedTemplate.name}</h1>
          <p className="text-white/70 text-lg mt-2">{selectedTemplate.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form */}
        <Card className="space-y-6">
          <h2 className="text-2xl font-semibold text-white">Document Details</h2>
          
          {selectedTemplate.fields.map((field, index) => (
            <div key={field}>
              {field === 'serviceDescription' || field === 'deliverables' ? (
                <Textarea
                  label={field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')}
                  placeholder={`Enter ${field.toLowerCase()}`}
                  value={formData[field] || ''}
                  onChange={(e) => handleInputChange(field, e.target.value)}
                  rows={3}
                />
              ) : (
                <Input
                  label={field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')}
                  placeholder={`Enter ${field.toLowerCase()}`}
                  value={formData[field] || ''}
                  onChange={(e) => handleInputChange(field, e.target.value)}
                />
              )}
            </div>
          ))}

          <Button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full gap-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                Generate Document
              </>
            )}
          </Button>
        </Card>

        {/* Preview */}
        <Card className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Preview</h2>
            {generatedContent && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
                <Button onClick={handleSave} size="sm" className="gap-2">
                  <Send className="w-4 h-4" />
                  Save to Hub
                </Button>
              </div>
            )}
          </div>

          {generatedContent ? (
            <div className="space-y-4">
              <Input
                label="File Name"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="Enter document name"
              />
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="text-white/90 text-sm whitespace-pre-wrap font-mono">
                  {generatedContent}
                </pre>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-white/50">
              <FileText className="w-16 h-16 mb-4" />
              <p className="text-lg">Your generated document will appear here</p>
              <p className="text-sm">Fill in the form and click generate to start</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}