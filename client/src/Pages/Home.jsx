
import Product from "../components/product";
import { Link } from 'react-router-dom';  
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Home = () => {



  return( 
    <>
    <div className="container">
      <div className="hero">
        <img src="/images/hero.png" alt="" />
      </div>
      <div>
        <h3>دسته بندی محصولات</h3>
      </div>
      <div>
        <div className="products-header">
          <h3>لیست محصولات</h3>
          <Link to="/">مشاهده همه</Link>
        </div>
        <div className="products">
          <Product />
          <Product />
          <Product />
        </div>
      </div>
      <div>
        <h3>مقالات</h3>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Home;

