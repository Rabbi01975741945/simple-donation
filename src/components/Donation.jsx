import React, { useRef } from 'react'
import { useLoaderData } from 'react-router-dom'
import Cart from './Cart';

const Donation = () => {
  
    const data = useLoaderData();
    // console.log(data)
  return (
    <div>{
        data.map(data => <Cart key={data.id} data={data}></Cart>)
        
        }

    </div>
  )
}

export default Donation