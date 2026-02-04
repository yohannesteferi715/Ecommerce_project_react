import './HomePage.css'
import { useEffect,useState } from 'react';
import axios from 'axios';
import { Header } from '../../components/Header';
import { ProductGrid } from './ProductGrid';
export function HomePage({cart,loadCart}) {
  const [products,setProducts]=useState([]);
 
  useEffect(() => {
    axios.get('/api/products').
    then(
      (response)=>{
        setProducts(response.data)
      }
    )},[])
      
  return (
    <>
      <title>Ecommerce  Project</title>
      <link rel="icon" type="image/svg+xml"  href="/images/home-favicon.png" />
      <Header cart={cart} />
      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart}/>
      </div>

    </>


  );
}