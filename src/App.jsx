import './App.css'
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/Home /HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { TrackingPages } from './pages/TrackingPages';
import { PageNotFound } from './pages/PageNotFound';
import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {

   const LoadCart= async() => {
      const response= await axios.get('/api/cart-items?expand=product')
            setCart(response.data)
   }
   const [cart, setCart] = useState([])
   useEffect(() => {
      LoadCart();
   }, [])

   return (
      < Routes>
         <Route index element={< HomePage cart={cart} loadCart={LoadCart}/>} />
         <Route path="/checkout" element={<CheckoutPage cart={cart} loadCart={LoadCart}/>} />
         <Route path="/orders" element={<OrdersPage cart={cart} />} />
         <Route path="/tracking" element={<TrackingPages />} />
         <Route path="*" element={<PageNotFound />} />
      </Routes>
   );
}


export default App
