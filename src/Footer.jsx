import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__links">
          <div className="footer__column">
            <a href="#about">About Us</a>
            <a href="#careers">Careers</a>
            <a href="#press">Press</a>
          </div>
          <div className="footer__column">
            <a href="#help">Help Center</a>
            <a href="#terms">Terms of Use</a>
            <a href="#privacy">Privacy</a>
          </div>
          <div className="footer__column">
            <a href="#contact">Contact Us</a>
            <a href="#faq">FAQ</a>
            <a href="#cookies">Cookie Preferences</a>
          </div>
        </div>
        <div className="footer__social">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
              alt="Facebook"
              className="footer__social-logo"
            />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://static.vecteezy.com/system/resources/previews/031/737/206/non_2x/twitter-new-logo-twitter-icons-new-twitter-logo-x-2023-x-social-media-icon-free-png.png"
              alt="Twitter"
              className="footer__social-logo"
            />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
              alt="Instagram"
              className="footer__social-logo"
            />
          </a>
        </div>
        <div className="footer__copyright">
          <p>&copy; 2025 Netflix, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;