import React, { useState } from 'react'
import { UserPlus, Calendar } from 'lucide-react'
import DataService from '../services/DataService'

const AddGuestView: React.FC = () => {
  const [formData, setFormData] = useState({
    guestFullName: '',
    controlPerson: '',
    hotelName: '',
    pickupDate: new Date()
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = () => {
    if (!formData.guestFullName.trim()) {
      setErrorMessage('Пожалуйста, введите ФИО гостя')
      setShowError(true)
      return
    }

    const pickupEpochMs = formData.pickupDate.getTime()
    
    DataService.createGuestRequest(
      formData.guestFullName.trim(),
      formData.controlPerson.trim(),
      formData.hotelName.trim() || null,
      pickupEpochMs
    )

    setShowSuccess(true)
    setFormData({
      guestFullName: '',
      controlPerson: '',
      hotelName: '',
      pickupDate: new Date()
    })
  }

  const handleClearForm = () => {
    setFormData({
      guestFullName: '',
      controlPerson: '',
      hotelName: '',
      pickupDate: new Date()
    })
    setShowSuccess(false)
    setShowError(false)
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '20px' }}>
        <UserPlus size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
        Добавить гостя
      </h2>

      {showSuccess && (
        <div className="alert alert-success">
          <strong>Успех!</strong> Запрос на встречу гостя успешно создан.
          <button 
            onClick={handleClearForm}
            style={{ float: 'right', background: 'none', border: 'none', color: '#155724', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
      )}

      {showError && (
        <div className="alert alert-error">
          <strong>Ошибка!</strong> {errorMessage}
          <button 
            onClick={() => setShowError(false)}
            style={{ float: 'right', background: 'none', border: 'none', color: '#721c24', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
      )}

      <div className="form-group">
        <label className="form-label">ФИО гостя *</label>
        <input
          className="form-input"
          type="text"
          value={formData.guestFullName}
          onChange={(e) => setFormData({ ...formData, guestFullName: e.target.value })}
          placeholder="Иванов Иван Иванович"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Кто встречает (опционально)</label>
        <input
          className="form-input"
          type="text"
          value={formData.controlPerson}
          onChange={(e) => setFormData({ ...formData, controlPerson: e.target.value })}
          placeholder="Петрова Мария Ивановна"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Название отеля (опционально)</label>
        <input
          className="form-input"
          type="text"
          value={formData.hotelName}
          onChange={(e) => setFormData({ ...formData, hotelName: e.target.value })}
          placeholder="Отель Москва"
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          <Calendar size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          Дата и время встречи
        </label>
        <input
          className="form-input"
          type="datetime-local"
          value={formData.pickupDate.toISOString().slice(0, 16)}
          onChange={(e) => setFormData({ ...formData, pickupDate: new Date(e.target.value) })}
        />
      </div>

      <button
        className="btn"
        onClick={handleSubmit}
        disabled={!formData.guestFullName.trim()}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <UserPlus size={20} />
        Создать запрос
      </button>
    </div>
  )
}

export default AddGuestView
