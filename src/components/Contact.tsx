import './Contact.css';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaTwitter, FaInstagram } from "react-icons/fa";
import { SiPubg } from "react-icons/si";
import villa from '../assets/villa.jpg';
import phone from '../assets/phone.png';
import email from '../assets/email.png';
import location from '../assets/location.png';

function Contact() {
    return (
        <><div className="contact-container">

            {/* Heading */}
            <div className="contact-header">
                <span className="heading">Contact Us</span>
                <span className="sub-heading">
                    Any question or remarks? Just write us a message!
                </span>
            </div>

            {/* Main Section */}
            <div className="contact-card">

                <div className="contact-info">

                    <div>
                        <h2 className="contact-title">Contact Information</h2>
                        <p className="contact-subtitle">
                            Say something to start a live chat!
                        </p>
                    </div>

                    <div className="contact-details">

                        <div className="contact-item">
                            <FiPhone />
                            <span>+1012 3456 789</span>
                        </div>

                        <div className="contact-item">
                            <FiMail />
                            <span>intelyhood@gmail.com</span>
                        </div>

                        <div className="contact-item address">
                            <FiMapPin />
                            <span>
                                The View, 305, Yeshwant Niwas Rd,
                                Nehru Park 2, Lad Colony,
                                Indore, Madhya Pradesh 452003
                            </span>
                        </div>

                    </div>

                    <div className="profile-image">
                        <img src={villa} alt="contact" />
                    </div>

                    <div className="social-icons">
                        <FaTwitter />
                        <FaInstagram />
                        <SiPubg />
                    </div>

                </div>

                {/* Right Side */}
                <div className="form-wrapper">

                    <div className="form-field">
                        <label>Name</label>
                        <input type="text" placeholder="Enter your name" />
                    </div>

                    <div className="form-field">
                        <label>Project / Idea</label>
                        <input
                            type="text"
                            placeholder="Project / Idea Description"
                        />
                    </div>

                    <div className="form-field">
                        <label>Email</label>
                        <input type="email" placeholder="Enter your email" />
                    </div>

                    <div className="form-field">
                        <label>Phone Number</label>
                        <input type="text" placeholder="Enter phone number" />
                    </div>

                    <div className="message-field">
                        <label>Message</label>
                        <textarea placeholder="Write your message"></textarea>
                    </div>

                    <button className="btn">
                        Send Message
                    </button>

                </div>

            </div>
        </div>
        <div className='about-section'>
            <div className='line-div'></div>
            <div className='inner-section'>
                <div className='reach'>
                    <div className='r1'>Reach us</div>
                    <div className='r01'>
                        <img src={phone} alt="Phone" className='r2_img' />
                        <span className='r2'>+1012 3456 789</span>
                    </div>
                    <div className='r02'>
                        <img src={email} alt="Email" className='r3_img' /> 
                        <span className='r3'>Intelyhood@gmail.com</span>
                    </div>
                    <div className='r03'>
                        <img src={location} alt="Location" className='r4_img' />
                        <span className='r4'>The View, 305, Yeshwant Niwas Rd, Nehru Park 2, Lad Colony, Indore, Madhya Pradesh 452003</span>
                    </div>
                </div>

                <div className='footer-columns'>
                    <div className='footer-column'>
                        <div className='column-title'>Company</div>
                        <a href="#about">About</a>
                        <a href="#contact">Contact</a>
                        <a href="#blog">Blogs</a>
                    </div>
                    <div className='footer-column'>
                        <div className='column-title'>Legal</div>
                        <a href="#privacy">Privacy Policy</a>
                        <a href="#terms-services">Terms & Services</a>
                        <a href="#terms-use">Terms of Use</a>
                        <a href="#refund">Refund Policy</a>
                    </div>
                    <div className='footer-column'>
                        <div className='column-title'>Quick Links</div>
                        <a href="#keybox">Techlabz Keybox</a>
                        <a href="#downloads">Downloads</a>
                        <a href="#forum">Forum</a>
                    </div>
                </div>

                <div className='newsletter-section'>
                    <div className='newsletter-title'>Join Our Newsletter</div>
                    <div className='newsletter-input-group'>
                        <input type="text" placeholder='Your email address'/>
                        <button className='subscribe-btn'>Subscribe</button>
                    </div>
                    <div className='newsletter-description'>* Will send you weekly updates for your better tool management.</div>
                </div>
            </div>
        </div>
        </>
    );
}

export default Contact;