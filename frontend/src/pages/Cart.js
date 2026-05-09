import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const cart =
    JSON.parse(localStorage.getItem("cart")) || [];

  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price,
    0
  );

  const placeOrder = async () => {
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/api/orders",
        {
          products: cart,
          totalAmount
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Order Placed Successfully");

      localStorage.removeItem("cart");

      navigate("/orders");
    } catch (error) {
      alert("Please Login");
    }
  };

  return (
    <div className="container">
      <h1 className="title">Shopping Cart</h1>

      {cart.length === 0 ? (
        <h2>Cart is Empty</h2>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map((item, index) => (
              <div key={index} className="cart-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          <h2>Total: ₹{totalAmount}</h2>

          <button
            className="checkout-btn"
            onClick={placeOrder}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;