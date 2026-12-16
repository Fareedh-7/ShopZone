const ProductCard = (props) => {
  return (
    <div>
      <h2>Product: {props.name}</h2>
      <h2>Price: {props.price}</h2>
      <p>Category: {props.category}</p>
      <button>Buy Now</button>
    </div>
  )
}

export default ProductCard
