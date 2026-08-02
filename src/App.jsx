import NavBar from "./components/layout/NavBar"
import{ Routes, Route} from 'react-router-dom'
import Home from "./pages/Home"
import Category from "./pages/Category"
import Checkout from "./pages/Checkout"
import Cart from "./pages/Cart"
import ProductDetaill from "./pages/ProductDetaill"
import Footer from "./components/layout/Footer"
import { ToastContainer } from "react-toastify"


function App() {
  return (
  <>
   <NavBar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:categoryName" element={<Category />} />
        <Route path="/product/:id" element={<ProductDetaill />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    <Footer />
    <ToastContainer
    position="bottom-right"
    autoClose={2500}
    hideProgressBar={false}
    newestOnTop
    closeOnClick
    pauseOnHover
    theme="light"
    />
  </>
  )
}

export default App