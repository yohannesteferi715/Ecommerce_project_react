import { useState } from 'react'
import './App.css'
import { Routes,Route } from 'react-router';
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { TrackingPages } from './pages/TrackingPages';
import { PageNotFound } from './pages/PageNotFound';
function App() {
     return(
     < Routes>
     
     <Route index  element={< HomePage />}/>
     <Route path="/checkout" element={<CheckoutPage />} />
     <Route path="orders" element={<OrdersPage/>} />
     <Route  path="tracking" element={<TrackingPages />} />
     <Route path="*" element={<PageNotFound/>}  />
     </Routes>
     );
     
   
}


export default App
