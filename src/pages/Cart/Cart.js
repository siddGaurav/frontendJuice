import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Cart.css';


const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const navigate = useNavigate();

  // ✅ Fetch cart items
  const fetchCartItems = async () => {
    try {
      const response = await fetch('http://localhost:8081/api/v1/cart/', {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
      });

      const result = await response.json();
      

      if (result.success) {
        const formattedCart = result.data
  .filter((item) => item.product_qty > 0) // 🔥 yaha fix
  .map((item) => ({
    id: item.id,
    name: item.product.product_name,
    image: item.product.product_img,
    price: item.product.product_price,
    quantity: item.product_qty,
    size: item.product.product_size,
    category: item.product.cat_id,
    itemTotal: item.product.product_price * item.product_qty
  }));

        setCartItems(formattedCart);
        setTotalAmount(result.totalAmount); // ✅ Total set here
      }

    } catch (err) {
      console.error("Error fetching cart items:", err);
    }
  };

  // ✅ First load only (no infinite)
  useEffect(() => {
    fetchCartItems();
  }, []);

  // ✅ Quantity update
 const updateQuantity = async (itemId, type, currentQty) => {
  try {
    if (type === "minus" && currentQty === 1) {
      // 🔥 direct UI se hata do
      setCartItems(prev => prev.filter(item => item.id !== itemId));
    }

    const response = await fetch(`http://localhost:8081/api/v1/cart/${itemId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({
        updateFlag: type
      })
    });

    if (response.ok) {
      fetchCartItems(); // sync backend
    }

  } catch (err) {
    console.error(err);
  }
};

  // 🛑 Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="cart-container">
          <h1 className="cart-title">Your Cart</h1>
          <div className="empty-cart">
            <div className="empty-cart-icon">🥤</div>
            <h2>Your cart is empty</h2>
            <Link to="/products" className="shop-button">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-container">
        <h1 className="cart-title">Your Cart</h1>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p>Size: {item.size}</p>

                  <div className="price-quantity-row">
                    <div className="quantity-control-inline">
                      <button onClick={() => updateQuantity(item.id, "minus")}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, "plus")}>+</button>
                      <span className="cart-item-price">₹{item.price}</span>
                    </div>
                  </div>
                </div>

                <div className="cart-item-total">
                  ₹{item.itemTotal}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items:</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="summary-row total-row">
              <span>Total Amount:</span>
              <span>₹{totalAmount}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="checkout-button"
            >
              Proceed to Checkout
            </button>

            <Link to="/products" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;