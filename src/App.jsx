 import Counter from './components/counter.jsx'
import Color from './components/color.jsx'
import Product from './components/product.jsx'
import './App.css'

function App() {

  return (
    <>

      <h2>Mini-Dashboard</h2>
        <div className="project">
          <Counter />
          <Color />
          <Product />

        </div>
      
    </>
  )
}

export default App
