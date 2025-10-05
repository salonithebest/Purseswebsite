// src/routes/index.jsx
import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx'; 
import SearchPage from '../pages/Searchpage.jsx';
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';
import Activepage from '../pages/Activepage.jsx';
import HolidayCollection from '../pages/HolidayCollection.jsx';
import NewArrival from '../pages/NewArrivals.jsx';
import BestSeller from '../pages/BestSeller.jsx';
import AboutUs from '../pages/Aboutus.jsx';
import ProductDetail from '../pages/ProductDetail.jsx';


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Activepage />
      },
      {
        path: 'search',
        element: <SearchPage />
      },
      {
        path: 'holiday-collection',
        element: <HolidayCollection/>
      },
      {
         path: 'new-arrivals',
        element: <NewArrival />
      },
      {
        path: 'best-sellers',
        element: <BestSeller />
      },
      {
        path: 'about-us',
        element: <AboutUs />
       },
       {
        path: 'product/:id', 
        element: <ProductDetail />
      },
      {
        path: 'login',
        element: <Login />
      },
      {
        path:'register',
        element:<Register/>
      }
    ]
  }
]);

export default router;
