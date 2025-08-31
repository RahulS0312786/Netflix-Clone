import React from 'react';

const Nav = ({ showNav }) => {
  return (
    <div className={`nav ${showNav ? 'nav--fixed' : ''}`}>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
        alt="Netflix Logo"
        className="nav__logo"
      />
      <button className="nav__login">Login</button>
    </div>
  );
};

export default Nav;