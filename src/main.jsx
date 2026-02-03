import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import SignUp from './Pages/SignUp';
import SignIn from './Pages/SignIn';
import AuthProvider from './Provider/AuthProvider';
import Products from './Pages/Products';
import PrivateRoute from './privateRoute/PrivateRoute';
import ProductProvider from './Provider/ProductProvider';
import OrderProductsProvider from './Provider/OrderProductsProvider';
import ProductContainer from './components/ProductContainer';
import OrderDetails from './components/OrderDetails';
import Checkout from './components/Checkout';

const router = createBrowserRouter([
  {
    path: "/",
    element: <SignUp></SignUp>,
  },
  {
    path:"/sign-in",
    element:<SignIn></SignIn>
  },
  {
    path:"/products",
    element:<Products></Products>,
    children:[
      {
        path:"/products",
        element:<ProductContainer></ProductContainer>
      },
      {
        path:'/products/order-details',
        element:<OrderDetails></OrderDetails>
      },
      {
        path:'/products/checkout',
        element:<Checkout></Checkout>
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
   
   
   
   <ProductProvider>
   <OrderProductsProvider>
 <RouterProvider router={router} />
 </OrderProductsProvider>
   </ProductProvider>
   </AuthProvider>
  </StrictMode>,
)
