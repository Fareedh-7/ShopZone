import { useState } from "react";

const App = () => {
  const products = [
    { id: 1, name: "iphone", price: 80000 },
    { id: 2, name: "Laptop", price: 60000 },
    { id: 3, name: "Mouse", price: 1000 },
  ];

  const [search, setSearch] = useState("");
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <input
        type="text"
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
      {filteredProducts.map((product) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <h2>Price: {product.price}</h2>
        </div>
      ))}
      {filteredProducts.length === 0 && (<h2>No Products Found!</h2>)}
    </div>
  );
};

export default App;
