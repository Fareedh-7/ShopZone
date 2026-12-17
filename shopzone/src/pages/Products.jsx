import { useEffect } from "react"

const Products = () => {
    useEffect(()=>{
        console.log("Product Page Opened")
    },[])
  return (
    <div>
      <h1>Our Products</h1>
    </div>
  )
}

export default Products
