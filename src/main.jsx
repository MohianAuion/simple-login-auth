import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './layout/Root/Root'
import Home from './components/Home/Home'
import Register from './components/Register/Register'
import Login from './components/Login/Login'


const router=createBrowserRouter([
  {
    path:'/',
    Component:Root,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:'/register',
        Component:Register
      },
      {
        path:'/login',
        Component:Login      
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
