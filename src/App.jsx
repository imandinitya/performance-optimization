import { useState, useMemo, useCallback } from "react";
import ProductList from "./components/ProductList";
import products from "./data";

function App() {
  const [count, setCount] = useState(0);

  const totalPrice = useMemo(() => {
    return products.reduce((sum, item) => sum + item.price, 0);
  }, [products]);

  const handleProductSelect = useCallback((product) => {
    console.log(product.name);
  }, []);

  return (
    <div>
      <h2>Total Price: ₹{totalPrice}</h2>

      <button onClick={() => setCount(count + 1)}>
        Counter: {count}
      </button>

      <ProductList
        products={products}
        onSelect={handleProductSelect}
      />
    </div>
  );
}

export default App; // ✅ REQUIRED