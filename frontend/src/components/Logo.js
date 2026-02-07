import React from 'react';

const Logo = ({ className = "h-8 w-auto" }) => {
    return (
        <img
            src="/logo.jpg"
            alt="Geramech Logo"
            className={`${className} object-contain`}
        />
    );
};

export default Logo;
