import { useState } from "react";

const App = () => {
  const products = [
    { id: 1, name: "iphone", price: 80000 },
    { id: 2, name: "Laptop", price: 60000 },
    { id: 3, name: "Mouse", price: 1000 },
  ];

  const [search, setSearch] = useState("");
  return (
    <div>
      <input
        type="text"
        onChange={(e) => {
          setSearch(e.target.value);
        }}
      />
      {products.filter((product) => 
          product.name.toLowerCase().includes(search.toLowerCase())).map((product)=>
          <div key={product.id}>
          <h2>{product.name}</h2>
          <h2>Price: {product.price}</h2>
          </div>
        )}
    </div>
  );
};

export default App;
