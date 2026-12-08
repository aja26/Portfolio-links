export default function Footer() {
    return (
        <footer>
            <div className="footer-container">
                <div className="footer-title">
                    <h1>Let's work<br></br> together!</h1>
                </div>
                <hr></hr>
                <div className="contact-info">
                    <p>phone number</p>
                    <p>email address</p>
                </div>
                <button className="footer-button">Get in Touch</button>
                <div className="footer-bottom">
                    <div className="social-menu social-media-footer">
                    <ul>
                        <div className="magnetic">
                            <li><a target="_blank" href="https://www.linkedin.com/in/adam-alexander-91528337/"><i className="ri-linkedin-box-fill"></i></a></li>
                        </div>
                        <div className="magnetic">
                            <li><a target="_blank" href="https://www.behance.net/AdamJA"><i className="ri-behance-line"></i></a></li>
                        </div>
                    </ul>
                </div>
                <div className="copyright">
                    <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
                </div>

                </div>
                
            </div>

            {/* Things to include - social media links */}
            
        </footer>
    )
}