// import logo from "./logo.svg";
import "./App.css";
import Header from "./component/Header";
import Footer from "./component/Footer";
// import HeroSection from "./component/HeroSection";
// import ShoseCategories from "./component/ShoseCategories";
// import Whychoose from "./component/Whychoose";
// import CallToAction from "./component/CallToAction";
// import Gallary from "./component/Gallary";
import { Routes, Route } from "react-router-dom";

import Product from "./pages/Product";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Manufacturing from "./pages/Manufacturing";
import Home from "./pages/Home";
import ProductDetailsPage from "./pages/ProductDetailsPage";

function App() {
  // <BrowserRouter>
 
  // </BrowserRouter>
  return (
    <div className="App">
      <Header />
       <Routes>
    <Route path='/' element= {<Home/>} ></Route>
    <Route path="/about" element={<About/>}></Route>
    <Route path='/product' element={<Product/>}></Route>
    <Route path ='/product/:code' element={<ProductDetailsPage/>}></Route>
    <Route path="/manufacturing" element={<Manufacturing/>}></Route>
    <Route path='/contact' element={<Contact/>}></Route>
  </Routes> 
      {/*  */}
      <Footer />
      {/* <HeroSection/> */}
    </div>
  );
}

export default App;
