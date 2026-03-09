import { useNavigate } from 'react-router-dom';
import styles from "./Main.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

function Main() {
  const navigate = useNavigate();

  // Dummy product data - this will be replaced with data from database later
  const products = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      image: "/placeholder-image.jpg",
      price: "$79.99"
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      image: "/placeholder-image.jpg",
      price: "$199.99"
    },
    {
      id: 3,
      name: "Gaming Mechanical Keyboard",
      image: "/placeholder-image.jpg",
      price: "$129.99"
    },
    {
      id: 4,
      name: "4K Ultra HD Monitor",
      image: "/placeholder-image.jpg",
      price: "$349.99"
    },
    {
      id: 5,
      name: "Wireless Charging Pad",
      image: "/placeholder-image.jpg",
      price: "$29.99"
    },
    {
      id: 6,
      name: "Portable Power Bank",
      image: "/placeholder-image.jpg",
      price: "$49.99"
    }
  ];

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>Our Products</h1>
        <div className={styles.productsGrid}>
          {products.map(product => (
            <div 
              key={product.id} 
              className={styles.productCard}
              onClick={() => handleProductClick(product.id)}
            >
              <div className={styles.productImage}>
                <span>Product Image</span>
              </div>
              <div className={styles.productInfo}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productPrice}>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Main;