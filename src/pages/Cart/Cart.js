import { useCallback, useEffect, useState } from "react";
import {
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  Trash2
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const navigate = useNavigate();

  const Dburl = process.env.REACT_APP_DBURL;

  // =========================================
  // FETCH CART ITEMS
  // =========================================

  const fetchCartItems = useCallback(async () => {
    try {
      const response = await fetch(`${Dburl}cart/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      const result = await response.json();

      if (result.success) {
        const formattedCart = result.data
          .filter((item) => item.product_qty > 0)
          .map((item) => ({
            id: item.id,
            name: item.product.product_name,
            image: item.product.product_img,
            price: item.product.product_price,
            quantity: item.product_qty,
            size: item.product.product_size,
            category: item.product.cat_id,
            itemTotal:
              item.product.product_price * item.product_qty
          }));

        setCartItems(formattedCart);
        setTotalAmount(result.totalAmount);
      }
    } catch (err) {
      console.error("Error fetching cart items:", err);
    }
  }, [Dburl]);

  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

  // =========================================
  // UPDATE QUANTITY
  // =========================================

  const updateQuantity = async (
    itemId,
    type,
    currentQty
  ) => {
    try {
      // Quantity 1 se minus karne par item remove
      if (type === "minus" && currentQty === 1) {
        await removeFromCart(itemId);
        return;
      }

      const response = await fetch(
        `${Dburl}cart/${itemId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`
          },
          body: JSON.stringify({
            updateFlag: type
          })
        }
      );

      const result = await response.json();

     if (response.ok && result.success) {
  setCartItems((prev) =>
    prev.map((item) => {
      if (item.id !== itemId) return item;

      const newQuantity =
        type === "plus"
          ? item.quantity + 1
          : item.quantity - 1;

      return {
        ...item,
        quantity: newQuantity,
        itemTotal: item.price * newQuantity,
      };
    })
  );

  setTotalAmount((prev) =>
    type === "plus"
      ? prev + cartItems.find((item) => item.id === itemId).price
      : prev - cartItems.find((item) => item.id === itemId).price
  );
}
    } catch (err) {
      console.error("Quantity update error:", err);
    }
  };

  // =========================================
  // REMOVE ITEM
  // =========================================

  const removeFromCart = async (itemId) => {
    try {
      const response = await fetch(
        `${Dburl}cart/${itemId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem(
              "token"
            )}`
          }
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setCartItems((prev) =>
          prev.filter((item) => item.id !== itemId)
        );

        fetchCartItems();
      }
    } catch (err) {
      console.error("Remove cart item error:", err);
    }
  };

  // =========================================
  // EMPTY CART
  // =========================================

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="cart-container">

          {/* Empty Cart Header */}

          <div className="cart-header">
            <div>
              <span className="cart-subtitle">
                YOUR ORDER
              </span>

              <h1 className="cart-title">
                Your Cart
              </h1>

              <p className="cart-description">
                Freshness is just a click away.
              </p>
            </div>

            <div className="cart-bag-icon">
              <ShoppingBag size={26} />
              <span>0</span>
            </div>
          </div>

          {/* Empty Cart */}

          <div className="empty-cart">

            <div className="empty-cart-decoration decoration-one">
              🍊
            </div>

            <div className="empty-cart-decoration decoration-two">
              🍋
            </div>

            <div className="empty-cart-icon">
              <ShoppingBag
                size={52}
                strokeWidth={1.5}
              />
            </div>

            <span className="empty-cart-label">
              NOTHING HERE YET
            </span>

            <h2>
              Your cart is feeling thirsty!
            </h2>

            <p>
              Discover our fresh, healthy and delicious
              juices and add your favourites to the cart.
            </p>

            <Link
              to="/products"
              className="shop-button"
            >
              <span>Explore Fresh Juices</span>
              <ArrowRight size={19} />
            </Link>

            <div className="empty-cart-features">
              <span>🌿 100% Natural</span>
              <span>🍊 Fresh Daily</span>
              <span>🚚 Fast Delivery</span>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // =========================================
  // CART
  // =========================================

  return (
    <div className="cart">
      <div className="cart-container">

        {/* Header */}

        <div className="cart-header">

          <div>
            <span className="cart-subtitle">
              YOUR ORDER
            </span>

            <h1 className="cart-title">
              Your Cart
            </h1>

            <p className="cart-description">
              Fresh juices, ready to make your day healthier.
            </p>
          </div>

          <div className="cart-bag-icon">
            <ShoppingBag size={26} />
            <span>{cartItems.length}</span>
          </div>

        </div>

        <div className="cart-content">

          {/* Cart Items */}

          <div className="cart-items">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="cart-item"
              >

                <div className="cart-item-image">
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                </div>

                <div className="cart-item-details">

                  <h3 className="cart-item-name">
                    {item.name}
                  </h3>

                  <p className="cart-item-size">
                    Size:{" "}
                    <strong>{item.size}</strong>
                  </p>

                  <div className="cart-item-bottom">

                    <div className="quantity-control-inline">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            "minus",
                            item.quantity
                          )
                        }
                      >
                        <Minus size={15} />
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            "plus",
                            item.quantity
                          )
                        }
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                    <span className="cart-item-price">
                      ₹{item.price}
                    </span>

                  </div>

                </div>

                <div className="cart-item-right">

                  <span className="cart-item-total">
                    ₹{item.itemTotal}
                  </span>

                  <button
                    className="remove-item"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>
            ))}

          </div>

          {/* Summary */}

          <div className="cart-summary">

            <div className="summary-header">
              <h2>Order Summary</h2>

              <span>
                {cartItems.length} Items
              </span>
            </div>

            <div className="summary-divider" />

            <div className="summary-row">
              <span>Total Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalAmount}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span className="free">
                FREE
              </span>
            </div>

            <div className="summary-divider" />

            <div className="summary-row total-row">
              <span>Total Amount</span>

              <strong>
                ₹{totalAmount}
              </strong>
            </div>

            <button
              onClick={() =>
                navigate("/checkout")
              }
              className="checkout-button"
            >
              Proceed to Checkout

              <ArrowRight size={19} />
            </button>

            <Link
              to="/products"
              className="continue-shopping"
            >
              Continue Shopping
            </Link>

            <div className="secure-checkout">
              🔒 Secure & safe checkout
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;