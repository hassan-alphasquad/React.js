import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import SignUp from './pages/SignUp';
import Login from './pages/login';
import Pakistan from './pages/Pakistan';
import America from './pages/America';
import England from './pages/England';
import Africa from './pages/Africa';
import India from './pages/India';
import Qatar from './pages/Qatar';
import About from './pages/About';
import Home from './pages/Home';
import Services from './pages/Services';
import AppLayout from './components/layout';
import { ErrorPage } from './pages/ErrorPage';


const App = () => {
  const router = createBrowserRouter([{
    path:'/',
    element:<AppLayout/>,
    errorElement: <ErrorPage />,
    children:[
      {
        path:"/",
        element:<Home/>
      },
           {
        path:"about",
        element:<About/>
      },
           {
        path:"SignUp",
        element:<SignUp/>
      },
      {
       path:"Login",
       element:<Login/>
      },
      {
       path:"Pakistan",
       element:<Pakistan/>
      },
      {
       path:"America",
       element:<America/>
      },
      {
       path:"England",
       element:<England/>
      },
      {
       path:"Africa",
       element:<Africa/>
      },
      {
       path:"India",
       element:<India/>
      },
      {
       path:"Qatar",
       element:<Qatar/>
      },
      {
       path:"Services",
       element:<Services/>
      },
    ],
  }]);
  return (
<RouterProvider router={router}/>

  )
}

export default App
