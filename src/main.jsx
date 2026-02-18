import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
// import App from './App.jsx'
// import Login from './components/Login.jsx';
// import Signup from './components/Signup.jsx';
import Profile from './components/Profile.jsx';
import ManageCategories from './components/ManageCategories.jsx'
import ManageExpenses from './components/ManageExpenses.jsx'
import NavigationContainer from './components/NavigationContanier.jsx'

let myroute=createBrowserRouter(
  [
    {
      path:"/",
      element: <NavigationContainer />,
      children:[
        {
          path: "/expenses",
          element: <ManageExpenses />
        },
        {
          path: "/categories",
          element: <ManageCategories />
        },
        {
          path: "/profile",
          element: <Profile />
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

