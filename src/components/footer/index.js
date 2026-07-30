import React from "react";
import { Link } from "react-router-dom";

import "./index.css";

function Footer() {
    return (
        <>
            <div className="footer_section layout_padding">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-sm-6">
                            <h3 className="useful_text">Our Company</h3>
                            <div className="footer_menu">
                                <ul>
                                    <li><Link to="/#/">Home</Link></li>
                                    <li><Link to="/#/about">About</Link></li>
                                    <li><Link to="/#/services">Services</Link></li>
                                    <li><Link to="#">Pricing</Link></li>
                                    <li><Link to="/#/blog">Blog</Link></li>
                                    <li><Link to="/#/contact">Contact</Link></li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-3 col-sm-6">
                            <h3 className="useful_text">Support</h3>
                            <div className="footer_menu">
                                <ul>
                                    <li><Link to="#">FAQ</Link></li>
                                    <li><Link to="#">Terms Of Services</Link></li>
                                    <li><Link to="#">404</Link></li>
                                    <li><Link to="#">Register</Link></li>
                                    <li><Link to="#">Login</Link></li>
                                    <li><Link to="#">Coming Soon</Link></li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-3 col-sm-6">
                            <h3 className="useful_text">Contact Us</h3>
                            <div className="location_text">
                                <ul>
                                    <li>
                                        <Link to="#">
                                            <span className="padding_left_10">
                                                <i className="fa fa-map-marker" aria-hidden="true"></i>
                                            </span>
                                            105 Todd Weaver Rd, Alto GA, 30510
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <span className="padding_left_10">
                                                <i className="fa fa-phone" aria-hidden="true"></i>
                                            </span>
                                            (802) 202-1022
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <span className="padding_left_10">
                                                <i className="fa fa-envelope" aria-hidden="true"></i>
                                            </span>
                                            support@defiguard.com
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-lg-3 col-sm-6">
                            <h3 className="useful_text">Newsletter</h3>
                            <div className="form-group">
                                <textarea
                                    className="update_mail"
                                    placeholder="Your Email"
                                    rows="3"
                                    name="email"
                                ></textarea>
                                <div className="subscribe_bt">
                                    <Link to="#">
                                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                                    </Link>
                                </div>
                            </div>

                            <div className="footer_social_icon">
                                <ul>
                                    <li><Link to="#"><i className="fa fa-facebook" aria-hidden="true"></i></Link></li>
                                    <li><Link to="#"><i className="fa fa-twitter" aria-hidden="true"></i></Link></li>
                                    <li><Link to="#"><i className="fa fa-linkedin" aria-hidden="true"></i></Link></li>
                                    <li><Link to="#"><i className="fa fa-instagram" aria-hidden="true"></i></Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="copyright_section">
                <div className="container">
                    <p className="copyright_text">
                        2025 All Rights Reserved. Design by <a href="https://html.design" target="_blank" rel="noreferrer">DefiGuard</a>
                    </p>
                </div>
            </div>
        </>
    );
}

export default Footer;