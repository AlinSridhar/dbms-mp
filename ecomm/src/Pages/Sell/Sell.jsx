import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from "./Sell.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
function Sell() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ pname: '', description: '', category: '', price: '', img: '' });
  const handleChange = e => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:3001/sell', formData).then(() => navigate('/main'));
  };
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>Sell a Product</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.grp}>
            <label>Product Name</label>
            <input type="text" name="pname" maxLength="50" value={formData.pname} onChange={handleChange} className={styles.inp} required />
          </div>
          <div className={styles.grp}>
            <label>Category</label>
            <input type="text" name="category" maxLength="30" value={formData.category} onChange={handleChange} className={styles.inp}/>
          </div>
          <div className={styles.grp}>
            <label>Price ($)</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} className={styles.inp} required />
          </div>
          <div className={styles.grp}>
            <label>Image Link</label>
            <input type="url" name="img" maxLength="250" value={formData.img} onChange={handleChange} className={styles.inp} required />
          </div>
          <div className={styles.grp}>
            <label>Description</label>
            <textarea name="description" maxLength="250" value={formData.description} onChange={handleChange} className={styles.ta}/>
          </div>
          <button type="submit" className={styles.btn}>List Product For Sale</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
export default Sell;