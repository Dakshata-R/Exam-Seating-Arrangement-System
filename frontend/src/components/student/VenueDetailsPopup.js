import React from "react";
import { FiX, FiDownload, FiPrinter } from 'react-icons/fi';

const VenueDetailsPopup = ({ venue, onClose }) => {
  const handleDownloadPDF = () => {
    alert(`Downloading PDF for ${venue.name}`);
  };

  const handlePrint = () => {
    window.print();
  };

  const seatingData = [
    { row: "A", seats: ["7376231EC150","7376232IT109","7376231EC151","7376232IT110","7376231EC152","7376232IT111","7376231EC153","7376232IT112","7376231EC154","7376232IT113"] },
    { row: "B", seats: ["7376232BT163","7376232FD148","7376232BT164","7376232FD149","7376232BT165","7376232FD150","7376232BT166","7376232FD151","7376232BT167","7376232FD152"] },
    { row: "C", seats: ["7376231EC155","7376232IT114","7376231EC156","7376232IT115","7376231EC157","7376232IT116","7376231EC158","7376232IT117","7376231EC159","7376232IT118"] },
    { row: "D", seats: ["7376232BT168","7376231ME101","7376232BT169","7376231ME102","7376232BT170","7376231ME103","7376232BT171","7376231ME104","7376232BT172","7376231ME105"] },
    { row: "E", seats: ["7376231EC160","7376232IT119","7376231EC161","7376232IT120","7376231EC162","7376232IT121","7376231EC163","7376232IT122","7376231EC164","7376232IT123"] },
    { row: "F", seats: ["7376232BT173","7376231ME106","7376232BT174","7376231ME107","7376232BT175","7376231ME108","7376232BT176","7376231ME109","7376232BT177","7376231ME110"] },
    { row: "G", seats: ["7376231EC165","7376232IT124","7376231EC166","7376232IT125","7376231EC167","7376232IT126","7376231EC168","7376232IT127","7376231EC169","7376232IT128"] },
    { row: "H", seats: ["7376232BT178","7376231ME111","7376232BT179","7376231ME112","7376232BT180","7376231ME113","7376232BT181","7376231ME114","7376232BT182","7376231ME115"] },
    { row: "I", seats: ["7376231EC170","7376232IT129","7376231EC171","7376232IT130","7376231EC172","7376232IT131","7376231EC173","7376232IT132","7376231EC174","7376232IT133"] }
  ];

  const tableStyle = {
    borderCollapse: "collapse",
    width: "100%",
    textAlign: "center",
    fontSize: "14px",
    color: "black", // Ensure all table text is black
  };

  const thtd = {
    border: "1px solid black",
    padding: "6px",
    color: "black", // Explicitly set text color to black
    backgroundColor: "white" // Ensure background stays white
  };

  const headerCell = {
    border: "1px solid black",
    padding: "6px",
    backgroundColor: "#e6e6e6",
    fontWeight: "bold",
    color: "black" // Explicitly set header text color to black
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={{
        ...styles.popup,
        backgroundColor: 'white', // Always white background for popup
        border: '1px solid #ddd'
      }} onClick={(e) => e.stopPropagation()}>
        {/* Header with close button - Using CSS variables */}
        <div style={{
          ...styles.popupHeader,
          backgroundColor: 'var(--card-bg, #f8f9fa)',
          borderBottom: '1px solid var(--border-color, #eee)'
        }}>
          <div style={styles.headerContent}>
            <h2 style={{
              ...styles.popupTitle,
              color: 'var(--text-primary, #333)'
            }}>
              Venue Details - {venue.name}
            </h2>
          </div>
          <button onClick={onClose} style={{
            ...styles.closeButton,
            color: 'var(--text-muted, #666)'
          }}>
            <FiX size={24} />
          </button>
        </div>

        {/* Content - Table remains completely unchanged */}
        <div style={{ ...styles.content, color: "black" }}> {/* Ensure all content text in this div is black */}
          <h3 style={{ textAlign: "center", marginBottom: "4px" }}>
            SEATING ARRANGEMENTS
          </h3>

          <div style={{ textAlign: "center", marginBottom: "10px" }}>
            <b>Degree :</b> B.E./B.Tech. &nbsp;&nbsp;
            <b>Session :</b> AN - 01:30 PM to 02:45 PM &amp; 03:00 PM to 04:15 PM &nbsp;&nbsp;
            <b>Date :</b> 24.04.2025 AN &nbsp;&nbsp;
            <b>Venue :</b> ME107
          </div>

          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={headerCell} rowSpan={2}>Row</th>
                <th style={headerCell} colSpan={2}>Column 1</th>
                <th style={headerCell} colSpan={2}>Column 2</th>
                <th style={headerCell} colSpan={2}>Column 3</th>
                <th style={headerCell} colSpan={2}>Column 4</th>
                <th style={headerCell} colSpan={2}>Column 5</th>
              </tr>
              <tr>
                {["A1","A2","A3","A4","A5","A6","A7","A8","A9","A10"].map((s) => (
                  <th key={s} style={headerCell}>{s}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {seatingData.map((rowData) => (
                <React.Fragment key={rowData.row}>
                  <tr>
                    <th style={headerCell} rowSpan={2}>Row {rowData.row}</th>
                    {rowData.seats.map((seat, i) => (
                      <th key={i} style={headerCell}>
                        {rowData.row}{i + 1}
                      </th>
                    ))}
                  </tr>

                  <tr>
                    {rowData.seats.map((seat, i) => (
                      <td key={i} style={thtd}>{seat}</td>
                    ))}
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Buttons - Using CSS variables */}
        <div style={{
          ...styles.actionButtons,
          backgroundColor: 'var(--card-bg, #f8f9fa)',
          borderTop: '1px solid var(--border-color, #eee)'
        }}>
          <button onClick={handleDownloadPDF} style={{
            ...styles.downloadButton,
            backgroundColor: 'var(--button-primary)',
            color: 'var(--text-primary)'
          }}>
            <FiDownload style={styles.buttonIcon} />
            Download PDF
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10000,
    padding: '20px',
  },
  popup: {
    borderRadius: '8px',
    width: '100%',
    maxWidth: '1200px',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: 'var(--shadow, 0 10px 40px rgba(0, 0, 0, 0.3))',
  },
  popupHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '20px',
  },
  headerContent: {
    flex: 1,
  },
  popupTitle: {
    fontSize: '22px',
    fontWeight: '600',
    margin: '0 0 4px 0',
  },
  popupSubtitle: {
    fontSize: '14px',
    margin: '0',
  },
  closeButton: {
    padding: '8px',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  content: {
    padding: '20px',
  },
  actionButtons: {
    display: 'flex',
    gap: '12px',
    padding: '20px',
    justifyContent: 'flex-end',
  },
  downloadButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  printButton: {
    padding: '10px 20px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  buttonIcon: {
    fontSize: '16px',
  },
};

export default VenueDetailsPopup;