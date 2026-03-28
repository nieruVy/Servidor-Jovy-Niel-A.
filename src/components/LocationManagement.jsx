import { useState } from 'react'

export default function LocationManagement({ locations, onAdd, onDelete }) {
  const [newLocation, setNewLocation] = useState({ name: '', building: '', room: '' })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewLocation({ ...newLocation, [name]: value })
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newLocation.name.trim() || !newLocation.building.trim()) {
      alert('Please fill in all required fields')
      return
    }
    onAdd(newLocation)
    setNewLocation({ name: '', building: '', room: '' })
  }

  return (
    <div className="location-management">
      <h2>Location Management</h2>

      <div className="form-section">
        <h3>Add New Location</h3>
        <form onSubmit={handleAdd} className="form-inline">
          <div className="form-group">
            <label htmlFor="name">Location Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={newLocation.name}
              onChange={handleInputChange}
              placeholder="e.g., Office A"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="building">Building *</label>
            <input
              type="text"
              id="building"
              name="building"
              value={newLocation.building}
              onChange={handleInputChange}
              placeholder="e.g., Building 1"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="room">Room</label>
            <input
              type="text"
              id="room"
              name="room"
              value={newLocation.room}
              onChange={handleInputChange}
              placeholder="e.g., 101"
            />
          </div>

          <button type="submit" className="btn btn-primary">Add Location</button>
        </form>
      </div>

      <div className="locations-list">
        <h3>Locations ({locations.length})</h3>
        {locations.length === 0 ? (
          <p className="empty-message">No locations yet.</p>
        ) : (
          <div className="grid-cards">
            {locations.map(location => (
              <div key={location.location_id} className="card">
                <div className="card-body">
                  <h4>{location.name}</h4>
                  <p><strong>Building:</strong> {location.building}</p>
                  {location.room && <p><strong>Room:</strong> {location.room}</p>}
                </div>
                <div className="card-footer">
                  <button 
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Are you sure?')) {
                        onDelete(location.location_id)
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
