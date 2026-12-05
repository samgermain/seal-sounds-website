import React,   {useState} from "react";
import '../styles/layout.scss';
import '../styles/animation.scss';
import { Link, graphql } from "gatsby";
import {
    EmailForm,
    Navbar,
    Seo, 
    Seal2Animation, 
    Seal1Animation, 
    Soundboard, 
    Shares,
    soundFiles
} from '../components'
// import SpaceVideo from "../components/SpaceVideo";
import { InstagramLink, FBLink, GooglePlayLink, AppStoreLink, EtsyLink } from "../components/externalLinks";

const styles = {
    bottom:{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        bottom: 0,
        color: "white"
    },
    img:{
        zIndex: 1000
    },
    emailForm:{
        backgroundColor: "black",
        padding: 100,
        marginTop: -80
    },
    icons: {
        width: 250,
    },
    title: {
        fontSize: 50
    }
};

const SocialLinks = ({className, ...props}) => (
    <div className={`w-100 d-flex align-items-center justify-content-center ${className}`} {...props}>
        <div style={styles.bottom} className="px-1">
            <p className="social-sidebar__heading my-1">
                Follow
                <br />
                the
                <br />
                artist
            </p>
            <div 
                style={styles.icons} 
                className="d-flex justify-content-between align-items-center mb-3"
            >
                <InstagramLink />
                <FBLink />
                <EtsyLink />
                {/* <TikTokLink /> */}
            </div>               
        </div>
    </div>
);

const App = () => (
    <>
        <h1 style={styles.title}>Download Seal Sounds</h1>
        <div id="links">
            <AppStoreLink />
            <GooglePlayLink />
        </div>
        <SocialLinks />
    </>
)

const EmailPrivacyPolicy = () => (
    <div 
        style={styles.emailForm} 
        className="d-flex flex-column align-items-center justify-content-between"
    >
        <div className="col-md-8 col-11 mx-auto">
            <EmailForm />
        </div>
        <Link className="mb-5" to="/Privacy">Privacy Policy</Link>
        <Seal2Animation className="mt-5" />
    </div>
);

// for (sealType, soundList) of Object.entries(soundNames) {
//     for (name in soundList) {
//         import 
//     }
// }

const ArtDisplay = ({ img, title, alt, href, className="", ...props }) => (
    <div className={`art-display mt-5 ${className}`} {...props}>
        <h2 className='mb-3 text-white'>{title}</h2>
        <a href={href} className="art-display__link">
            <picture>
                {img.images.sources.map((source) => (
                    <source
                        key={source.type}
                        type={source.type}
                        srcSet={source.srcSet}
                        sizes={source.sizes}
                    />
                ))}
                <img
                    src={img.images.fallback.src}
                    srcSet={img.images.fallback.srcSet}
                    sizes={img.images.fallback.sizes}
                    width={img.width}
                    height={img.height}
                    alt={alt}
                    loading="eager"
                    style={{width: "100%", maxWidth: "800px", height: "auto"}}
                />
            </picture>
        </a>
        <a href={href} style={{fontSize: "2rem"}} className="d-block text-center mt-3">Buy on Etsy</a>
    </div>
);

const IndexPage = ({data}) => {

    const {
        derpySealSocial: {
            publicURL: derpySealSocialURL
        },
        // sealIcon: {
        //     childImageSharp: {
        //         gatsbyImageData: sealImageProps
        //     }
        // },
        derpySealPrint: {
            childImageSharp: {
                gatsbyImageData: derpySealPrintProps
            }
        },
        sealKeychains: {
            childImageSharp: {
                gatsbyImageData: sealKeychainsProps
            }
        },
        sealMirrors: {
            childImageSharp: {
                gatsbyImageData: sealMirrorsProps
            }
        }
    } = data;

    const [ sealType, setSealType ] = useState('Weddell');

    const SealTypeButton = ({name}) => (
        <button
            className={`seal-type-button rounded px-1 px-sm-4 ${sealType === name ? 'active' : ''}`}
            onClick={() => setSealType(name)}
        >
            {name}
        </button>
    );

    return (
        <div style={{backgroundColor: "black"}}>
            <Seo 
                title="Seal Sounds"
                desc="This website has sounds for Weddell seals, Harp Seals, and Grey Seals. They're pretty funny"
                image={`https://sealsounds.site${derpySealSocialURL}`}
                url="https://sealsounds.site"
            />
            <div>
                <Navbar />
                <SocialLinks className="social-sidebar" />
                <div id="sealSounds" style={{height: "3rem"}}></div>
                <div  className="d-flex flex-column">
                    <h1 className="seal-type-heading mx-auto text-white text-center mb-3">
                        Select Your Seal Type
                    </h1>
                    <div 
                        className="seal-type-selector d-flex justify-content-between align-items-center w-100 px-5"
                        style={{height: "100px"}} 
                    >
                        <SealTypeButton name="Grey"></SealTypeButton>
                        <span className="divider">|</span>
                        <SealTypeButton name="Weddell"></SealTypeButton>
                        <span className="divider">|</span>
                        <SealTypeButton name="Harp"></SealTypeButton>
                    </div>
                    <Soundboard sounds={soundFiles[sealType]}></Soundboard>
                    <Shares />
                    
                    <div id="sealArt" className="share-safe-art mb-5">
                        <h1 className="text-center text-white h1">Seal Art</h1>
                        <div className="d-flex justify-content-around align-items-center flex-column flex-lg-row">
                            <ArtDisplay 
                                img={derpySealPrintProps} 
                                title="Derpy Seal Print" 
                                alt="Derpy Seal Print" 
                                href="https://www.etsy.com/ca/listing/4618406448/derpy-seal-print" 
                            />
                            <div className="h-100 d-flex flex-column justify-content-around align-items-center">
                                <ArtDisplay 
                                    img={sealKeychainsProps} 
                                    title="Seal Keychains (Bottle Opener on Back)" 
                                    alt="Seal Keychains"
                                    className="my-5"
                                    href="https://www.etsy.com/ca/listing/4582757473/bottle-opener-keychains?variation0=7233589076" 
                                />
                                <ArtDisplay 
                                    img={sealMirrorsProps} 
                                    title="Seal Art Pocket Mirrors" 
                                    alt="Seal Art Pocket Mirrors" 
                                    className="my-5"
                                    href="https://www.etsy.com/ca/listing/4593558040/art-mirrors-pocket?variation0=7262345086" 
                                />
                            </div>
                            
                        </div>
                        
                    </div>
                    <div id="sealAnimations" className="position-relative">
                        <h1 className="text-center text-white h1">Seal Animations</h1>
                        {/* <SpaceVideo /> */}
                        <div className="d-flex justify-content-around flex-column flex-md-row w-100">
                            {/* <div id="text" className="mt-2">
                                <App />
                                <EmailPrivacyPolicy />
                            </div> */}
                            <div className="w-50 d-flex justify-content-center align-items-center mx-auto mt-5 mb-lg-5">
                                <Seal2Animation />
                            </div>
                            <div className="seal-animation-stage w-50 my-lg-5 d-flex justify-content-center align-items-center mx-auto">
                                <div id="spinning-circle" className="col-9">
                                    <div id="inner-circle" className="mx-auto d-flex justify-content-center">
                                        <Seal1Animation />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-white mx-auto my-5">
                        EGG!
                    </h1>
                    {/* <div id="cover">LOADING</div> */}
                </div>
            </div>
        </div>
    );
};

export default IndexPage;

export const query = graphql`
    query MyQuery {
        derpySealSocial: file(name: {eq: "derpy-seal"}) {
            publicURL
        }
        sealIcon: file(name: {eq: "seal-with-whiskers"}) {
            childImageSharp {
                gatsbyImageData(width: 1200)
            }
        }
        derpySealPrint: file(name: {eq: "derpy-seal-print"}) {
            childImageSharp {
                gatsbyImageData(width: 800)
            }
        }
        sealKeychains: file(name: {eq: "seal-keychain-bottle-openers"}) {
            childImageSharp {
                gatsbyImageData(width: 800)
            }
        }
        sealMirrors: file(name: {eq: "seal-art-pocket-mirrors"}) {
            childImageSharp {
                gatsbyImageData(width: 800)
            }
        }
    }  
`;
