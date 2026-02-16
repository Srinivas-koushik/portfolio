import React from 'react';

const Footer = () => {
    return (
        <footer id="footer" className="footer">
            <div className="container">
                <p>
                    "I balance logic with creativity — whether I’m strumming my guitar, lifting at the gym, or solving complex engineering problems. The same energy drives my teamwork, curiosity, and pursuit of meaningful innovation."
                </p>
                <p className="copyright">&copy; {new Date().getFullYear()} G. Srinivas Koushik. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
