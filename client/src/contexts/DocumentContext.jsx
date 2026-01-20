import { createContext, useContext, useState, useEffect } from 'react';

const DocumentContext = createContext(null);

// Document types
export const DOCUMENT_TYPES = {
  AUDIT: 'audit',
  BACKUP: 'backup',
  SLA: 'sla',
  COMPLIANCE: 'compliance',
  REPORT: 'report',
  POLICY: 'policy',
  OTHER: 'other',
};

// Mock documents data
const initialDocuments = [
  {
    id: 'doc-1',
    name: 'Q4 2024 Audit Report.pdf',
    type: DOCUMENT_TYPES.AUDIT,
    size: 2456789,
    mimeType: 'application/pdf',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-15T10:00:00Z',
    description: 'Quarterly audit report for Q4 2024',
    tags: ['audit', 'q4', '2024'],
    spaceId: 'compliance',
  },
  {
    id: 'doc-2',
    name: 'Backup Verification Report - Jan 2024.xlsx',
    type: DOCUMENT_TYPES.BACKUP,
    size: 1234567,
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-18T09:30:00Z',
    description: 'Monthly backup verification report',
    tags: ['backup', 'january', '2024'],
    spaceId: 'compliance',
  },
  {
    id: 'doc-3',
    name: 'SLA Agreement - Customer A.pdf',
    type: DOCUMENT_TYPES.SLA,
    size: 567890,
    mimeType: 'application/pdf',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-10T14:00:00Z',
    description: 'Service Level Agreement for Customer A',
    tags: ['sla', 'customer-a', 'agreement'],
    spaceId: 'compliance',
  },
  {
    id: 'doc-4',
    name: 'Compliance Checklist 2024.docx',
    type: DOCUMENT_TYPES.COMPLIANCE,
    size: 345678,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-05T11:00:00Z',
    description: 'Annual compliance checklist',
    tags: ['compliance', 'checklist', '2024'],
    spaceId: 'compliance',
  },
  {
    id: 'doc-5',
    name: 'Monthly Performance Report - Dec 2023.pdf',
    type: DOCUMENT_TYPES.REPORT,
    size: 1789012,
    mimeType: 'application/pdf',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-02T16:00:00Z',
    description: 'December 2023 performance metrics report',
    tags: ['report', 'performance', 'december', '2023'],
    spaceId: 'kpi',
  },
  {
    id: 'doc-6',
    name: 'Security Policy v2.1.pdf',
    type: DOCUMENT_TYPES.POLICY,
    size: 890123,
    mimeType: 'application/pdf',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-08T13:00:00Z',
    description: 'Updated security policy document',
    tags: ['policy', 'security', 'v2.1'],
    spaceId: 'soc',
  },
  {
    id: 'doc-7',
    name: 'Backup Schedule - Production.xlsx',
    type: DOCUMENT_TYPES.BACKUP,
    size: 234567,
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-12T10:30:00Z',
    description: 'Production environment backup schedule',
    tags: ['backup', 'schedule', 'production'],
    spaceId: 'devops',
  },
  {
    id: 'doc-8',
    name: 'SLA Performance Metrics - Q4.pdf',
    type: DOCUMENT_TYPES.SLA,
    size: 1456789,
    mimeType: 'application/pdf',
    uploadedBy: 'admin',
    uploadedAt: '2024-01-16T15:00:00Z',
    description: 'Q4 SLA performance metrics and analysis',
    tags: ['sla', 'metrics', 'q4'],
    spaceId: 'kpi',
  },
];

export const DocumentProvider = ({ children }) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load documents - replace with API call
    const loadDocuments = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 300));
        setDocuments(initialDocuments);
      } finally {
        setLoading(false);
      }
    };
    loadDocuments();
  }, []);

  const getDocumentsByType = (type) => {
    return documents.filter(doc => doc.type === type);
  };

  const getDocumentsBySpace = (spaceId) => {
    return documents.filter(doc => doc.spaceId === spaceId);
  };

  const getDocumentById = (docId) => {
    return documents.find(doc => doc.id === docId);
  };

  const uploadDocument = async (file, metadata) => {
    const newDoc = {
      id: `doc-${Date.now()}`,
      name: file.name,
      size: file.size,
      mimeType: file.type,
      uploadedBy: 'admin',
      uploadedAt: new Date().toISOString(),
      ...metadata,
    };
    setDocuments(prev => [...prev, newDoc]);
    return newDoc;
  };

  const deleteDocument = async (docId) => {
    setDocuments(prev => prev.filter(doc => doc.id !== docId));
  };

  const updateDocument = async (docId, updates) => {
    setDocuments(prev => prev.map(doc => 
      doc.id === docId ? { ...doc, ...updates } : doc
    ));
  };

  const searchDocuments = (query) => {
    const lowerQuery = query.toLowerCase();
    return documents.filter(doc => 
      doc.name.toLowerCase().includes(lowerQuery) ||
      doc.description?.toLowerCase().includes(lowerQuery) ||
      doc.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  };

  const getDocumentStats = () => {
    return {
      total: documents.length,
      byType: Object.values(DOCUMENT_TYPES).reduce((acc, type) => {
        acc[type] = documents.filter(d => d.type === type).length;
        return acc;
      }, {}),
      totalSize: documents.reduce((sum, doc) => sum + doc.size, 0),
    };
  };

  return (
    <DocumentContext.Provider value={{
      documents,
      loading,
      getDocumentsByType,
      getDocumentsBySpace,
      getDocumentById,
      uploadDocument,
      deleteDocument,
      updateDocument,
      searchDocuments,
      getDocumentStats,
      DOCUMENT_TYPES,
    }}>
      {children}
    </DocumentContext.Provider>
  );
};

export const useDocuments = () => {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider');
  }
  return context;
};

export default DocumentContext;
