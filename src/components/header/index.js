import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./index.css";
import AppLogo from "../../assets/images/logo.png";
import bannerbg from "../../assets/images/banner-bg.png";

function Header() {
    const location = useLocation();
    const isWallet = location.pathname === '/wallet' || location.pathname === '/';

    return (
        <div style={isWallet ? { backgroundImage: `url(${bannerbg})` } : {}}>
            <div className="container">
                <nav className="navbar navbar-expand-lg navbar-light bg-light">
                    <Link className="navbar-brand" to="/">
                        <img src={AppLogo} alt="Logo" />
                    </Link>
                    <button 
                        className="navbar-toggler" 
                        type="button" 
                        data-toggle="collapse" 
                        data-target="#navbarSupportedContent" 
                        aria-controls="navbarSupportedContent" 
                        aria-expanded="false" 
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ml-auto">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Wallet</Link>
                                <p className="nikoloz">By Nikoloz</p>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </div>
    );
}

export default Header;