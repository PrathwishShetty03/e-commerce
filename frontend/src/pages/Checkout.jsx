import { useContext, useState } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Checkout = ({ cart }) => {
  const { token } = useContext(AuthContext);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // 🔐 If not logged in
  if (!token) {
    return (
      <div className="container">
        <h2>Please login to continue</h2>
        <button onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  const placeOrder = async () => {
    try {
      console.log("Cart:", cart);

      const formatted = cart.map((item) => ({
        product: item._id,
        quantity: 1,
      }));

      const res = await API.post(
        "/orders",
        { products: formatted },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Order Response:", res.data);

      setMessage("✅ Order placed successfully!");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage("❌ Error placing order");
    }
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} className="card">
              <p><strong>{item.name}</strong></p>
              <p>₹{item.price}</p>
            </div>
          ))}

          <button onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}

      <p>{message}</p>
    </div>
  );
};

export default Checkout;