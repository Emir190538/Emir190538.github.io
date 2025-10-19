import React, { useState } from 'react'
import { Car, List, UserPlus, Package } from 'lucide-react'
import DriversView from './components/DriversView'
import QueueView from './components/QueueView'
import AddGuestView from './components/AddGuestView'
import MyOrdersView from './components/MyOrdersView'

type TabType = 'queue' | 'drivers' | 'add' | 'orders'

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('queue')

  const tabs = [
    { id: 'queue' as TabType, label: 'Очередь', icon: List },
    { id: 'drivers' as TabType, label: 'Водители', icon: Car },
    { id: 'orders' as TabType, label: 'Мои заказы', icon: Package },
    { id: 'add' as TabType, label: 'Добавить', icon: UserPlus },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'queue':
        return <QueueView />
      case 'drivers':
        return <DriversView />
      case 'orders':
        return <MyOrdersView />
      case 'add':
        return <AddGuestView />
      default:
        return <QueueView />
    }
  }

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#1d1d1f', marginBottom: '8px' }}>
          🚗 GuestPickup
        </h1>
        <p style={{ color: '#666', fontSize: '1.1rem' }}>
          Управление встречами гостей с водителями
        </p>
      </header>

      <div className="tab-container">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {renderTabContent()}
    </div>
  )
}

export default App
