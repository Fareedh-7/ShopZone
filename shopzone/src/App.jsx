const App = () => {

  const isLoggedIn = false;
  return (
    <div>
      {isLoggedIn ? (<h1>Welcome to ShopZone</h1>) : (<h1>Please Login!</h1>)}
    </div>
  )
}

export default App
