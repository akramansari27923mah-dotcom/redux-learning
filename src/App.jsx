import { Route, Routes, BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import Home from "./components/Home"
import Products from "./components/Products"
import NotFound from "./components/NotFound"
import Products_Details from "./components/Products_Details"
import store from "./redux/store"
const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="product-details" element={<Products_Details />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App