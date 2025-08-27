import React, { useContext } from 'react'
import { AuthContext } from './AuthProvider'

const History = () => {
  const {history} = useContext(AuthContext);
  console.log(history)
  return (
    <div>
      {
        history.map(item => <div className='border border-purple-500 rounded-xl p-10 my-2'>
          <h1>{item.money}</h1>
          <p>{item.nowBD}</p>
        </div>)
      }
   
    </div>
  )
}

export default History