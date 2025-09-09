import React, { createContext, useContext, useState, useEffect } from 'react'

const DocumentContext = createContext()

export const useDocuments = () => {
  const context = useContext(DocumentContext)
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider')
  }
  return context
}

export const DocumentProvider = ({ children }) => {
  const [documents, setDocuments] = useState([])
  const [templates, setTemplates] = useState([
    {
      templateId: 'contract_1',
      name: 'Service Contract',
      description: 'Professional service agreement template',
      fields: ['clientName', 'serviceDescription', 'duration', 'payment'],
      aiPrompt: 'Generate a professional service contract with the provided details'
    },
    {
      templateId: 'proposal_1', 
      name: 'Project Proposal',
      description: 'Business project proposal template',
      fields: ['projectName', 'budget', 'timeline', 'deliverables'],
      aiPrompt: 'Create a compelling project proposal with the given specifications'
    },
    {
      templateId: 'policy_1',
      name: 'Privacy Policy',
      description: 'GDPR compliant privacy policy template',
      fields: ['companyName', 'dataTypes', 'retentionPeriod', 'contactInfo'],
      aiPrompt: 'Generate a GDPR compliant privacy policy for the specified company'
    }
  ])

  // Load documents from localStorage on mount
  useEffect(() => {
    const savedDocuments = localStorage.getItem('docugenius_documents')
    if (savedDocuments) {
      setDocuments(JSON.parse(savedDocuments))
    }
  }, [])

  // Save documents to localStorage when documents change
  useEffect(() => {
    localStorage.setItem('docugenius_documents', JSON.stringify(documents))
  }, [documents])

  const addDocument = (document) => {
    const newDocument = {
      ...document,
      documentId: `doc_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      versionHistory: [{
        version: 1,
        content: document.content,
        timestamp: new Date().toISOString()
      }]
    }
    setDocuments(prev => [newDocument, ...prev])
    return newDocument
  }

  const updateDocument = (documentId, updates) => {
    setDocuments(prev => prev.map(doc => {
      if (doc.documentId === documentId) {
        const updatedDoc = {
          ...doc,
          ...updates,
          updatedAt: new Date().toISOString(),
          versionHistory: [
            ...doc.versionHistory,
            {
              version: doc.versionHistory.length + 1,
              content: updates.content || doc.content,
              timestamp: new Date().toISOString()
            }
          ]
        }
        return updatedDoc
      }
      return doc
    }))
  }

  const deleteDocument = (documentId) => {
    setDocuments(prev => prev.filter(doc => doc.documentId !== documentId))
  }

  return (
    <DocumentContext.Provider value={{
      documents,
      templates,
      addDocument,
      updateDocument,
      deleteDocument
    }}>
      {children}
    </DocumentContext.Provider>
  )
}