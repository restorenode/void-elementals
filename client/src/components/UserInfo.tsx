import { ForgeContext } from '../context/ForgeContext'
import { useContext, useEffect, useState } from 'react'
import '../styles/UserInfo.scss'


const UserInfo = () => {
  const context = useContext(ForgeContext)

  if (!context) {
    throw new Error('ForgeContext must be used within a ForgeProvider')
  }

  const { currentAccount, getBalances } = context
  const [balances, setBalances] = useState([])

  useEffect(() => {
    const fetchBalances = async () => {
      if (!currentAccount) return
      try {
        const result = await getBalances(currentAccount)
        setBalances(result)
      } catch (error) {
        console.log(error)
      }
    }

    fetchBalances()
  }, [currentAccount, getBalances])
  
  const tokenNames = ['Kurogawa', 'Enbu', 'Retsu', 'Raijuu', 'Shigane', 'Doron', 'Fuujin']

  return (
    <div className='balances'>
      <h1>Void Elementals</h1>
      {currentAccount ? (
        balances?.length > 0 && balances[0] !== undefined ? (
          <div className='balances__grid'>
            {tokenNames.map((name, index) => (
              <div key={index} className='balances__card'>
                <div className='balances__card-image'>
                  <img
                    src={`/src/image-data/void-elementals/${index}.jpg`}
                    alt={name}
                    width={80}
                    height={80}
                  />
                </div>
                <div className='balances__card-info'>
                  <div className='balances__card-name'>{name}</div>
                  <div className='balances__card-amount'>{parseInt(balances[index]) || 0}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className='balances__loading'>Loading balances...</p>
        )
      ) : (
        <p className='balances__empty'>Connect your wallet to view your collection</p>
      )}
    </div>
  )
}

export default UserInfo