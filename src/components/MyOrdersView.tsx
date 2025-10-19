import React, { useState, useEffect } from 'react'
import { Package, User, MapPin, Calendar, Clock, CheckCircle } from 'lucide-react'
import DataService from '../services/DataService'
import { PickupRequest, Driver } from '../types'

const MyOrdersView: React.FC = () => {
  const [myOrders, setMyOrders] = useState<PickupRequest[]>([])
  const [currentDriver, setCurrentDriver] = useState<Driver | null>(null)
  const currentDriverId = DataService.getCurrentDriver()

  useEffect(() => {
    DataService.loadFromLocalStorage()
    
    if (currentDriverId) {
      const orders = DataService.getRequestsForDriver(currentDriverId)
      setMyOrders(orders)
      
      // Найдем информацию о текущем водителе
      const drivers = DataService.getAllDrivers()
      const driver = drivers.find(d => d.id === currentDriverId)
      setCurrentDriver(driver || null)
    } else {
      setMyOrders([])
      setCurrentDriver(null)
    }
  }, [currentDriverId])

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

  const getTimeStatus = (pickupTime: number) => {
    const now = Date.now()
    const timeDiff = pickupTime - now
    const hoursDiff = timeDiff / (1000 * 60 * 60)
    
    if (hoursDiff < 0) {
      return { status: 'overdue', text: 'Просрочено', color: '#dc3545' }
    } else if (hoursDiff < 1) {
      return { status: 'urgent', text: 'Срочно', color: '#fd7e14' }
    } else if (hoursDiff < 24) {
      return { status: 'soon', text: 'Скоро', color: '#ffc107' }
    } else {
      return { status: 'scheduled', text: 'Запланировано', color: '#28a745' }
    }
  }

  const handleCompleteOrder = (orderId: string) => {
    if (confirm('Вы уверены, что хотите завершить этот заказ?')) {
      DataService.completeRequest(orderId)
      if (currentDriverId) {
        setMyOrders(DataService.getRequestsForDriver(currentDriverId))
      }
    }
  }

  if (!currentDriverId) {
    return (
      <div className="card">
        <div className="empty-state">
          <User size={64} />
          <h3>Выберите водителя</h3>
          <p>Перейдите на вкладку "Водители" и выберите себя</p>
        </div>
      </div>
    )
  }

  if (!currentDriver) {
    return (
      <div className="card">
        <div className="empty-state">
          <User size={64} />
          <h3>Информация о водителе не найдена</h3>
          <p>Пожалуйста, выберите водителя заново</p>
        </div>
      </div>
    )
  }

  if (myOrders.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <Package size={64} />
          <h3>Нет активных заказов</h3>
          <p>У вас пока нет назначенных заказов</p>
          <p style={{ color: '#666', fontSize: '14px', marginTop: '10px' }}>
            Водитель: <strong>{currentDriver.name}</strong>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
        <Package size={24} style={{ marginRight: '8px' }} />
        <h2>Мои заказы</h2>
      </div>
      
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '12px', 
        borderRadius: '8px', 
        marginBottom: '20px',
        border: '1px solid #e9ecef'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <User size={20} color="#007aff" />
          <div>
            <strong>{currentDriver.name}</strong>
            <div style={{ fontSize: '14px', color: '#666' }}>
              {currentDriver.phone} • {currentDriver.carNumber}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '16px', color: '#666', fontSize: '14px' }}>
        Всего активных заказов: <strong>{myOrders.length}</strong>
      </div>
      
      <div>
        {myOrders.map(order => {
          const timeStatus = getTimeStatus(order.pickupDateEpochMs)
          
          return (
            <div key={order.id} className="list-item" style={{ position: 'relative' }}>
              {/* Статус времени */}
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                backgroundColor: timeStatus.color,
                color: 'white',
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {timeStatus.text}
              </div>

              <div style={{ paddingRight: '100px' }}>
                <h4 style={{ marginBottom: '8px' }}>
                  {order.guest?.fullName || 'Неизвестный гость'}
                </h4>
                
                {order.guest?.controlPerson && (
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '6px' }}>
                    <User size={16} style={{ marginRight: '6px', color: '#666' }} />
                    <span style={{ color: '#666', fontSize: '14px' }}>
                      Встречает: {order.guest.controlPerson}
                    </span>
                  </div>
                )}
                
                {order.hotel?.name && (
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '6px' }}>
                    <MapPin size={16} style={{ marginRight: '6px', color: '#666' }} />
                    <span style={{ color: '#666', fontSize: '14px' }}>
                      {order.hotel.name}
                    </span>
                  </div>
                )}
                
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                  <Calendar size={16} style={{ marginRight: '6px', color: '#007aff' }} />
                  <span style={{ color: '#007aff', fontSize: '14px', fontWeight: '500' }}>
                    {formatDate(order.pickupDateEpochMs)}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                  <Clock size={16} style={{ marginRight: '6px', color: '#666' }} />
                  <span style={{ color: '#666', fontSize: '14px' }}>
                    Создан: {formatDate(order.createdAtEpochMs)}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: '12px' }}>
                <button
                  className="btn btn-success"
                  onClick={() => handleCompleteOrder(order.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <CheckCircle size={16} />
                  Завершить заказ
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '12px', 
        backgroundColor: '#e7f3ff', 
        borderRadius: '8px',
        fontSize: '14px',
        color: '#0066cc'
      }}>
        💡 <strong>Подсказка:</strong> Заказы автоматически сортируются по времени встречи. 
        Красный статус означает просроченные заказы, оранжевый - срочные (менее часа), 
        желтый - скоро (менее суток), зеленый - запланированные.
      </div>
    </div>
  )
}

export default MyOrdersView
