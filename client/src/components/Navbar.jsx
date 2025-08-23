import { Link } from 'react-router-dom';  

const Navbar = () => {
  return (
    <nav className="navbar shadow-xl py-3  top-0 z-50 ">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img
            className="w-10 h-10 md:w-12 md:h-12"
            src="/images/logoOrang.png"
            alt="یدک شمع لوگو"
          />
          <h5 className="text-lg md:text-xl font-bold">
            یدک شمع
          </h5>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
