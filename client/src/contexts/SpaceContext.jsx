import { createContext, useContext, useState, useEffect } from 'react';

const SpaceContext = createContext(null);

// Mock spaces data
const initialSpaces = [
  {
    id: 'soc',
    name: 'SOC Documentation',
    key: 'SOC',
    description: 'Security Operations Center documentation and runbooks',
    icon: 'Security',
    color: '#dc2626',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
  },
  {
    id: 'devops',
    name: 'DevOps Runbooks',
    key: 'DEVOPS',
    description: 'Deployment procedures, CI/CD pipelines, and infrastructure guides',
    icon: 'Engineering',
    color: '#0693e3',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-19T16:45:00Z',
  },
  {
    id: 'kpi',
    name: 'KPI Dashboard',
    key: 'KPI',
    description: 'Key Performance Indicators and metrics documentation',
    icon: 'BarChart',
    color: '#059669',
    createdAt: '2024-01-12T11:30:00Z',
    updatedAt: '2024-01-18T09:15:00Z',
  },
  {
    id: 'customer-docs',
    name: 'Customer Documentation',
    key: 'CUST',
    description: 'Customer-facing documentation and guides',
    icon: 'People',
    color: '#7c3aed',
    createdAt: '2024-01-08T08:00:00Z',
    updatedAt: '2024-01-17T13:20:00Z',
  },
  {
    id: 'compliance',
    name: 'Compliance & Audit',
    key: 'COMP',
    description: 'Compliance documents, audit reports, and SLA tracking',
    icon: 'VerifiedUser',
    color: '#d97706',
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
  },
];

export const SpaceProvider = ({ children }) => {
  const [spaces, setSpaces] = useState([]);
  const [currentSpace, setCurrentSpace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load spaces - replace with API call
    const loadSpaces = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 300));
        setSpaces(initialSpaces);
      } finally {
        setLoading(false);
      }
    };
    loadSpaces();
  }, []);

  const createSpace = async (spaceData) => {
    const newSpace = {
      ...spaceData,
      id: spaceData.key.toLowerCase(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSpaces(prev => [...prev, newSpace]);
    return newSpace;
  };

  const updateSpace = async (spaceId, updates) => {
    setSpaces(prev => prev.map(space => 
      space.id === spaceId 
        ? { ...space, ...updates, updatedAt: new Date().toISOString() }
        : space
    ));
  };

  const deleteSpace = async (spaceId) => {
    setSpaces(prev => prev.filter(space => space.id !== spaceId));
  };

  const getSpaceById = (spaceId) => {
    return spaces.find(space => space.id === spaceId);
  };

  return (
    <SpaceContext.Provider value={{
      spaces,
      currentSpace,
      setCurrentSpace,
      loading,
      createSpace,
      updateSpace,
      deleteSpace,
      getSpaceById,
    }}>
      {children}
    </SpaceContext.Provider>
  );
};

export const useSpaces = () => {
  const context = useContext(SpaceContext);
  if (!context) {
    throw new Error('useSpaces must be used within a SpaceProvider');
  }
  return context;
};

export default SpaceContext;
