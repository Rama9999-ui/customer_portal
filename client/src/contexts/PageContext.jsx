import { createContext, useContext, useState, useEffect } from 'react';

const PageContext = createContext(null);

// Mock pages data
const initialPages = [
  {
    id: 'page-1',
    spaceId: 'soc',
    title: 'Incident Response Playbook',
    content: '<h2>Incident Response Playbook</h2><p>This document outlines our standard incident response procedures...</p>',
    parentId: null,
    author: 'admin',
    labels: ['security', 'incident', 'playbook'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    version: 3,
  },
  {
    id: 'page-2',
    spaceId: 'soc',
    title: 'Security Alert Procedures',
    content: '<h2>Security Alert Procedures</h2><p>How to handle security alerts from various sources...</p>',
    parentId: 'page-1',
    author: 'admin',
    labels: ['security', 'alerts'],
    createdAt: '2024-01-16T09:00:00Z',
    updatedAt: '2024-01-19T11:20:00Z',
    version: 2,
  },
  {
    id: 'page-3',
    spaceId: 'devops',
    title: 'Deployment Guide',
    content: '<h2>Deployment Guide</h2><p>Step-by-step guide for deploying applications to production...</p>',
    parentId: null,
    author: 'admin',
    labels: ['deployment', 'ci-cd'],
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-18T16:00:00Z',
    version: 5,
  },
  {
    id: 'page-4',
    spaceId: 'devops',
    title: 'Kubernetes Operations',
    content: '<h2>Kubernetes Operations</h2><p>Managing Kubernetes clusters and workloads...</p>',
    parentId: 'page-3',
    author: 'admin',
    labels: ['kubernetes', 'infrastructure'],
    createdAt: '2024-01-11T14:00:00Z',
    updatedAt: '2024-01-17T10:30:00Z',
    version: 4,
  },
  {
    id: 'page-5',
    spaceId: 'kpi',
    title: 'Monthly KPI Report Template',
    content: '<h2>Monthly KPI Report</h2><p>Template for monthly KPI reporting...</p>',
    parentId: null,
    author: 'admin',
    labels: ['kpi', 'template', 'reporting'],
    createdAt: '2024-01-12T11:30:00Z',
    updatedAt: '2024-01-20T09:00:00Z',
    version: 2,
  },
  {
    id: 'page-6',
    spaceId: 'compliance',
    title: 'SLA Documentation',
    content: '<h2>SLA Documentation</h2><p>Service Level Agreement details and tracking...</p>',
    parentId: null,
    author: 'admin',
    labels: ['sla', 'compliance'],
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
    version: 3,
  },
];

export const PageProvider = ({ children }) => {
  const [pages, setPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load pages - replace with API call
    const loadPages = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 300));
        setPages(initialPages);
      } finally {
        setLoading(false);
      }
    };
    loadPages();
  }, []);

  const getPagesBySpace = (spaceId) => {
    return pages.filter(page => page.spaceId === spaceId);
  };

  const getPageById = (pageId) => {
    return pages.find(page => page.id === pageId);
  };

  const getChildPages = (parentId) => {
    return pages.filter(page => page.parentId === parentId);
  };

  const getRootPages = (spaceId) => {
    return pages.filter(page => page.spaceId === spaceId && !page.parentId);
  };

  const createPage = async (pageData) => {
    const newPage = {
      ...pageData,
      id: `page-${Date.now()}`,
      author: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
      labels: pageData.labels || [],
    };
    setPages(prev => [...prev, newPage]);
    return newPage;
  };

  const updatePage = async (pageId, updates) => {
    setPages(prev => prev.map(page => 
      page.id === pageId 
        ? { 
            ...page, 
            ...updates, 
            updatedAt: new Date().toISOString(),
            version: page.version + 1,
          }
        : page
    ));
  };

  const deletePage = async (pageId) => {
    // Also delete child pages
    const deleteRecursive = (id) => {
      const children = pages.filter(p => p.parentId === id);
      children.forEach(child => deleteRecursive(child.id));
      setPages(prev => prev.filter(page => page.id !== id));
    };
    deleteRecursive(pageId);
  };

  const searchPages = (query) => {
    const lowerQuery = query.toLowerCase();
    return pages.filter(page => 
      page.title.toLowerCase().includes(lowerQuery) ||
      page.content.toLowerCase().includes(lowerQuery) ||
      page.labels.some(label => label.toLowerCase().includes(lowerQuery))
    );
  };

  const getRecentPages = (limit = 10) => {
    return [...pages]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, limit);
  };

  return (
    <PageContext.Provider value={{
      pages,
      currentPage,
      setCurrentPage,
      loading,
      getPagesBySpace,
      getPageById,
      getChildPages,
      getRootPages,
      createPage,
      updatePage,
      deletePage,
      searchPages,
      getRecentPages,
    }}>
      {children}
    </PageContext.Provider>
  );
};

export const usePages = () => {
  const context = useContext(PageContext);
  if (!context) {
    throw new Error('usePages must be used within a PageProvider');
  }
  return context;
};

export default PageContext;
