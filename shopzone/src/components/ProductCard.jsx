const productName = "Iphone 17";
const price = 79000;
const category = "Mobile"

const ProductCard = () => {
  return (
    <div>
      <h2>Product: {productName}</h2>
      <h2>Price: {price}</h2>
      <p>Category: {category}</p>
      <button>Buy Now</button>
    </div>
  )
}

export default ProductCard
