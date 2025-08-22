import { Routes , Route } from 'react-router-dom';
import Home from './Pages/Home';
import Navbar from './components/Navbar';
import Register from './Pages/Register';
import Login from './Pages/Login';
import './App.css';
import Footer from './components/Footer';
import RecoveryPassword from './Pages/RecoveryPassword';
import Menu from './components/Menu';
import { Toaster } from 'react-hot-toast';
import { useState } from 'react';
import UserDashbord from './Pages/UserDashbord';
import AdminDashboard from './Pages/AdminDashbord';
import ProtectedRoute from './components/ProtectedRoute';
import ProductPage from './Pages/ProductPage';
import CartPage from './Pages/CartPage';

  
function App() {
  return (
    <div>
          <Toaster/>
          <Navbar />
          <Menu />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register />} />
            <Route path='/products'element={<ProductPage/>}/>
            <Route path='/recovery-password' element={<RecoveryPassword /> } /> 
            <Route path='/cart' element={ <CartPage/> } />
            <Route path='/profile' element={ 
                <ProtectedRoute>
                    <UserDashbord/> 
              </ProtectedRoute> }
            />
            <Route path='/admin'element={
              <ProtectedRoute role="admin">
                <AdminDashboard/>
              </ProtectedRoute>
            }/>
          </Routes>
    </div>


  );
}

export default App;
