import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Category from './Pages/Category';
import Home from './Pages/Home';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import About from './Components/About/About';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Confirmation from './Components/Confirmation/Confirmation';
import AdminMainPage from './Components/AdminMainPage/AdminPage';
import AdminLayout from './Components/AdminLayout/AdminLayout';
import AddProducts from './Components/AddProducts/AddProduct';
import ViewProducts from './Components/ViewProducts/ViewProducts';
import EditProducts from './Components/EditProducts/EditProducts';
import AllProduct from './Components/AllProducts/AllProduct';

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin'); //  this condion is only true for admin page

  return (
    <>
      {/* Show Navbar only on non-admin pages */}
      {!isAdmin && <Navbar />}

      <Routes>
        {/* User routes  this is only for user */}
        <Route path='/' element={<Home />} />
        <Route path='/phones' element={<Category category="phone" />} />
        <Route path='/laptops' element={<Category category="laptop" />} />
        <Route path='/earphones' element={<Category category="earphone" />} />
        <Route path='/appliances' element={<Category category="appliances" />} />
        <Route path='/product' element={<Product />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/about' element={<About />} />
        <Route path='/confirmation' element={<Confirmation />} />

        {/*  here i credted for Admin route */}
        <Route element={<AdminLayout />}>
          <Route path='/adminpage' element={<AdminMainPage />} />
          <Route path='/adminpage/addproducts' element={<AddProducts/>}/>
          <Route path='/adminpage/viewproducts' element={<ViewProducts/>}/>
          <Route path='/adminpage/editproducts' element={<EditProducts/>}/>
          <Route path="/adminpage/editproducts/:id" element={<EditProducts />} />
          <Route path='/adminpage/allproducts' element={<AllProduct/>}/>
        </Route>
      </Routes>

      {/* Show Footer only on non-admin same as navbar pages */}
      {!isAdmin && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

