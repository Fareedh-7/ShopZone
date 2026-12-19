import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,setError] = useState(null);
  const [cart,setCart] = useState([])
  const addToCart = (product) =>{
    setCart((previousCart)=>[...previousCart,product])
  }
  const removeCart = (productId) =>{
    setCart((previousCart)=>
      previousCart.filter((product)=> product.id !== productId)
    )
  }
  const totalPrice = cart.reduce(
    (total,item) => total + item.price,0
  )
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then((response) =>response.json())
    .then((data) =>{
        setProducts(data);
        setLoading(false);
    })
    .catch((error)=>{
        setError("Failed to Load Products");
        setLoading(false)
    })
  },[]);
  if(loading){
    return <h2>Loading Products...</h2>
  }
  if(error){
    return <h2>{error}</h2>
  }
  return (
    <div>
      <h1>Our Products</h1>
      <h2>Cart Item :{cart.length}</h2>
      {
        products.map((product)=>(
            <div key={product.id}>
                <h3>{product.category}</h3>
                <img src={product.image} alt={product.title} />
                <h2>{product.title}</h2>
                <h2>${product.price}</h2>
                <button onClick={()=>{addToCart(product)}}>Add to Cart</button>    
                <button onClick={()=>{removeCart(product.id)}}>Remove</button>
            </div>
        ))
      }
      <h1>My Cart</h1>
      {
        cart.map((item)=>(
          <div key={item.id}>
            <h2>{item.title}</h2>
            <h2>{item.price}</h2>
            <button onClick={()=>removeCart(item.id)}>Remove</button>
          </div>
        ))
      }
      <h2>Total : ${totalPrice}</h2>
    </div>
  );
};

export default Products;
