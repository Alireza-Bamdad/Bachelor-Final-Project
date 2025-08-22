import { Link } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { logOut } from '../services/auth';
import { useNavigate } from 'react-router-dom';

const Menu = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      setUser(null);
      navigate("/");
    } catch (error) {
      console.error("خطا در خروج:", error);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md z-50">
      <div className="container mx-auto px-4 flex justify-around items-center py-2 md:py-3">
        <Link to="/">
          <img className="w-6 h-6 md:w-7 md:h-7" src="/images/home.svg" alt="home" />
        </Link>
        <Link to="">
          <img className="w-6 h-6 md:w-7 md:h-7" src="/images/papers.png" alt="paper" />
        </Link>
        <Link to="/products">
          <img className="w-6 h-6 md:w-7 md:h-7" src="/images/search.svg" alt="search" />
        </Link>
        <Link to="/cart">
          <img className="w-6 h-6 md:w-7 md:h-7" src="/images/cart.svg" alt="cart" />
        </Link>

        {!user ? (
          <Link to="/login">
            <img className="w-6 h-6 md:w-7 md:h-7" src="/images/login.svg" alt="login" />
          </Link>
        ) : (
          <>
            <button
              onClick={handleLogout}
              className="text-sm md:text-base text-red-600 font-semibold"
            >
              خروج
            </button>

            {user.role === "admin" || user.role === "super_admin" ? (
              <Link
                to="/admin"
                className="text-sm md:text-base text-blue-600 font-semibold"
              >
                پنل ادمین
              </Link>
            ) : (
              <Link to="/profile">
                <img
                  className="w-6 h-6 md:w-7 md:h-7 rounded-full border border-gray-300"
                  src="/images/user.png"
                  alt="profile"
                />
              </Link>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Menu;
