import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'
import Login from './Pages/Login'
import Home from './Pages/Home'
import ProtectedRoutes from './Routes/ProtectedRoutes'
import StudentsList from './Pages/StudentsList'


function App() {
  const router = createBrowserRouter ([
    {
      path: "/",
      element: <Login />
    },
     {
      path: "/Home",
      element:  ( 
      <ProtectedRoutes> <Home/>  </ProtectedRoutes> ),
    },  
  
  ])
 return ( 
  <> 
  <RouterProvider router={router}></RouterProvider>
     </>
 )
}

export default App;