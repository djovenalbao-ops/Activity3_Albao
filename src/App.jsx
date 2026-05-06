import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import PriceChecker from './components/PriceChecker';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;