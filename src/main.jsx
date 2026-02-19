import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
// import App from './App.jsx'
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import Profile from './components/Profile.jsx';
import ManageCategories from './components/ManageCategories.jsx'
import ManageExpenses from './components/ManageExpenses.jsx'
import AfterLogin from './components/AfterLogin.jsx'
import BeforeLogin from './components/BeforeLogin.jsx'

let myroute=createBrowserRouter(
  [
    {
      path:"/al",
      element: <AfterLogin />,
      children:[
        {
          path: "expenses",
          element: <ManageExpenses />
        },
        {
          path: "categories",
          element: <ManageCategories />
        },
        {
          path: "profile",
          element: <Profile />
        }
      ]
    },
    {
      path:"/",
      element: <BeforeLogin />,
      children:[
        {
          path: "/Login",
          element: <Login />
        },
        {
          path: "/Signup",
          element: <Signup />
        }
      ]
    }
  ]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={myroute} />
  </StrictMode>,

)

