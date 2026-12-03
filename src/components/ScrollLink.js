import React, { useEffect, useState } from 'react';
import { Link } from 'react-scroll';

export default ({id, children, className="", ...props}) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 991.98px)');
        const updateViewport = () => setIsMobile(mediaQuery.matches);

        updateViewport();
        mediaQuery.addEventListener('change', updateViewport);

        return () => mediaQuery.removeEventListener('change', updateViewport);
    }, []);

    return (
        <Link 
            activeClass="active" 
            to={id} 
            className={`cursor-pointer ${className}`}
            spy={true} 
            smooth={true}
            offset={isMobile ? -180 : -70}
            duration={500} 
            {...props}
        >
            {children}
        </Link>
    );
};