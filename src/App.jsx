import { useState } from 'react'
import './App.css'
import { Routes,Route } from 'react-router';
import { HomePage } from './pages/HomePage'
function App() {
     return(
     < Routes>
     
     <Route index  element={< HomePage />}/>
     <Route path="checkout" element={} />

     </Routes>
     );
     
   
}


export default App
