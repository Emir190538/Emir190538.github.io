import React, { useState, useEffect } from 'react'
import { List, CheckCircle, AlertCircle, Hand } from 'lucide-react'
import DataService from '../services/DataService'
import { PickupRequest } from '../types'

const QueueView: React.FC = () => {
  const [queue, setQueue] = useState<PickupRequest[]>([])
  const currentDriverId = DataService.getCurrentDriver()

  useEffect(() => {
    DataService.loadFromLocalStorage()
    setQueue(DataService.getQueue())
  }, [])

  const handleTakeRequest = (requestId: string) => {
    if (!currentDriverId) return
    
    DataService.takeRequest(requestId, currentDriverId)
    setQueue(DataService.getQueue())
    
    // Показываем уведомление
    alert('Заказ успешно взят! Перейдите на вкладку "Мои заказы" для просмотра.')
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!currentDriverId) {
    return (
      <div className="card">
        <div className="empty-state">
          <AlertCircle size={64} />
          <h3>Выберите водителя</h3>
          <p>Перейдите на вкладку "Водители" и выберите себя</p>
        </div>
      </div>
    )
  }

  if (queue.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <CheckCircle size={64} />
          <h3>Очередь пуста</h3>
          <p>Все запросы обработаны</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '20px' }}>
        <List size={24} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
        Очередь заявок
      </h2>
      
      <div>
        {queue.map(request => (
          <div key={request.id} className="list-item">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <h4>{request.guest?.fullName || 'Неизвестный гость'}</h4>
                
                {request.guest?.controlPerson && (
                  <p style={{ color: '#666', margin: '4px 0' }}>
                    Встречает: {request.guest.controlPerson}
                  </p>
                )}
                
                {request.hotel?.name && (
                  <p style={{ color: '#666', margin: '4px 0' }}>
                    Отель: {request.hotel.name}
                  </p>
                )}
                
                <p style={{ color: '#007aff', fontSize: '14px', marginTop: '8px' }}>
                  📅 Встреча: {formatDate(request.pickupDateEpochMs)}
                </p>
              </div>
              
              <div style={{ marginLeft: '20px' }}>
                <button
                  className="btn btn-success"
                  onClick={() => handleTakeRequest(request.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Hand size={16} />
                  Взять заказ
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default QueueView
