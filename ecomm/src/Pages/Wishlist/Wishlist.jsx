import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from "./Wishlist.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
function Wishlist() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const userid = localStorage.getItem('userid');
  const fetchWishlist = () => {
    axios.get(`http://localhost:3001/wishlist/${userid}`)
      .then(r => setProducts(r.data));
  };
  useEffect(() => { fetchWishlist(); }, []);
  const handleRemove = (productid) => {
    axios.delete(`http://localhost:3001/wishlist/${userid}/${productid}`)
      .then(() => fetchWishlist());
  };
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>Your Wishlist</h1>
        <div className={styles.list}>
          {products.map(product => (
            <div key={product.pid} className={styles.card}>
              <div className={styles.pimg} onClick={() => navigate(`/product/${product.pid}`, { state: { product } })}>
                <img src={product.img} alt={product.pname} />
              </div>
              <div className={styles.info}>
                <h3 className={styles.pname} onClick={() => navigate(`/product/${product.pid}`, { state: { product } })}>{product.pname}</h3>
                <p><strong>Price:</strong> ${product.price}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <button className={styles.btn} onClick={() => handleRemove(product.pid)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default Wishlist;