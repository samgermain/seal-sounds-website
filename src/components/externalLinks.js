import React from 'react';

import {
    faFacebook,
    // faTwitter,
    faTiktok,
    faInstagram,
    faEtsy,
    // faLinkedin,
    // faGooglePlay,
    // faAppStore
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon,  } from '@fortawesome/react-fontawesome'

export const FBLink = () => (
    <a style={{color: "#4267B2"}} href="https://www.facebook.com/samwhow.art">
        <FontAwesomeIcon size="3x" icon={faFacebook} />
    </a>
);

export const EtsyLink = () => (
    <a style={{color: "#F56400"}} href="https://www.etsy.com/shop/samwhow">
        <FontAwesomeIcon size="3x" icon={faEtsy} />
    </a>
);

// export const TwitterLink = () => (
//     <a href="https://twitter.com/soundsseal" >
//         <FontAwesomeIcon icon={faTwitter} />
//     </a>
// );

// export const TikTokLink = () => (
//     <a href="https://www.tiktok.com/@samwhow" >
//         <FontAwesomeIcon size="3x" icon={faTiktok} />
//     </a>
// );

export const InstagramLink = () => (
    <a style={{color: "#E1306C"}} href="https://www.instagram.com/samwhow/" >
        <FontAwesomeIcon size="3x" icon={faInstagram} />
    </a>
);

// export const LinkedInLink = () => (
//     <a href="https://www.linkedin.com/company/sealsoundsapp" >
//         <FontAwesomeIcon size="3x" icon={faLinkedin} />
//     </a>
// );

// export const AppStoreLink = () => (
//     <a 
//         href="/"
//         id="app-store-link" 
//         disabled={true}
//     >
//         <FontAwesomeIcon size="3x" icon={faAppStore} />
//         <span className="link-text">App Store</span>
//         <span>Currently Unavailable</span>
//     </a>
// );

// export const GooglePlayLink = () => (
//     <a
//         href="https://play.google.com/store/apps/details?id=com.samgermain.sealsoundsapp&hl=en"
//         id="google-play-link"
//         disabled={true}
//     >
//         <FontAwesomeIcon size="3x" icon={faGooglePlay} />
//         <span className="link-text">Google Play</span>
//         <span>Currently Unavailable</span>
//     </a>
// );