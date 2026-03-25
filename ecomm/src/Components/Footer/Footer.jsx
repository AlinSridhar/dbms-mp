import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; 2026 E-Commerce. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;