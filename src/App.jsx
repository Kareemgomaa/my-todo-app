import './App.css'
import './../node_modules/@fortawesome/fontawesome-free/css/all.min.css'
import Home from './Components/Home/Home';
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Components/Layout/Layout';
import NotFound from './Components/NotFound/NotFound';
import { UserProvider } from './Components/context/Context';


let router = createBrowserRouter([
  {
    path: '', element: <Layout />, children: [
      { path: "home", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ]
  }
])



function App() {

  return (
    <>






      <UserProvider>
        <div className="container mt-52">
          <RouterProvider router={router} />
        </div>
      </UserProvider>

    </>
  )
}

export default App
