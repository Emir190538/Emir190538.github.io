import React, { useState, useEffect } from 'react'
import { Car, Plus, CheckCircle } from 'lucide-react'
import DataService from '../services/DataService'
import { Driver } from '../types'

const DriversView: React.FC = () => {
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carNumber: ''
  })

  useEffect(() => {
    DataService.loadFromLocalStorage()
    setDrivers(DataService.getAllDrivers())
  }, [])

  const handleAddDriver = () => {
    if (!formData.name || !formData.phone || !formData.carNumber) return

    DataService.addDriver(formData.name, formData.phone, formData.carNumber)
    setDrivers(DataService.getAllDrivers())
    setFormData({ name: '', phone: '', carNumber: '' })
    setShowAddForm(false)
  }

  const handleSelectDriver = (driverId: string) => {
    DataService.setCurrentDriver(driverId)
    setDrivers([...DataService.getAllDrivers()])
  }

  const currentDriverId = DataService.getCurrentDriver()

  if (drivers.length === 0 && !showAddForm) {
    return (
      <div className="card">
        <div className="empty-state">
          <Car size={64} />
          <h3>Нет водителей</h3>
          <p>Добавьте первого водителя</p>
          <button className="btn" onClick={() => setShowAddForm(true)}>
            <Plus size={20} style={{ marginRight: '8px' }} />
            Добавить водителя
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Водители</h2>
        
        {drivers.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            {drivers.map(driver => (
              <div key={driver.id} className="list-item">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4>{driver.name}</h4>
                    <p style={{ color: '#666', margin: '4px 0' }}>{driver.phone}</p>
                    <p style={{ color: '#666', fontSize: '14px' }}>Машина: {driver.carNumber}</p>
                  </div>
                  <div>
                    {currentDriverId === driver.id && (
                      <CheckCircle size={24} color="#28a745" />
                    )}
                    <button
                      className={`btn ${currentDriverId === driver.id ? 'btn-success' : 'btn-secondary'}`}
                      onClick={() => handleSelectDriver(driver.id)}
                      style={{ marginLeft: '10px' }}
                    >
                      {currentDriverId === driver.id ? 'Выбран' : 'Выбрать'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!showAddForm ? (
          <button className="btn" onClick={() => setShowAddForm(true)}>
            <Plus size={20} style={{ marginRight: '8px' }} />
            Добавить водителя
          </button>
        ) : (
          <div className="card" style={{ backgroundColor: '#f8f9fa' }}>
            <h3>Новый водитель</h3>
            <div className="form-group">
              <label className="form-label">Имя</label>
              <input
                className="form-input"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Введите имя водителя"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Телефон</label>
              <input
                className="form-input"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+7 (999) 123-45-67"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Номер машины</label>
              <input
                className="form-input"
                type="text"
                value={formData.carNumber}
                onChange={(e) => setFormData({ ...formData, carNumber: e.target.value })}
                placeholder="А123БВ77"
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                className="btn"
                onClick={handleAddDriver}
                disabled={!formData.name || !formData.phone || !formData.carNumber}
              >
                Сохранить
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setShowAddForm(false)}
              >
                Отмена
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DriversView
