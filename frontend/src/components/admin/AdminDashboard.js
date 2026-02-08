import React, { useState } from 'react';
import AssignVenue from './AssignVenue';
import VenueManagement from './VenueManagement';
import SearchSection from '../student/SearchSection';
import VenueList from '../student/VenueList';
import { mockVenues } from '../../data/mockData.js';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchResults, setSearchResults] = useState([]);
  const [searchType, setSearchType] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (type, query) => {
    setSearchType(type);
    setSearchQuery(query);
    
    // Mock search logic
    const results = mockVenues.filter(venue => 
      venue.name.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  return (
    <div style={styles.container}>
      {/* Tab Navigation */}
      <div style={styles.tabContainer}>
        <div style={styles.tabContent}>
        <button
          onClick={() => setActiveTab('dashboard')}
          style={{
            ...styles.tabButton,
            ...(activeTab === 'dashboard' ? styles.activeTab : styles.inactiveTab)
          }}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('assign')}
          style={{
            ...styles.tabButton,
            ...(activeTab === 'assign' ? styles.activeTab : styles.inactiveTab)
          }}
        >
          Assign Venues
        </button>
        <button
          onClick={() => setActiveTab('manage')}
          style={{
            ...styles.tabButton,
            ...(activeTab === 'manage' ? styles.activeTab : styles.inactiveTab)
          }}
        >
          Manage Venues
        </button>
        </div>
      </div>

      {/* Content Sections */}
      <div style={styles.content}>
        {activeTab === 'dashboard' && (
          <div>
            <div style={styles.searchSection}>
              <SearchSection onSearch={handleSearch} />

              <VenueList 
                venues={searchResults.length > 0 ? searchResults : mockVenues}
                searchType={searchType}
                searchQuery={searchQuery}
              />

            </div>
          
          </div>
        )}

        {activeTab === 'assign' && (
          
            <AssignVenue />
         
        )}
        
        {activeTab === 'manage' && (
          
            <VenueManagement />
        
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  tabContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    paddingBottom: '15px',
    borderBottom: '1px solid var(--border-color)',
  },
  tabButton: {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    outline: 'none',
  },
  activeTab: {
    backgroundColor: 'var(--button-primary)',
    boxShadow: '0 2px 8px rgba(74, 108, 247, 0.3)',
  },
  inactiveTab: {
    backgroundColor: 'var(--button-secondary)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border-color)',
  },
  content: {
    marginTop: '20px',
  },
  tabContent: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow)',
  },
  searchSection: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow)',
    marginBottom: '24px',
  },
  venueListSection: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow)',
  }
};

export default AdminDashboard;