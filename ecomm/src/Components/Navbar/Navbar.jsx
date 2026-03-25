import { useNavigate } from 'react-router-dom';
import styles from "./Navbar.module.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <h1 className={styles.logo} onClick={() => navigate('/main')} style={{ cursor: 'pointer' }}>Ecomms</h1>
        <div className={styles.right}>
          <button className={styles.btn} onClick={() => navigate('/myorders')}>My Orders</button>
          <button className={styles.btn} onClick={() => navigate('/wishlist')}>Wishlist</button>
          <button className={styles.btn} onClick={() => navigate('/sell')}>Sell</button>
          <button className={styles.logout} onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
