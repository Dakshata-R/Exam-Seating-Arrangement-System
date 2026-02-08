import React, { useState } from 'react';
import { format, parseISO, isToday } from 'date-fns';
import VenueDetailsPopup from './VenueDetailsPopup';

const VenueList = ({ venues, searchType, searchQuery }) => {
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [hoveredVenue, setHoveredVenue] = useState(null);

  const organizeVenuesByDate = () => {
    const todayGroup = {
      date: new Date().toISOString(),
      venues: []
    };
    
    const otherGroups = {};
    
    venues.forEach(venue => {
      const date = parseISO(venue.date);
      
      if (isToday(date)) {
        todayGroup.venues.push(venue);
      } else {
        const dateKey = format(date, 'yyyy-MM-dd');
        if (!otherGroups[dateKey]) {
          otherGroups[dateKey] = {
            date: venue.date,
            venues: []
          };
        }
        otherGroups[dateKey].venues.push(venue);
      }
    });

    todayGroup.venues.sort((a, b) => a.name.localeCompare(b.name));
    
    const otherGroupsArray = Object.entries(otherGroups)
      .sort(([dateA], [dateB]) => new Date(dateB) - new Date(dateA))
      .map(([dateKey, data]) => ({
        date: data.date,
        venues: data.venues.sort((a, b) => a.name.localeCompare(b.name))
      }));

    const result = [];
    if (todayGroup.venues.length > 0) {
      result.push(todayGroup);
    }
    
    return [...result, ...otherGroupsArray];
  };

  const groupedVenues = organizeVenuesByDate();

  const handleVenueClick = (venue) => {
    setSelectedVenue(venue);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setSelectedVenue(null);
  };

  const getDateDisplay = (dateString) => {
    const date = parseISO(dateString);
    
    if (isToday(date)) {
      return `Today, ${format(date, 'MMMM dd, yyyy')}`;
    }
    
    return format(date, 'MMMM dd, yyyy');
  };

  if (venues.length === 0) {
    return (
      <div style={styles.noResults}>
        <h3 style={styles.noResultsTitle}>
          {searchType === 'latest' 
            ? 'Latest Examination Venues'
            : `Search Results for ${searchType}: "${searchQuery}"`
          }
        </h3>
        <p style={styles.noResultsText}>
          No examination venues found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <>
      <div style={styles.container}>
        <h3 style={styles.title}>
          {searchType === 'latest' 
            ? 'Latest Examination Venues'
            : `Search Results for ${searchType}: "${searchQuery}"`
          }
        </h3>
        
        <div style={styles.venuesList}>
          {groupedVenues.map((group, groupIndex) => (
            <div key={groupIndex} style={styles.dateGroup}>
              <div style={styles.dateHeader}>
                {getDateDisplay(group.date)}
              </div>
              
              <div style={styles.venueItems}>
                {group.venues.map((venue, venueIndex) => {
                  const isHovered = hoveredVenue === venue.id;
                  
                  return (
                    <div 
                      key={venueIndex} 
                      style={isHovered ? { ...styles.venueItem, ...styles.venueItemHover } : styles.venueItem}
                      onClick={() => handleVenueClick(venue)}
                      onMouseEnter={() => setHoveredVenue(venue.id)}
                      onMouseLeave={() => setHoveredVenue(null)}
                    >
                      <div style={styles.venueInfo}>
                        <div style={styles.venueName}>
                          {venue.name}
                        </div>
                        <div style={styles.venueTime}>
                          {venue.startTime} - {venue.endTime}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showPopup && selectedVenue && (
        <VenueDetailsPopup
          venue={selectedVenue}
          onClose={handleClosePopup}
        />
      )}
    </>
  );
};

const styles = {
  container: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '24px',
  },
  title: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid var(--border-color)',
  },
  noResults: {
    textAlign: 'center',
    padding: '48px 24px',
  },
  noResultsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '12px',
  },
  noResultsText: {
    fontSize: '14px',
    color: 'var(--text-muted)',
    margin: '0',
  },
  venuesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  dateGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  dateHeader: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    padding: '8px 0',
  },
  venueItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  venueItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 16px',
    backgroundColor: 'var(--input-bg)',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginBottom: '4px',
  },
  venueItemHover: {
    backgroundColor: 'var(--bg-secondary)',
    transform: 'translateX(4px)',
  },
  venueInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  venueName: {
    fontSize: '15px',
    fontWeight: '500',
    color: 'var(--text-primary)',
  },
  venueTime: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
};

export default VenueList;