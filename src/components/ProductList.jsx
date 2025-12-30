function ProductList({ products, onSelect }) {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name}
          <button onClick={() => onSelect(product)}>Select</button>
        </li>
      ))}
    </ul>
  );
}

export default ProductList;