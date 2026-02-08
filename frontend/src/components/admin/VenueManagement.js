import React, { useState } from 'react';

const VenueManagement = () => {
  const [venues, setVenues] = useState([
    { id: 1, name: 'Main Hall A', rows: 10, columns: 5, capacity: 100 },
    { id: 2, name: 'Block B Hall', rows: 6, columns: 4, capacity: 48 },
    { id: 3, name: 'Science Auditorium', rows: 15, columns: 8, capacity: 240 }
  ]);
  
  const [newVenue, setNewVenue] = useState({ 
    name: '', 
    rows: '', 
    columns: '' 
  });

  const calculateCapacity = (rows, columns) => {
    return rows * columns * 2;
  };

  const handleAddVenue = (e) => {
    e.preventDefault();
    if (newVenue.name && newVenue.rows && newVenue.columns) {
      const rows = parseInt(newVenue.rows);
      const columns = parseInt(newVenue.columns);
      const capacity = calculateCapacity(rows, columns);
      
      const venue = {
        id: Date.now(),
        name: newVenue.name,
        rows: rows,
        columns: columns,
        capacity: capacity
      };
      setVenues([...venues, venue]);
      setNewVenue({ name: '', rows: '', columns: '' });
    }
  };

  const handleDeleteVenue = (id) => {
    setVenues(venues.filter(venue => venue.id !== id));
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Manage Examination Venues</h3>

      <div style={styles.addVenueSection}>
        <h4 style={styles.sectionTitle}>Add New Venue</h4>
        <form onSubmit={handleAddVenue} style={styles.addForm}>
          <input
            type="text"
            placeholder="Venue Name"
            value={newVenue.name}
            onChange={(e) => setNewVenue({...newVenue, name: e.target.value})}
            style={styles.input}
            required
          />
          <input
            type="number"
            placeholder="Number of Rows"
            value={newVenue.rows}
            onChange={(e) => setNewVenue({...newVenue, rows: e.target.value})}
            style={styles.input}
            required
            min="1"
          />
          <input
            type="number"
            placeholder="Number of Columns"
            value={newVenue.columns}
            onChange={(e) => setNewVenue({...newVenue, columns: e.target.value})}
            style={styles.input}
            required
            min="1"
          />
          <div style={styles.capacityPreview}>
            <span style={styles.capacityLabel}>Capacity: </span>
            <span style={styles.capacityValue}>
              {newVenue.rows && newVenue.columns 
                ? calculateCapacity(parseInt(newVenue.rows), parseInt(newVenue.columns))
                : '0'}
              <small style={styles.capacityHint}> students (2 per bench)</small>
            </span>
          </div>
          <button type="submit" style={styles.addButton}>
            Add Venue
          </button>
        </form>
      </div>

      <div style={styles.existingSection}>
        <h4 style={styles.sectionTitle}>Existing Venues</h4>
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.tableHeader}>Venue Name</th>
                <th style={styles.tableHeader}>Rows</th>
                <th style={styles.tableHeader}>Columns</th>
                <th style={styles.tableHeader}>Capacity</th>
                <th style={styles.tableHeader}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {venues.map((venue) => (
                <tr key={venue.id} style={styles.tableRow}>
                  <td style={styles.tableCell}>{venue.name}</td>
                  <td style={styles.tableCell}>{venue.rows}</td>
                  <td style={styles.tableCell}>{venue.columns}</td>
                  <td style={styles.tableCell}>
                    {venue.capacity} students
                  </td>
                  <td style={styles.tableCell}>
                    <button 
                      onClick={() => handleDeleteVenue(venue.id)}
                      style={styles.deleteButton}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '12px',
    padding: '32px',
    border: '1px solid var(--border-color)',
    boxShadow: 'var(--shadow)',
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '30px',
    paddingBottom: '16px',
    borderBottom: '1px solid var(--border-color)',
  },
  addVenueSection: {
    marginBottom: '40px',
  },
  existingSection: {},
  sectionTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '20px',
  },
  addForm: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr auto',
    gap: '12px',
    alignItems: 'center',
  },
  input: {
    padding: '12px 16px',
    backgroundColor: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '14px',
    color: 'var(--text-primary)',
    outline: 'none',
    boxSizing: 'border-box',
  },
  capacityPreview: {
    padding: '12px 16px',
    backgroundColor: 'var(--input-bg)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '14px',
  },
  capacityLabel: {
    color: 'var(--text-secondary)',
    fontWeight: '500',
  },
  capacityValue: {
    color: 'var(--text-primary)',
    fontWeight: '600',
  },
  capacityHint: {
    color: 'var(--text-muted)',
    marginLeft: '4px',
    fontWeight: '400',
  },
  addButton: {
    padding: '12px 24px',
    backgroundColor: 'var(--button-primary)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    height: '44px',
  },
  tableContainer: {
    overflowX: 'auto',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '600px',
  },
  tableHeader: {
    padding: '16px',
    textAlign: 'left',
    fontWeight: '600',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    backgroundColor: 'var(--input-bg)',
    borderBottom: '1px solid var(--border-color)',
  },
  tableRow: {
    borderBottom: '1px solid var(--border-color)',
  },
  tableCell: {
    padding: '16px',
    fontSize: '14px',
    color: 'var(--text-primary)',
  },
  deleteButton: {
    padding: '8px 16px',
    backgroundColor: 'var(--error-bg)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--error-text)',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
  },
};

export default VenueManagement;