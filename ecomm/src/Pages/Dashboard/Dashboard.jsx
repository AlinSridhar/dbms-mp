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

  // Product data - this will be replaced with database calls later
  const productsData = {
    1: {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: "$79.99",
      description: "High-quality wireless Bluetooth headphones with noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals.",
      specifications: [
        "Bluetooth 5.0 connectivity",
        "30-hour battery life",
        "Active noise cancellation",
        "Comfortable over-ear design",
        "Built-in microphone for calls"
      ]
    },
    2: {
      id: 2,
      name: "Smart Fitness Watch",
      price: "$199.99",
      description: "Advanced smartwatch with heart rate monitoring, GPS tracking, and multiple fitness modes. Track your workouts and stay connected on the go.",
      specifications: [
        "Heart rate monitoring",
        "GPS and GLONASS tracking",
        "Water resistant up to 50m",
        "7-day battery life",
        "Sleep tracking and analysis"
      ]
    },
    3: {
      id: 3,
      name: "Gaming Mechanical Keyboard",
      price: "$129.99",
      description: "Professional gaming keyboard with mechanical switches, RGB lighting, and anti-ghosting technology. Enhance your gaming experience with responsive keys.",
      specifications: [
        "Mechanical blue switches",
        "RGB backlighting with effects",
        "Anti-ghosting technology",
        "USB-C connectivity",
        "Durable aluminum frame"
      ]
    },
    4: {
      id: 4,
      name: "4K Ultra HD Monitor",
      price: "$349.99",
      description: "27-inch 4K Ultra HD monitor with stunning visuals, perfect for gaming, video editing, and professional work. Experience crystal-clear display quality.",
      specifications: [
        "27-inch 4K UHD display",
        "3840 x 2160 resolution",
        "HDR10 support",
        "144Hz refresh rate",
        "Multiple connectivity options"
      ]
    },
    5: {
      id: 5,
      name: "Wireless Charging Pad",
      price: "$29.99",
      description: "Fast wireless charging pad compatible with all Qi-enabled devices. Charge your smartphone quickly and conveniently without cables.",
      specifications: [
        "Qi wireless charging standard",
        "10W fast charging",
        "LED charging indicator",
        "Non-slip surface",
        "Compact and portable design"
      ]
    },
    6: {
      id: 6,
      name: "Portable Power Bank",
      price: "$49.99",
      description: "20000mAh portable power bank with fast charging capabilities. Keep your devices powered on the go with multiple output ports.",
      specifications: [
        "20000mAh capacity",
        "18W fast charging",
        "Dual USB output ports",
        "Type-C input/output",
        "LED battery indicator"
      ]
    }
  };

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
