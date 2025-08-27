import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div>
        <div className='text-center'>
            <Link to="/"><button className='btn mx-3'>Donation</button></Link>
            <Link to="/history"><button className='btn mx-3'>History</button></Link>
        </div>

        <div>
            <Outlet></Outlet>
        </div>

    </div>
  )
}

export default Home