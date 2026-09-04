import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import anime from 'animejs';
import { useLocation } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { getCartItemCount, cartItems } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const cartItemCount = getCartItemCount();
  const location = useLocation();
  
  const navRef = useRef(null);
  const menuItemsRef = useRef([]);
  const cartIconRef = useRef(null);
  const prevCartCountRef = useRef(cartItemCount);

  // Scroll effect - transparent to white
  // useEffect(() => {
  //   const handleScroll = () => {
  //     if (window.scrollY > 50) {
  //       setIsScrolled(true);
  //     } else {
  //       setIsScrolled(false);
  //     }
  //   };

  //   window.addEventListener('scroll', handleScroll);
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, []);

  // Animate menu items on mount
  // useEffect(() => {
  //   anime({
  //     targets: menuItemsRef.current,
  //     opacity: [0, 1],
  //     translateY: [-20, 0],
  //     delay: anime.stagger(100),
  //     duration: 800,
  //     easing: 'easeOutExpo'
  //   });
  // }, []);

  // Cart shake animation when item added



// console.log(searchQuery,"data")


  useEffect(() => {
    if (cartItemCount > prevCartCountRef.current && cartIconRef.current) {
      anime({
        targets: cartIconRef.current,
        scale: [1, 1.3, 1],
        rotate: [0, -10, 10, 0],
        duration: 600,
        easing: 'easeOutElastic(1, .8)'
      });
    }
    prevCartCountRef.current = cartItemCount;
  }, [cartItemCount]);



useEffect(() => {
  const delay = setTimeout(() => {
    const query = searchQuery.trim();

    // 🔥 ONLY run on search pages
    // if (
    //   location.pathname !== "/" &&
    //   location.pathname !== "/products"
    // ) {
    //   return; // ❌ don't redirect from product details
    // }
    if(location.pathname !== "/" && location.pathname !== "/products"){
      return;
    }

    
    if (location.pathname === "/products") {
      if (query) {
        navigate(`/products?q=${encodeURIComponent(query)}`);
      } else {
        navigate(`/products`);
      }
    } else {
      if (query) {
        navigate(`/?q=${encodeURIComponent(query)}`);
      } else {
        navigate(`/`);
      }
    }

  }, 400);

  return () => clearTimeout(delay);
}, [searchQuery, location.pathname]);

  // Animate underline on hover
  const handleLinkHover = (e) => {
    const underline = e.currentTarget.querySelector('.nav-underline');
    if (underline) {
      anime({
        targets: underline,
        width: '100%',
        duration: 300,
        easing: 'easeOutQuad'
      });
    }
  };



  console.log(user, "name to aagya")
  const handleLinkLeave = (e) => {
    const underline = e.currentTarget.querySelector('.nav-underline');
    if (underline) {
      anime({
        
        targets: underline,
        width: '0%',
        duration: 300,
        easing: 'easeOutQuad'
      });
    }
  };
  

  const handleSearch = (e) => {
    
    e.preventDefault();
     
    // if (searchQuery.trim()) {
    //   navigate(`/products?q=${encodeURIComponent(searchQuery)}`);
    //   setSearchQuery('');
    //   setShowSearch(false);
     
    // }
  };




  const handleLogout = () => {
    logout();

    navigate('/');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) {
      anime({
        targets: '.mobile-menu-list li',
        opacity: [0, 1],
        translateX: [-50, 0],
        delay: anime.stagger(100),
        duration: 400,
        easing: 'easeOutExpo'
      });
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (!showSearch) {
      setTimeout(() => {
        anime({
          targets: '.search-input-expanded',
          width: [0, '100%'],
          opacity: [0, 1],
          duration: 500,
          easing: 'easeOutExpo'
        });
      }, 100);
    }
  };







    // <nav ref={navRef} className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
    //   <div className="navbar-container">
    //     {/* Left: Logo */}
    //     <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
    //       <span className="logo-text">Fresh Juice Store</span>
    //     </Link>

    //     {/* Center: Menu Links */}
    //     <ul className="navbar-menu">
    //       {['Home', 'Shop', 'About', 'Blog', 'Contact'].map((item, index) => {
    //         const path = item === 'Home' ? '/' : item === 'Shop' ? '/products' : `/${item.toLowerCase()}`;
    //         return (
    //           <li
    //             key={item}
    //             ref={el => menuItemsRef.current[index] = el}
    //           >
    //             <Link
    //               to={path}
    //               className="nav-link"
    //               onClick={closeMobileMenu}
    //               onMouseEnter={handleLinkHover}
    //               onMouseLeave={handleLinkLeave}
    //             >
    //               {item}
    //               <span className="nav-underline"></span>
    //             </Link>
    //           </li>
    //         );
    //       })}
    //     </ul>

    //     {/* Right: Icons */}
    //     <div className="navbar-icons">
    //       {/* Search Icon */}
    //       <button
    //         className="icon-button search-icon-btn"
    //         onClick={toggleSearch}
    //         aria-label="Search"
    //       >
    //         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //           <circle cx="11" cy="11" r="8"></circle>
    //           <path d="m21 21-4.35-4.35"></path>
    //         </svg>
    //       </button>


    //       {/* User Account Icon */}
    //       {isAuthenticated ? (
    //         <div className="user-dropdown">
    //           <button className="icon-button user-icon-btn" aria-label="Account">
    //             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //               <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    //               <circle cx="12" cy="7" r="4"></circle>
    //             </svg>
    //           </button>
    //           <div className="user-dropdown-menu">
    //             <span className="user-name">Hi, {user || 'User'}</span>
    //             <button onClick={handleLogout} className="logout-btn">
    //               Logout
    //             </button>
    //           </div>
    //         </div>
    //       ) : (
    //         <Link to="/login" className="icon-button user-icon-btn" aria-label="Login">
    //           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //             <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    //             <circle cx="12" cy="7" r="4"></circle>
    //           </svg>
    //         </Link>
    //       )}

    //       {/* Cart Icon */}
    //       <Link
    //         to="/cart"
    //         className="icon-button cart-icon-btn"
    //         aria-label="Cart"
    //         ref={cartIconRef}
    //       >
    //         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //           <circle cx="9" cy="21" r="1"></circle>
    //           <circle cx="20" cy="21" r="1"></circle>
    //           <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    //         </svg>
    //         {cartItemCount > 0 && (
    //           <span className="cart-badge">{cartItemCount}</span>
    //         )}
    //       </Link>

    //       {/* Hamburger Menu (Mobile) */}
    //       <button
    //         className="icon-button hamburger-btn"
    //         onClick={toggleMobileMenu}
    //         aria-label="Menu"
    //       >
    //         <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
    //         <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
    //         <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
    //       </button>
    //     </div>
    //   </div>

    //   {/* Search Bar (Expandable) */}
    //   {showSearch && (
    //     <div className="search-bar-expanded">
    //       <form onSubmit={handleSearch} className="search-form">
    //         <input
    //           type="text"
    //           placeholder="Search juices..."
    //           value={searchQuery}
    //           onChange={(e) => setSearchQuery(e.target.value)}
    //           className="search-input-expanded"
    //           autoFocus
    //         />
    //         <button type="submit" className="search-submit-btn">
    //           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //             <circle cx="11" cy="11" r="8"></circle>
    //             <path d="m21 21-4.35-4.35"></path>
    //           </svg>
    //         </button>
    //         <button
    //           type="button"
    //           onClick={() => setShowSearch(false)}
    //           className="search-close-btn"
    //           aria-label="Close search"
    //         >
    //           ×
    //         </button>
    //       </form>
    //     </div>
    //   )}

    //   {/* Mobile Menu */}
    //   <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
    //     <ul className="mobile-menu-list">
    //       <li>
    //         <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>
    //           Home
    //         </Link>
    //       </li>
    //       <li>
    //         <Link to="/products" className="mobile-nav-link" onClick={closeMobileMenu}>
    //           Shop
    //         </Link>
    //       </li>
    //       <li>
    //         <Link to="/about" className="mobile-nav-link" onClick={closeMobileMenu}>
    //           About
    //         </Link>
    //       </li>
    //       <li>
    //         <Link to="/blog" className="mobile-nav-link" onClick={closeMobileMenu}>
    //           Blog
    //         </Link>
    //       </li>
    //       <li>
    //         <Link to="/contact" className="mobile-nav-link" onClick={closeMobileMenu}>
    //           Contact
    //         </Link>
    //       </li>
    //       {isAuthenticated ? (
    //         <>
    //           <li>
    //             <span className="mobile-user-name">Hi, {user?.name || 'User'}</span>
    //           </li>
    //           <li>
    //             <button onClick={handleLogout} className="mobile-logout-btn">
    //               Logout
    //             </button>
    //           </li>
    //         </>
    //       ) : (
    //         <>
    //           <li>
    //             <Link to="/login" className="mobile-nav-link" onClick={closeMobileMenu}>
    //               Login
    //             </Link>
    //           </li>
    //           <li>
    //             <Link to="/register" className="mobile-nav-link" onClick={closeMobileMenu}>
    //               Register
    //             </Link>
    //           </li>
    //         </>
    //       )}
    //     </ul>
    //   </div>
    // </nav>

    return (
  <nav ref={navRef} className={`navbar ${isScrolled ? 'scrolled' : ''}`}>

    {/* 🔥 Top Strip */}
    {/* <div className="top-strip">
      Get it in 10 min, order now →
    </div> */}

    {/* 🔥 Main Navbar */}
    <div className="navbar-container">

      {/* Logo */}
      <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
    <h1 className="juice-logo">
  Juice<span>Look</span><b>.</b>
</h1>
      </Link>

      {/* 🔥 Center Search */}
      <div className="navbar-search">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search juices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>

      {/* Icons */}
      <div className="navbar-icons">

        {/* User */}
        {isAuthenticated ? (
          <div className="user-dropdown">
            <button className="icon-button user-icon-btn">
              👤
            </button>
            <div className="user-dropdown-menu">
              <span className="user-name">Hi, {user || 'User'}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </div>
        ) : (
          <Link to="/login" className="icon-button user-icon-btn">
            👤
          </Link>
        )}

        {/* Cart */}
        <Link to="/cart" className="icon-button cart-icon-btn" ref={cartIconRef}>
          🛒
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </Link>

        {/* Mobile Menu */}
        <button className="icon-button hamburger-btn" onClick={toggleMobileMenu}>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </div>

    {/* 🔥 Bottom Menu */}
    <ul className="navbar-menu-bottom">
      {['Home', 'Shop', 'About', 'Blog', 'Contact'].map((item, index) => {
        const path =
          item === 'Home'
            ? '/'
            : item === 'Shop'
            ? '/products'
            : `/${item.toLowerCase()}`;

        return (
          <li key={item}>
            <Link
              to={path}
              className="nav-link"
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
            >
              {item}
              <span className="nav-underline"></span>
            </Link>
          </li>
        );
      })}
    </ul>

    {/* Mobile Menu SAME (no change) */}
    <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
      {/* same code */}
    </div>

  </nav>
  );
};

export default Navbar;
