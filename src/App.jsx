import Header from './Header'
import Main  from './main2'
import './index.css'
function App() {
 
console.log(import.meta.env.VITE_HF_API_KEY);

  return (
    <div className="main">
     <Header />
     <Main />
    </div>
  )
}

export default App
