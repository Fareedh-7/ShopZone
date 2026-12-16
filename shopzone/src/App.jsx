const App = () => {

  const products = [
    {id:1,name:"iphone",price:80000},
    {id:2,name:"Laptop",price:60000},
    {id:3,name:"Mouse",price:1000}
  ]
  return (
    <div>
      {
        products.filter((product) => product.price > 50000).map((product) => (
          <div key={product.id}>
            <h2>{product.name}</h2>
            <h2>{product.price}</h2>
          </div>
        ))
      }
    </div>
  )
}

export default App
