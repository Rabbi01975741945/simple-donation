import React, { createContext, useState } from 'react'
export const AuthContext = createContext(null);
const AuthProvider = ({children}) => {
    const [balance, setBalance] = useState(5500);
    const [add, setAdd] = useState(0);
    const [history, setHistory] = useState([]);
  console.log(history)

    const authInfo = {
balance, setBalance, add, setAdd, history, setHistory
    }
  return (
    <AuthContext.Provider value={authInfo}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider