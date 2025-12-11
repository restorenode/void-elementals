import React, { useState } from 'react'
import { ActionGroup } from './index'
import { ForgeContext } from '../context/ForgeContext'
import { useContext } from 'react'
import '../styles/TabNavigation.scss'

type TabType = 'mint' | 'forge' | 'trade'

const TabNavigation: React.FC = () => {
  const context = useContext(ForgeContext)

  if (!context) {
    throw new Error('ForgeContext must be used within a ForgeProvider')
  }

  const { mintToken, forgeToken, tradeToken } = context
  const [activeTab, setActiveTab] = useState<TabType>('mint')

  const tabs = [
    { id: 'mint' as TabType, label: 'Mint ⛏️', icon: '⛏️' },
    { id: 'forge' as TabType, label: 'Forge ⚒️', icon: '⚒️' },
    { id: 'trade' as TabType, label: 'Trade ⚖️', icon: '⚖️' },
  ]

  return (
    <div className='tab-navigation'>
      <div className='tab-navigation__header'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-navigation__tab ${activeTab === tab.id ? 'tab-navigation__tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className='tab-navigation__icon'>{tab.icon}</span>
            <span className='tab-navigation__label'>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className='tab-navigation__content'>
        {activeTab === 'mint' && (
          <div className='tab-navigation__panel'>
            <ActionGroup
              buttonText='Mint ⛏️'
              executeFn={mintToken}
              tokenOptions={[0, 1, 2]}
            />
          </div>
        )}

        {activeTab === 'forge' && (
          <div className='tab-navigation__panel'>
            <ActionGroup
              buttonText='Forge ⚒️'
              executeFn={forgeToken}
              tokenOptions={[3, 4, 5, 6]}
            />
          </div>
        )}

        {activeTab === 'trade' && (
          <div className='tab-navigation__panel'>
            <ActionGroup
              buttonText='Trade ⚖️'
              executeFn={tradeToken}
              tokenOptions={[0, 1, 2, 3, 4, 5, 6]}
              tokenOptions2={[0, 1, 2]}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default TabNavigation

