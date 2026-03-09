import { useState } from 'react';
import styles from "./Dashboard.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

function Dashboard() {
  const [quantity, setQuantity] = useState(1);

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
            <h2>Product Name</h2>
            <p className={styles.price}>$99.99</p>
            <p className={styles.description}>
              This is a dummy product description. This section can be connected to a database later
              to display real product information including name, price, description, specifications,
              and other details.
            </p>
            <div className={styles.specifications}>
              <h3>Specifications:</h3>
              <ul>
                <li>Feature 1: Value 1</li>
                <li>Feature 2: Value 2</li>
                <li>Feature 3: Value 3</li>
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
            <button className={styles.addToCartBtn}>Add to Cart</button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;
