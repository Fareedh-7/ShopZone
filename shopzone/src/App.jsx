import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"

const App = () => {
  return (
    <div className='container'>
      <Navbar/>
      <p>Welcome to ShopZone</p>
      <ProductCard name="Samsung S25" price = {75000} category = "Mobile"/>
      <ProductCard name="Dell Laptop" price = {60000} category = "Electronics"/>
      <ProductCard name="Keyboard" price = {1500} category = "Accessories"/>
      <ProductCard name="Headphones" price = {2000} category = "Audio"/>
    </div>
  )
}

export default App
