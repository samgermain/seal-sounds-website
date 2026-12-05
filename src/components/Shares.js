import React, { useEffect, useState } from "react"
import {
  faFacebookF,
  faBluesky,
  faPinterestP,
  faRedditAlien,
  faTelegramPlane,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope } from "@fortawesome/free-solid-svg-icons"

const SHARE_URL = "https://sealsounds.site"
const SHARE_MESSAGE = `This website has sounds for Weddell seals, Harp Seals, and Grey Seals. They're pretty funny ${SHARE_URL}`

const Shares = () => {
  const [shareLinks, setShareLinks] = useState([])

  useEffect(() => {
    const title = document.title || "Seal Sounds"
    const encodedUrl = encodeURIComponent(SHARE_URL)
    const encodedTitle = encodeURIComponent(title)
    const message = encodeURIComponent(SHARE_MESSAGE)

    setShareLinks([
      {
        label: "Share on Facebook",
        icon: faFacebookF,
        brandColor: "#1877F2",
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${message}`,
      },
      {
        label: "Share on WhatsApp",
        icon: faWhatsapp,
        brandColor: "#25D366",
        href: `https://wa.me/?text=${message}`,
      },
      {
        label: "Share on Reddit",
        icon: faRedditAlien,
        brandColor: "#FF4500",
        href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${message}`,
      },
      {
        label: "Share on Bluesky",
        icon: faBluesky,
        brandColor: "#0085FF",
        href: `https://bsky.app/intent/compose?text=${message}`,
        desktopOnly: true,
      },
      {
        label: "Share on X",
        icon: faXTwitter,
        brandColor: "#ffffff",
        href: `https://twitter.com/intent/tweet?text=${message}`,
        desktopOnly: true,
      },
      {
        label: "Share on Pinterest",
        icon: faPinterestP,
        brandColor: "#E60023",
        href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${message}`,
        desktopOnly: true,
      },
      {
        label: "Share on Telegram",
        icon: faTelegramPlane,
        brandColor: "#26A5E4",
        href: `https://t.me/share/url?url=${encodedUrl}&text=${message}`,
      },
      {
        label: "Share by email",
        icon: faEnvelope,
        brandColor: "#ffffff",
        href: `mailto:?subject=${encodedTitle}&body=${message}`,
      },
    ])
  }, [])

  return (
    <aside className="mt-3 share-sidebar" aria-label="Share this page">
          <p className="share-sidebar__heading">
            <span className="share-sidebar__heading-full">
              Share the joys of seal voices!
            </span>
            <span className="share-sidebar__heading-mobile" aria-label="Share">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
              </svg>
            </span>
          </p>
          <div className="share-sidebar__links">
            {shareLinks.map(({ label, icon, glyph, href, brandColor, desktopOnly }) => (
              <a
                key={label}
                className={`share-sidebar__link${desktopOnly ? " share-sidebar__link--desktop" : ""}`}
                style={{ "--share-brand-color": brandColor }}
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {icon ? (
                  <FontAwesomeIcon icon={icon} aria-hidden="true" />
                ) : (
                  <span className="share-sidebar__text-icon" aria-hidden="true">
                    {glyph}
                  </span>
                )}
              </a>
            ))}
          </div>
        </aside>
  )
}

export default Shares
