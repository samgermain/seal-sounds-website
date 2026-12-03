import React from 'react';
import { Link } from 'react-scroll';

export default ({id, children, className="", ...props}) => (
    <Link 
        activeClass="active" 
        to={id} 
        className={`cursor-pointer ${className}`}
        spy={true} 
        smooth={true}
        offset={-50} 
        duration={500} 
        {...props}
    >
        {children}
    </Link>
);