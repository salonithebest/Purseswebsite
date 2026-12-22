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
import OrderDetails from '../pages/Orderdetails.jsx';
import Cart from '../pages/Cart.jsx';
import Wishlist from '../pages/Wishlist.jsx';
import Profile from '../pages/Profile.jsx';
import NotFound from '../pages/NotFound.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Activepage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'holiday-collection', element: <HolidayCollection /> },
      { path: 'new-arrivals', element: <NewArrival /> },
      { path: 'best-sellers', element: <BestSeller /> },
      { path: 'about-us', element: <AboutUs /> },
      { path: 'product/:id', element: <ProductDetail /> },
      { path: 'wishlist', element: <Wishlist /> },
      { path: 'profile', element: <Profile /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'cart', element: <Cart /> },
      { path: 'order-details', element: <OrderDetails /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default router;
