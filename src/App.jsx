import { useState } from 'react'
import './App.css'
import Product from './Product'
import ProductTab from './ProductTab'

function App() {
  return (
    <>
      <h3 className="heading">Blockbuster Deals | Shop Now</h3>
      <ProductTab />
    </>
  );
}
export default App;
