const App = () => {

  const handleBuy = () => {
    alert("Product Purchased Successfully");
  }
  return (
    <div>
      <button onClick={handleBuy}>Buy Now</button>
    </div>
  )
}

export default App
