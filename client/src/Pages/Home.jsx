
import Product from "../components/ProductCard";
import { Link } from 'react-router-dom';  
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Home = () => {



  return(
    <>
  
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div>
        <img className="rounded-xl " src="/images/baner2.png" alt="" />
      </div>
        <div className="">
          <h4>محصولات</h4>
        </div> 
          <div className="">
          <h4>مقالات</h4>
        </div> 
          <div className="">
          <h4>محصولات</h4>
        </div> 

    </div>
    </> 
  
  );
}
export default Home;

