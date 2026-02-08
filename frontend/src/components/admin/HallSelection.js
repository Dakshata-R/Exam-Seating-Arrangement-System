import React, { useState, useEffect } from 'react';

const HallSelection = ({ formData, onClose, onConfirm }) => {
  const [selectedHalls, setSelectedHalls] = useState([]);
  const [totalSeats, setTotalSeats] = useState(0);
  const [requiredSeats] = useState(50);

  const availableHalls = [
    { id: 1, name: 'ME107', capacity: 50, status: 'available' },
    { id: 2, name: 'CS101', capacity: 60, status: 'available' },
    { id: 3, name: 'EC201', capacity: 40, status: 'available' },
    { id: 4, name: 'BT301', capacity: 55, status: 'available' },
    { id: 5, name: 'IT401', capacity: 45, status: 'available' },
  ];

  useEffect(() => {
    const seats = selectedHalls.reduce((total, hallId) => {
      const hall = availableHalls.find(h => h.id === hallId);
      return total + (hall ? hall.capacity : 0);
    }, 0);
    setTotalSeats(seats);
  }, [selectedHalls]);

  const toggleHall = (hallId) => {
    setSelectedHalls(prev => 
      prev.includes(hallId) 
        ? prev.filter(id => id !== hallId)
        : [...prev, hallId]
    );
  };

  const selectAll = () => {
    setSelectedHalls(availableHalls.map(hall => hall.id));
  };

  const clearAll = () => {
    setSelectedHalls([]);
  };

  const isSeatSufficient = () => {
    const seatsPerBench = parseInt(formData.seatingType);
    const actualCapacity = totalSeats * seatsPerBench;
    return actualCapacity >= requiredSeats;
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>Select Examination Halls</h3>
          <button onClick={onClose} style={styles.closeButton}>
            &times;
          </button>
        </div>

        <div style={styles.formInfo}>
          <div style={styles.seatsDisplay}>
            <div style={styles.seatsRow}>
              <div style={styles.seatsItem}>
                <span style={styles.seatsLabel}>Required Seats:</span>
                <span style={styles.seatsValue}>{requiredSeats}</span>
              </div>
              <div style={styles.seatsItem}>
                <span style={styles.seatsLabel}>Seating:</span>
                <span style={styles.seatsValue}>
                  {formData.seatingType === '1' ? '1 Student per Bench' : '2 Students per Bench'}
                </span>
              </div>
              <div style={styles.seatsItem}>
                <span style={styles.seatsLabel}>Selected Seats:</span>
                <span style={styles.seatsValue}>{totalSeats * parseInt(formData.seatingType)}</span>
              </div>
            </div>
          </div>
          
          <div style={{
            ...styles.seatStatus,
            backgroundColor: isSeatSufficient() ? 'var(--success-bg)' : 'var(--error-bg)',
            color: isSeatSufficient() ? 'var(--text-secondary)' : 'var(--text-secondary)',
            border: `1px solid ${isSeatSufficient() ? 'var(--success-text)' : 'var(--error-text)'}`
          }}>
            {isSeatSufficient() ? '✓ Seats are sufficient' : '✗ Seats are insufficient'}
          </div>
        </div>

        <div style={styles.selectionControls}>
          <button onClick={selectAll} style={styles.controlButton}>
            Select All
          </button>
          <button onClick={clearAll} style={{...styles.controlButton, ...styles.clearButton}}>
            Clear All
          </button>
        </div>

        <div style={styles.hallsContainer}>
          <div style={styles.hallsList}>
            {availableHalls.map((hall) => (
              <div 
                key={hall.id} 
                style={{
                  ...styles.hallRow,
                  backgroundColor: selectedHalls.includes(hall.id) 
                    ? 'var(--bg-secondary)' 
                    : 'var(--card-bg)'
                }}
              >
                <div style={styles.hallCellCheckbox}>
                  <input
                    type="checkbox"
                    checked={selectedHalls.includes(hall.id)}
                    onChange={() => toggleHall(hall.id)}
                    style={styles.checkbox}
                  />
                </div>
                <div style={styles.hallCellName}>
                  {hall.name}
                </div>
                <div style={styles.hallCellCapacity}>
                  {hall.capacity} benches
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.modalActions}>
          <button onClick={onClose} style={styles.cancelButton}>
            Cancel
          </button>
          <button 
            onClick={() => onConfirm(selectedHalls)} 
            style={isSeatSufficient() ? styles.confirmButton : { ...styles.confirmButton, ...styles.disabledButton }}
            disabled={!isSeatSufficient()}
          >
            Confirm Assignment
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modalContent: {
    backgroundColor: 'var(--card-bg)',
    borderRadius: '16px',
    padding: '32px',
    border: '1px solid var(--border-color)',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    width: '100%',
    maxWidth: '700px',
    maxHeight: '95vh',
    display: 'flex',
    flexDirection: 'column',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid var(--border-color)',
  },
  modalTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: 0,
  },
  closeButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '28px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: '4px 12px',
    borderRadius: '6px',
  },
  formInfo: {
    marginBottom: '24px',
    padding: '20px',
    backgroundColor: 'var(--input-bg)',
    borderRadius: '12px',
    border: '1px solid var(--border-color)',
  },
  seatsDisplay: {
    marginBottom: '16px',
  },
  seatsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '24px',
  },
  seatsItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    flex: 1,
    alignItems: 'center',
  },
  seatsLabel: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  seatsValue: {
    fontSize: '18px',
    color: 'var(--text-primary)',
    fontWeight: '600',
  },
  seatStatus: {
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    textAlign: 'center',
  },
  selectionControls: {
    display: 'flex',
    gap: '12px',
    marginBottom: '16px',
  },
  controlButton: {
    padding: '10px 20px',
    backgroundColor: 'var(--button-primary)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
  },
  clearButton: {
    backgroundColor: 'var(--input-bg)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border-color)',
  },
  hallsContainer: {
    flex: 1,
    overflowY: 'auto',
    marginBottom: '30px',
    borderRadius: '8px',
    border: '1px solid var(--border-color)',
  },
  hallsList: {
    display: 'flex',
    flexDirection: 'column',
  },
  hallRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 20px',
    borderBottom: '1px solid var(--border-color)',
    cursor: 'pointer',
  },
  hallCellCheckbox: {
    flex: '0 0 60px',
    display: 'flex',
    alignItems: 'center',
  },
  hallCellName: {
    flex: 1,
    fontSize: '15px',
    fontWeight: '500',
    color: 'var(--text-primary)',
  },
  hallCellCapacity: {
    flex: '0 0 120px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    textAlign: 'right',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    paddingTop: '20px',
    borderTop: '1px solid var(--border-color)',
  },
  cancelButton: {
    padding: '12px 24px',
    backgroundColor: 'var(--input-bg)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
  },
  confirmButton: {
    padding: '12px 24px',
    backgroundColor: 'var(--button-primary)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
  },
  disabledButton: {
    backgroundColor: 'var(--text-muted)',
    cursor: 'not-allowed',
    opacity: 0.6,
  },
};

export default HallSelection;