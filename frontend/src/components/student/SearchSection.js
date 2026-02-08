import React, { useState } from 'react';

const SearchSection = ({ onSearch }) => {
  const [searchType, setSearchType] = useState('latest');
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = () => {
    onSearch(searchType, searchValue);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={styles.searchSection}>
      <div style={styles.searchControls}>
        <div style={styles.searchTypeTabs}>
          <button
            onClick={() => {
              setSearchType('latest');
              onSearch('latest', '');
              setSearchValue('');
            }}
            style={searchType === 'latest' ? { ...styles.tabButton, ...styles.tabButtonActive } : styles.tabButton}
          >
            Latest Venues
          </button>
          
          <button
            onClick={() => {
              setSearchType('regno');
              setSearchValue('');
            }}
            style={searchType === 'regno' ? { ...styles.tabButton, ...styles.tabButtonActive } : styles.tabButton}
          >
            Search By Register Number
          </button>
          
          <button
            onClick={() => {
              setSearchType('venue');
              setSearchValue('');
            }}
            style={searchType === 'venue' ? { ...styles.tabButton, ...styles.tabButtonActive } : styles.tabButton}
          >
            Search By Venue
          </button>
          
          <button
            onClick={() => {
              setSearchType('course');
              setSearchValue('');
            }}
            style={searchType === 'course' ? { ...styles.tabButton, ...styles.tabButtonActive } : styles.tabButton}
          >
            Search By Course
          </button>
        </div>

        {searchType !== 'latest' && (
          <div style={styles.specificSearch}>
            <input
              type="text"
              placeholder={`Enter ${searchType === 'regno' ? 'Registration Number' : searchType === 'venue' ? 'Venue Name' : 'Course Name'}`}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyPress={handleKeyPress}
              style={styles.specificInput}
            />
            <button onClick={handleSearch} style={styles.searchButton}>
              Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  searchSection: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '24px',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow)',
    marginBottom: '24px',
  },
  searchControls: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  searchTypeTabs: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '8px',
    flexWrap: 'wrap',
  },
  tabButton: {
    flex: 1,
    padding: '12px 16px',
    backgroundColor: 'var(--input-bg)',
    color: 'var(--text-secondary)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    minWidth: '0',
  },
  tabButtonActive: {
    backgroundColor: 'var(--button-primary)',
    color: 'var(--text-primary)',
  },
  specificSearch: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
  },
  specificInput: {
    flex: 1,
    padding: '12px 16px',
    backgroundColor: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '14px',
    color: 'var(--text-primary)',
    transition: 'all 0.2s ease',
    outline: 'none',
    boxSizing: 'border-box',
  },
  searchButton: {
    padding: '12px 24px',
    backgroundColor: 'var(--button-primary)',
    color: 'var(--text-primary)',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s ease',
  },
};

export default SearchSection;