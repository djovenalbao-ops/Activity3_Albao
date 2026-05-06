import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const products = [
  { name: 'Laptop', price: 1000 },
  { name: 'Mouse', price: 25 },
  { name: 'Keyboard', price: 75 },
  { name: 'Monitor', price: 300 },
  { name: 'Headphones', price: 150 }
];

function HomePage() {
  useEffect(() => {
    document.title = 'Home';
  }, []);
  return (
    <div>
      <h1>Home Page</h1>
      <h2>Available Products</h2>
      <ul>
        {products.map(product => (
          <li key={product.name}>
            <Link to={`/price-checker?product=${product.name}&price=${product.price}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              {product.name} - ₱{product.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;