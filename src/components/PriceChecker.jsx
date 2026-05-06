import { useState, useEffect } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

function PriceChecker() {
  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const [billingData, setBillingData] = useState(null);

  return (
    <div>
      <h1>Price Checker</h1>
      <ProductDetails onCalculate={setBillingData} onReset={() => setBillingData(null)} />
      {billingData && <BillingDetails data={billingData} />}
    </div>
  );
}

export default PriceChecker;