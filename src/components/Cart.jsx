import React, { useContext, useRef } from 'react'
import { AuthContext } from './AuthProvider';

const Cart = ({data}) => {
    const amounts = useRef(null);
    const {balance, setBalance, setAdd, add, setHistory, history} = useContext(AuthContext);
    
    const handleDonate = () => {
        const money = parseInt(amounts.current.value);
        if(balance < money){
            alert("You don't have enough balance...!");
            return;
        }
        setBalance(balance - money);
        const amount  = parseInt(document.getElementById(`amount-${id}`).innerText);
        document.getElementById(`amount-${id}`).innerText = amount + money;
        const nowBD = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' });
        const obj = { money, nowBD, id};
        const newHistory = [...history, obj];
        setHistory(newHistory);
        
      

    }
    const {id, title, image, description, amount} = data;
    setAdd(amount)
  return (
    <div className="hero bg-base-200">
  <div className="hero-content flex-col lg:flex-row">
    <img
      src={image}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
        <h1 id={`amount-${id}`} className='btn'>{amount}</h1>
      <h1 className="text-5xl font-bold">{title}</h1>
      <p className="py-6">
        {description}
      </p>
      <div>
        <input
  type="number"
  className="input validator"
  required
  placeholder="Amount"
ref={amounts}
  title="Must be yoy have to type any deposite number"
/>
<p className="validator-hint">Must be yoy have to type any deposite number</p>
      </div>
      <button onClick={handleDonate} className="btn btn-primary">Donate</button>
    </div>
  </div>
</div>
  )
}

export default Cart