import { useNavigate } from 'react-router-dom';
import styles from "./Main.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
import { useEffect, useState } from 'react';
import axios from 'axios'
function Main() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    let url = 'http://localhost:3001/products';
    if (sortOrder !== 'default')
      url += `?sort=${sortOrder}`;    
    axios.get(url)
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
      });
  }, [sortOrder]);
  const handleProductClick = (product) => {
    navigate(`/product/${product.pid}`, { state: { product } });
  };
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.hdr}>
          <h1 className={styles.title}>Our Products</h1>
          <div className={styles.sortwrap}>
            <label htmlFor="sort" className={styles.slbl}>Sort By Price:</label>
            <select 
              id="sort" 
              className={styles.sel} 
              value={sortOrder} 
              onChange={(e) => setSortOrder(e.target.value)}>
              <option value="default">Default</option>
              <option value="low">Low to High</option>
              <option value="high">High to Low</option>
            </select>
          </div>
        </div>
        <div className={styles.grid}>
          {products.map(product => (
            <div 
              key={product.pid} 
              className={styles.card}
              onClick={() => handleProductClick(product)}>
              <div className={styles.pimg}>
                <img src={product.img} alt={product.pname} />
              </div>
              <div className={styles.pinfo}>
                <h3 className={styles.pname}>{product.pname}</h3>
                <p className={styles.pprice}>${product.price}</p>
              </div>
            </div>))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default Main;