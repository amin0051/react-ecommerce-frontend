
import React, { useContext } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Logo from '../../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/Cart';

const Header = () => {

    const { getQty } = useContext(CartContext);

    const handleSearch = (e) => {
        e.preventDefault();

        const searchValue = e.target.elements.search.value.trim();

        if (searchValue !== '') {
            window.location.href = `/shop?search=${encodeURIComponent(searchValue)}`;
        }
    };

    return (
        <header className="header-bg">

            {/* Top Header */}
            <div className="top-header">
                <div className="container top-header-content">

                    <div className="top-right">
                        <Link to="/account">HELP & SUPPORT</Link>
                        <Link to="/account/orders">MY ORDERS</Link>
                        <Link to="/account/login">LOGIN</Link>
                        <Link to="/account/register">SIGN UP</Link>
                    </div>

                </div>
            </div>

            {/* Main Header */}
            <div className="main-header">

                <div className="container">

                    <Navbar expand="lg">

                        {/* Logo */}
                        <Navbar.Brand as={Link} to="/">
                            <img
                                src={Logo}
                                alt="Logo"
                                className="header-logo"
                            />
                        </Navbar.Brand>

                        {/* Search */}
                        <form
                            className="search-box"
                            onSubmit={handleSearch}
                        >

                            <input
                                type="text"
                                name="search"
                                placeholder="Search in our store"
                            />

                            <button type="submit">
                                <i className="bi bi-search"></i>
                            </button>

                        </form>

                        {/* Mobile Toggle */}
                        <Navbar.Toggle aria-controls="main-navbar" />

                        <Navbar.Collapse id="main-navbar">

                            <div className="nav-right">

                                {/* Cart / Bag */}
                                <Link to="/cart" className="cart-link">

                                    <span className="cart-count">
                                        {getQty()}
                                    </span>

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="27"
                                        height="27"
                                        fill="currentColor"
                                        viewBox="0 0 16 16"
                                    >
                                        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1z" />
                                        <path d="M3 4h10l1 10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1L3 4zm1.05 1-.8 9h9.5l-.8-9h-7.9z" />
                                    </svg>

                                </Link>

                            </div>

                        </Navbar.Collapse>

                    </Navbar>

                </div>

            </div>

        </header>
    );
};

export default Header;
