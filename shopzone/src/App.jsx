import Navbar from "./components/Navbar"
import ProductCard from "./components/ProductCard"

const App = () => {
  return (
    <div className='container'>
      <Navbar/>
      <p>Welcome to ShopZone</p>
      <ProductCard/>
    </div>
  )
}

export default App
