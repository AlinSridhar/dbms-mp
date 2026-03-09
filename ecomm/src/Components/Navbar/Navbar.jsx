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
        <div className={styles.left}>
          <input type="text" placeholder="Search..." className={styles.searchBar} />
        </div>
        <h1 className={styles.logo}>Freshly</h1>
        <div className={styles.right}>
          <button className={styles.btn}>Add to Cart</button>
          <button className={styles.btn}>User</button>
          <button className={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
