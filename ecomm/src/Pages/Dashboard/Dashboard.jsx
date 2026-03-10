import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import styles from "./Dashboard.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

function Dashboard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    if (id && productsData[parseInt(id)]) {
      setProduct(productsData[parseInt(id)]);
    }
  }, [id]);

  const handleGoBack = () => {
    navigate('/main');
  };

  const handleAddReview = () => {
    if (reviewText.trim()) {
      const newReview = {
        id: Date.now(),
        text: reviewText,
        timestamp: new Date().toLocaleDateString()
      };
      setReviews([newReview, ...reviews]);
      setReviewText('');
    }
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
    }
  };

  if (!product) {
    return (
      <div className={styles.container}>
        <Navbar />
        <main className={styles.main}>
          <button className={styles.backBtn} onClick={handleGoBack}>
            ← Back to Products
          </button>
          <h2>Product not found</h2>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.productContainer}>
          <div className={styles.imageSection}>
            <div className={styles.imagePlaceholder}>
              <span>Product Image</span>
            </div>
          </div>
          <div className={styles.detailsSection}>
            <button className={styles.backBtn} onClick={handleGoBack}>
              ← Back to Products
            </button>
            <h2>{product.name}</h2>
            <p className={styles.price}>{product.price}</p>
            <p className={styles.description}>
              {product.description}
            </p>
            <div className={styles.specifications}>
              <h3>Specifications:</h3>
              <ul>
                {product.specifications.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
            <div className={styles.quantitySection}>
              <label htmlFor="quantity">Quantity:</label>
              <div className={styles.quantityControls}>
                <button className={styles.quantityBtn} onClick={decreaseQuantity}>-</button>
                <input
                  type="number"
                  id="quantity"
                  value={quantity}
                  onChange={handleQuantityChange}
                  min="1"
                  className={styles.quantityInput}
                />
                <button className={styles.quantityBtn} onClick={increaseQuantity}>+</button>
              </div>
            </div>
            <div className={styles.actionButtons}>
              <button className={styles.addToCartBtn}>Add to Cart</button>
            </div>
            <div className={styles.reviewSection}>
              <h3>Customer Reviews</h3>
              <div className={styles.reviewInput}>
                <textarea
                  placeholder="Write your review here..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className={styles.reviewTextarea}
                />
                <button className={styles.submitReviewBtn} onClick={handleAddReview}>
                  Submit Review
                </button>
              </div>
              <div className={styles.reviewsList}>
                {reviews.length === 0 ? (
                  <p className={styles.noReviews}>No reviews yet. Be the first to review!</p>
                ) : (
                  reviews.map(review => (
                    <div key={review.id} className={styles.reviewCard}>
                      <p className={styles.reviewText}>{review.text}</p>
                      <p className={styles.reviewDate}>{review.timestamp}</p>
                    </div>
                  ))
                )}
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
