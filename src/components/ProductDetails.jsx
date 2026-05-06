import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

function ProductDetails({ onCalculate, onReset }) {
  const [searchParams] = useSearchParams();
  const [productName, setProductName] = useState('Laptop');
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(1000);

  useEffect(() => {
    const product = searchParams.get('product');
    const price = searchParams.get('price');
    if (product) {
      setProductName(product);
      setQuantity(1);
    }
    if (price) {
      setUnitPrice(parseInt(price));
    }
  }, [searchParams]);

  const handleCalculate = () => {
    const total = quantity * unitPrice;
    onCalculate({ productName, quantity, unitPrice, total });
  };

  const handleReset = () => {
    setProductName('');
    setQuantity(0);
    setUnitPrice(0);
    onReset();
  };

  return (
    <div>
      <h2>Product Details</h2>
      <label>Product Name: <input type="text" value={productName} onChange={e => setProductName(e.target.value)} /></label><br/>
      <label>Quantity: <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} /></label><br/>
      <label>Unit Price: <input type="number" value={unitPrice} onChange={e => setUnitPrice(Number(e.target.value))} /></label><br/>
      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default ProductDetails;