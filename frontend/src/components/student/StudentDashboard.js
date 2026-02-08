import React, { useState } from 'react';
import SearchSection from './SearchSection';
import VenueList from './VenueList';
import { mockVenues, mockSeatings } from '../../data/mockData';

const StudentDashboard = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchType, setSearchType] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (type, query) => {
    setSearchType(type);
    setSearchQuery(query);
    
    let results = [];
    
    switch (type) {
      case 'regno':
        results = mockSeatings.filter(seat => 
          seat.student.regno.toLowerCase().includes(query.toLowerCase())
        );
        break;
      case 'venue':
        results = mockSeatings.filter(seat => 
          seat.venue.name.toLowerCase().includes(query.toLowerCase())
        );
        break;
      case 'course':
        results = mockSeatings.filter(seat => 
          seat.course.toLowerCase().includes(query.toLowerCase())
        );
        break;
      default:
        results = mockVenues;
    }
    
    setSearchResults(results);
  };

  return (
    <div>
      <SearchSection onSearch={handleSearch} />
      <VenueList 
        venues={searchResults.length > 0 ? searchResults : mockVenues}
        searchType={searchType}
        searchQuery={searchQuery}
      />
    </div>
  );
};

export default StudentDashboard;