import React, { useState } from 'react';

const IssueManagement = ({ hardware = [], issues = [], onIssueCreate, onIssueReturn, onIssueDelete }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [formData, setFormData] = useState({
    hardwareId: '',
    issueDate: new Date().toISOString().split('T')[0],
    issuedTo: ''
  });
  const [filterHardwareId, setFilterHardwareId] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.hardwareId && formData.issuedTo && formData.issueDate) {
      onIssueCreate(formData);
      setFormData({
        hardwareId: '',
        issueDate: new Date().toISOString().split('T')[0],
        issuedTo: ''
      });
      setShowIssueForm(false);
    }
  };

  const handleReturn = (issueId) => {
    const returnDate = new Date().toISOString().split('T')[0];
    onIssueReturn(issueId, returnDate);
  };

  // Filter issues based on status
  const currentlyIssued = issues.filter(i => !i.return_date);
  const returned = issues.filter(i => i.return_date);
  const filtered = filterHardwareId
    ? currentlyIssued.filter(i => i.hardware_id === parseInt(filterHardwareId))
    : currentlyIssued;

  return (
    <div className="page-content">
      <h1>Hardware Issue Management</h1>
      <p className="page-subtitle">Track hardware loans and checkouts</p>

      {/* Stats Section */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{currentlyIssued.length}</h3>
          <p>Currently Issued</p>
        </div>
        <div className="stat-card">
          <h3>{returned.length}</h3>
          <p>Returned</p>
        </div>
        <div className="stat-card">
          <h3>{issues.length}</h3>
          <p>Total Records</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          Currently Issued
        </button>
        <button
          className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Return History
        </button>
      </div>

      {/* Issue Form Toggle */}
      {!showIssueForm && (
        <button
          className="btn btn-primary"
          onClick={() => setShowIssueForm(true)}
          style={{ marginBottom: '20px' }}
        >
          + Issue Hardware
        </button>
      )}

      {/* Issue Form */}
      {showIssueForm && (
        <form className="form-card" onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
          <h3>Issue New Hardware</h3>
          <div className="form-group">
            <label>Hardware Item *</label>
            <select
              name="hardwareId"
              value={formData.hardwareId}
              onChange={handleInputChange}
              required
            >
              <option value="">Select hardware...</option>
              {hardware.map(hw => (
                <option key={hw.hardware_id} value={hw.hardware_id}>
                  {hw.asset_tag} - {hw.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Issue Date *</label>
            <input
              type="date"
              name="issueDate"
              value={formData.issueDate}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Issued To (Person/Department) *</label>
            <input
              type="text"
              name="issuedTo"
              placeholder="e.g., John Doe, Marketing Dept"
              value={formData.issuedTo}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-success">Issue Hardware</button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowIssueForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Filter */}
      {activeTab === 'all' && currentlyIssued.length > 0 && (
        <div className="filter-section" style={{ marginBottom: '20px' }}>
          <label>Filter by Hardware: </label>
          <select
            value={filterHardwareId}
            onChange={(e) => setFilterHardwareId(e.target.value)}
          >
            <option value="">All</option>
            {currentlyIssued.map(i => (
              <option key={i.hardware_id} value={i.hardware_id}>
                {i.asset_tag} - {i.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Content Sections */}
      {activeTab === 'all' && (
        <div>
          {filtered.length > 0 ? (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Asset Tag</th>
                    <th>Hardware Name</th>
                    <th>Category</th>
                    <th>Issued To</th>
                    <th>Issue Date</th>
                    <th>Days Issued</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(issue => {
                    const hardwareItem = hardware.find(h => h.hardware_id === issue.hardware_id);
                    const issueDate = new Date(issue.issue_date);
                    const today = new Date();
                    const daysIssued = Math.floor((today - issueDate) / (1000 * 60 * 60 * 24));

                    return (
                      <tr key={issue.issue_id}>
                        <td>{issue.asset_tag}</td>
                        <td>{issue.name}</td>
                        <td>{issue.category}</td>
                        <td>{issue.issued_to}</td>
                        <td>{new Date(issue.issue_date).toLocaleDateString()}</td>
                        <td>
                          <span className={daysIssued > 30 ? 'warning-badge' : 'info-badge'}>
                            {daysIssued} days
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => handleReturn(issue.issue_id)}
                            title="Record return"
                          >
                            Return
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => onIssueDelete(issue.issue_id)}
                            title="Delete record"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <p>No hardware currently issued</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          {returned.length > 0 ? (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Asset Tag</th>
                    <th>Hardware Name</th>
                    <th>Issued To</th>
                    <th>Issue Date</th>
                    <th>Return Date</th>
                    <th>Duration (Days)</th>
                  </tr>
                </thead>
                <tbody>
                  {returned.map(issue => {
                    const issueDate = new Date(issue.issue_date);
                    const returnDate = new Date(issue.return_date);
                    const duration = Math.floor((returnDate - issueDate) / (1000 * 60 * 60 * 24));

                    return (
                      <tr key={issue.issue_id}>
                        <td>{issue.asset_tag}</td>
                        <td>{issue.name}</td>
                        <td>{issue.issued_to}</td>
                        <td>{issueDate.toLocaleDateString()}</td>
                        <td>{returnDate.toLocaleDateString()}</td>
                        <td>{duration} days</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <p>No return history</p>
            </div>
          )}
        </div>
      )}

      <style>{`
        .tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
          border-bottom: 2px solid #e0e0e0;
          padding-bottom: 0;
        }

        .tab-button {
          padding: 12px 24px;
          background-color: transparent;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          font-size: 15px;
          font-weight: 500;
          color: #666;
          transition: all 0.3s ease;
          position: relative;
          bottom: -2px;
        }

        .tab-button:hover {
          color: #2c3e50;
          background-color: #f5f5f5;
          border-radius: 4px 4px 0 0;
        }

        .tab-button.active {
          color: #3498db;
          border-bottom-color: #3498db;
          font-weight: 600;
          background-color: #f0f8ff;
          border-radius: 4px 4px 0 0;
        }

        .warning-badge {
          background-color: #ff6b6b;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
        }

        .info-badge {
          background-color: #4ecdc4;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
        }

        .filter-section {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 15px;
          background: #f5f5f5;
          border-radius: 8px;
        }

        .filter-section label {
          font-weight: 600;
          margin: 0;
        }

        .filter-section select {
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          flex: 1;
          max-width: 300px;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #666;
        }

        .empty-state p {
          font-size: 16px;
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default IssueManagement;
