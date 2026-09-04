import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import anime from 'animejs';
import './ProductListing.css';
import { toast, ToastContainer } from 'react-toastify';

const ProductListing = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]); // ✅ Always array
  const { addToCart } = useCart();
  const productCardsRef = useRef([]);
  const titleRef = useRef(null);

  // ✅ Fetch Products (Correct Structure)













useEffect(() => {
  const fetchProducts = async () => {
    try {
      const query = searchParams.get("q") || "";
          const DBRul = process.env.REACT_APP_DBURL
      const url = query
        ? `${DBRul}product/search?q=${query}`
        : `${DBRul}product/search`;

      const response = await fetch(url);
      const data = await response.json();
    
      setProducts(data?.data?.items || []);
    } catch (err) {
      console.error(err);
    }
  };

  fetchProducts();
}, [searchParams.toString()]);

  // ✅ Product Card Animation
useEffect(() => {
  const validElements = productCardsRef.current.filter(Boolean); // 🔥 FIX

  if (validElements.length > 0) {
    anime({
      targets: validElements,
      opacity: [0, 1],
      translateY: [50, 0],
      scale: [0.8, 1],
      delay: anime.stagger(100),
      duration: 800,
      easing: 'easeOutElastic(1, .8)'
    });
  }
}, [products]);

  // ✅ Title Animation
  useEffect(() => {
    if (titleRef.current) {
      anime({
        targets: titleRef.current,
        opacity: [0, 1],
        translateY: [-30, 0],
        duration: 800,
        easing: 'easeOutExpo'
      });
    }
  }, []);

  // ✅ Add To Cart (Backend Structure Friendly)

const handleAddToCart = async (product, e) => {
  e.preventDefault();
  e.stopPropagation();

  try {
    // 🔥 context use करो (main fix)
   const data =  await addToCart(product, 1);
 if (data.status == "success") {


  toast.success("Product added to cart 🛒");
}else{
  console.log("data nahi he ")
}

    console.log("Added to cart");






    const button = e.currentTarget;

    anime({
      targets: button,
      scale: [1, 1.3, 1],
      rotate: [0, -10, 10, 0],
      duration: 600,
      easing: 'easeOutElastic(1, .8)'
    });

  } catch (err) {
    console.error("Add error:", err);
  }
};

  return (
    <>
 
    <div className="products-grid">
      {products.length === 0 ? (
        <p>No Products Found</p>
      ) : (
        products.map((product, index) => (
          <div
            key={product.id}
            ref={el => productCardsRef.current[index] = el}
            className="product-card"
          >
            <Link to={`/product/${product.id}`} className="product-link">
              <div className="product-image-container">
                <img
                  src={product.product_img}
                  alt={product.product_name}
                  className="product-image"
                />
                   <h1>sdfghjkl</h1>
              </div>

              <div className="product-info">
                <h3 className="product-name">
                  {product.product_name}
                </h3>

                <p className="product-size">
                  {product.product_size} {product.product_unit}
                </p>

                <p className="product-price">
                  ₹{Number(product.product_price).toFixed(2)}
                </p>
              </div>
            </Link>

            <button
              onClick={(e) => handleAddToCart(product, e)}
              className="add-to-cart-btn"
            >
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
    <ToastContainer 
    
    
    position="bottom-right"
  autoClose={2000}
  hideProgressBar={false}
  newestOnTop
  closeOnClick
  pauseOnHover
  theme="colored"
   
  toastClassName="custom-toast"
  />
    </>
  );
};

export default ProductListing;






// voiler plate jo sttructure resusable hota he 
