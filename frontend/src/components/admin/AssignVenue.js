import React, { useState, useEffect } from 'react';
import { isToday, isAfter } from 'date-fns';
import HallSelection from './HallSelection';

const AssignVenue = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    startTime: '',
    endTime: '',
    seatingType: '1',
    course: ''
  });
  const [fileUploaded, setFileUploaded] = useState(false);
  const [errors, setErrors] = useState({});
  const [minDate, setMinDate] = useState('');

  // Set minimum date to today
  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    setMinDate(`${year}-${month}-${day}`);
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['.csv', '.xlsx', '.xls'];
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      
      if (!validTypes.includes(fileExtension)) {
        setErrors({...errors, file: 'Please upload a CSV or Excel file'});
        setFileUploaded(false);
        return;
      }
      
      // Mock file processing
      setFileUploaded(true);
      setErrors({...errors, file: null});
    } else {
      setFileUploaded(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Validate date is today or future
    if (formData.date) {
      const selectedDate = new Date(formData.date);
      if (!isToday(selectedDate) && !isAfter(selectedDate, new Date())) {
        newErrors.date = 'Date must be today or a future date';
      }
    }
    
    // Validate start time is before end time
    if (formData.startTime && formData.endTime) {
      if (formData.startTime >= formData.endTime) {
        newErrors.time = 'Start time must be before end time';
      }
    }
    
    // Validate file is uploaded
    if (!fileUploaded) {
      newErrors.file = 'Please upload student list file';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setShowPopup(true);
    }
  };

  const handleConfirmAssignment = (selectedHalls) => {
    // Mock assignment confirmation
    alert(`Assigned ${selectedHalls.length} halls for ${formData.course} on ${formData.date}`);
    setShowPopup(false);
    setFormData({
      date: '',
      startTime: '',
      endTime: '',
      seatingType: '1',
      course: ''
    });
    setFileUploaded(false);
    setErrors({});
  };

  const getTodayDateDisplay = () => {
    const today = new Date();
    return today.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Assign Examination Venues</h3>
      
      <form onSubmit={handleSubmit}>
        <div style={styles.formGrid}>
          {/* File Upload Section - REQUIRED */}
          <div style={styles.formGroup}>
            <div style={styles.labelContainer}>
              <label style={styles.label}>
                Upload Student List (CSV/Excel)
                <span style={styles.requiredDot}>*</span>
              </label>
              <small style={styles.fileFormat}>
                Format: Student Name, Registration Number, Subject Name
              </small>
            </div>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              style={styles.input}
              required
            />
            {errors.file && <div style={styles.error}>{errors.file}</div>}
            {fileUploaded && (
              <div style={styles.successMessage}>
                ✓ File uploaded successfully
              </div>
            )}
          </div>

          {/* Course Input - REQUIRED */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Course Name with Id
              <span style={styles.requiredDot}>*</span>
            </label>
            <input
              type="text"
              value={formData.course}
              onChange={(e) => setFormData({...formData, course: e.target.value})}
              style={styles.input}
              required
              placeholder="Enter course name"
            />
          </div>

          {/* Date Input - REQUIRED */}
          <div style={styles.formGroup}>
            <div style={styles.labelContainer}>
              <label style={styles.label}>
                Date of Exam
                <span style={styles.requiredDot}>*</span>
              </label>
              <small style={styles.dateHint}>
                Today is: {getTodayDateDisplay()}
              </small>
            </div>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              style={styles.input}
              min={minDate}
              required
            />
            {errors.date && <div style={styles.error}>{errors.date}</div>}
          </div>

          {/* Time Slot Input - REQUIRED */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Time Slot
              <span style={styles.requiredDot}>*</span>
            </label>
            <div style={styles.timeContainer}>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                style={styles.timeInput}
                required
              />
              <span style={styles.timeSeparator}>to</span>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                style={styles.timeInput}
                required
              />
            </div>
            {errors.time && <div style={styles.error}>{errors.time}</div>}
          </div>

          {/* Seating Arrangement - REQUIRED */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Seating Arrangement
              <span style={styles.requiredDot}>*</span>
            </label>
            <select
              value={formData.seatingType}
              onChange={(e) => setFormData({...formData, seatingType: e.target.value})}
              style={styles.input}
              required
            >
              <option value="1">1 Student per Bench</option>
              <option value="2">2 Students per Bench</option>
            </select>
          </div>
        </div>

        <button type="submit" style={styles.submitButton}>
          Select Halls
        </button>
      </form>

      {showPopup && (
        <HallSelection
          formData={formData}
          onClose={() => setShowPopup(false)}
          onConfirm={handleConfirmAssignment}
        />
      )}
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
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
    marginBottom: '30px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  labelContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  requiredDot: {
    color: '#dc2626',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  fileFormat: {
    fontSize: '12px',
    color: '#dc2626',
    fontWeight: '500',
  },
  input: {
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
  dateInfo: {
    marginTop: '-4px',
  },
  dateHint: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    fontStyle: 'italic',
  },
  timeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  timeInput: {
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
  timeSeparator: {
    color: 'var(--text-muted)',
    fontSize: '14px',
    fontWeight: '500',
  },
  error: {
    fontSize: '12px',
    color: 'var(--error-text)',
    marginTop: '4px',
  },
  successMessage: {
    fontSize: '12px',
    color: 'var(--success-text)',
    fontWeight: '500',
    marginTop: '4px',
  },
  submitButton: {
    width: '100%',
    padding: '14px',
    backgroundColor: 'var(--button-primary)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
};

export default AssignVenue;