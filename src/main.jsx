import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './components/Root.jsx'
import Home from './components/Home.jsx'
import History from './components/History.jsx'
import Donation from './components/Donation.jsx'
import AuthProvider from './components/AuthProvider.jsx'
const router = createBrowserRouter([
  {
    path:'/',
    element:<Root></Root>,
    children:[
      {
        path:'/',
        element:<Home></Home>,
        children:[
          {
            path:'/',
            element:<Donation></Donation>,
            loader:() => fetch('data.json')
          },
          {
            path:'/history',
            element:<History></History>
          }
        ]
      }
      
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
   <RouterProvider router={router}></RouterProvider>

    </AuthProvider>
  </StrictMode>,
)
