import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import styles from "./MyOrders.module.css";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";
function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [summary, setSummary] = useState({ order_count: 0, total_spent: 0 });
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [editQuantity, setEditQuantity] = useState(1);
  const userid = localStorage.getItem('userid');
  const fetchOrders = () => {
    axios.get(`http://localhost:3001/myorders/${userid}`)
      .then(r => setOrders(r.data));
  };
  const fetchSummary = () => {
    axios.get(`http://localhost:3001/myorders/${userid}/summary`)
      .then(r => setSummary(r.data));
  };
  useEffect(() => { fetchOrders(); fetchSummary(); }, []);
  const handleCancelOrder = (orderid) => {
    axios.delete(`http://localhost:3001/orders/${orderid}`)
      .then(() => { fetchOrders(); fetchSummary(); });
  };
  const handleSaveQuantity = (orderid) => {
    axios.put(`http://localhost:3001/orders/${orderid}`, { quantity: editQuantity })
      .then(() => { setEditingOrderId(null); fetchOrders(); fetchSummary(); });
  };
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>My Orders</h1>
        <div className={styles.sbanner}>
          <div className={styles.scard}>
            <span className={styles.sval}>{summary.order_count}</span>
            <span className={styles.slbl}>Total Orders</span>
          </div>
          <div className={styles.sdiv} />
          <div className={styles.scard}>
            <span className={styles.sval}>₹{Number(summary.total_spent || 0).toFixed(2)}</span>
            <span className={styles.slbl}>Total Spent</span>
          </div>
        </div>
        <div className={styles.list}>
          {orders.map(order => (
            <div key={order.orderid} className={styles.card}>
              <div className={styles.pimg} onClick={() => navigate(`/product/${order.pid}`)}>
                <img src={order.img} alt={order.pname} />
              </div>
              <div className={styles.info}>
                <h3 className={styles.pname} onClick={() => navigate(`/product/${order.pid}`)}>{order.pname}</h3>
                <div className={styles.qrow}>
                  <strong>Quantity:</strong>
                  {editingOrderId === order.orderid ? (
                    <div className={styles.eqcnt}>
                      <button className={styles.qbtn} onClick={() => setEditQuantity(q => Math.max(1, q - 1))}>−</button>
                      <input type="number" min="1" value={editQuantity}
                        onChange={e => setEditQuantity(Number(e.target.value))} className={styles.qinp} />
                      <button className={styles.qbtn} onClick={() => setEditQuantity(q => q + 1)}>+</button>
                      <button className={styles.sbtn} onClick={() => handleSaveQuantity(order.orderid)}>Save</button>
                      <button className={styles.xbtn} onClick={() => setEditingOrderId(null)}>✕</button>
                    </div>
                  ) : (
                    <span className={styles.qdisp}>
                      {order.quantity}
                      <button className={styles.ebtn} onClick={() => { setEditingOrderId(order.orderid); setEditQuantity(order.quantity); }}>✏️ Edit</button>
                    </span>
                  )}
                </div>
                <p><strong>Total Price:</strong> ₹{order.total_price}</p>
                <button className={styles.cbtn} onClick={() => handleCancelOrder(order.orderid)}>Cancel Order</button>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
export default MyOrders;