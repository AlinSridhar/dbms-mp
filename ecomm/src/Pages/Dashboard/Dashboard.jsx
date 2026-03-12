import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from "./Dashboard.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
function Dashboard() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [product, setProduct] = useState(location.state?.product || null);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const userid = localStorage.getItem('userid');
  useEffect(() => {
    if (!product) axios.get(`http://localhost:3001/products/${id}`).then(r => setProduct(r.data));
    axios.get(`http://localhost:3001/reviews/${id}`).then(r => setReviews(r.data));
  }, [id]);
  const handleAddReview = () => {
    axios.post('http://localhost:3001/reviews', { productid: id, userid, review: reviewText })
      .then(() => { axios.get(`http://localhost:3001/reviews/${id}`).then(r => setReviews(r.data)); setReviewText(''); });
  };
  const handleWishlist = () => {
    axios.post('http://localhost:3001/wishlist', { userid, productid: id });
  };
  const handleOrder = () => {
    axios.post('http://localhost:3001/order', {
      userid, productid: id, quantity,
      total_price: product.price * quantity
    }).then(() => navigate('/myorders'));
  };
  if (!product) return null;
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.cnt}>
          <div className={styles.imgcol}>
            <div className={styles.imgbox}><img src={product.img} alt={product.pname} /></div>
          </div>
          <div className={styles.info}>
            <h2>{product.pname}</h2>
            <p className={styles.price}>{product.price}</p>
            <p className={styles.desc}>{product.description}</p>
            <div className={styles.qtywrap}>
              <label htmlFor="quantity">Quantity:</label>
              <div className={styles.qtyrow}>
                <button className={styles.btn} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <input type="number" id="quantity" value={quantity}
                  onChange={e => setQuantity(Number(e.target.value))} min="1" className={styles.qtyin} />
                <button className={styles.btn} onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>
            <div className={styles.abtns}>
              <button className={styles.btnn} onClick={handleWishlist}>WISHLIST</button>
            </div>
            <div className={styles.abtns}>
              <button className={styles.btnn} onClick={handleOrder}>ORDER NOW</button>
            </div>
            <div className={styles.revbox}>
              <h3>Customer Reviews</h3>
              <div className={styles.revin}>
                <textarea placeholder="Write your review" value={reviewText}
                  onChange={e => setReviewText(e.target.value)} className={styles.rtxt}/>
                <button className={styles.rbtn} onClick={handleAddReview}>Submit Review</button>
              </div>
              <div className={styles.revlist}>
                {reviews.map((review, idx) => (
                  <div key={idx} className={styles.rcard}>
                    <div className={styles.rhead}><strong>{review.fname} {review.lname}</strong></div>
                    <p className={styles.rtxt2}>{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default Dashboard;