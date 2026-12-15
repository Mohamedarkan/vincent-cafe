import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SanctuaryModal({ activeModal, copy, links, onClose }) {
  const [activeCafeTab, setActiveCafeTab] = useState('hot');

  useEffect(() => {
    if (!activeModal) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModal, onClose]);

  const m = copy.modals;

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          className="sanctuary-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
        >
          <motion.div
            className="sanctuary-modal-sheet"
            dir={copy.dir}
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button type="button" className="modal-close-pill" onClick={onClose}>
              {m.close} ✕
            </button>

            {/* 1. ART STUDIO MENU (Paintbrush) */}
            {activeModal === 'art' && (
              <div className="modal-inner-content">
                <div className="modal-header-ornament">
                  <img src="/objects/paintbrush.png" alt="" className="modal-mini-cutout" />
                  <span className="modal-kicker">{m.art.kicker}</span>
                </div>
                <h2 className="modal-serif-title">{m.art.title}</h2>
                <p className="modal-editorial-lead">{m.art.intro}</p>

                <div className="menu-items-list">
                  {m.art.items.map((item) => (
                    <div key={item.name} className="menu-item-row">
                      <div className="menu-item-text">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-item-detail">{item.detail}</span>
                      </div>
                      <span className={`menu-item-price ${item.isFree ? 'is-free' : ''}`}>
                        {item.price} {!item.isFree && <small>{m.currency}</small>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. POTTERY & WORKSHOPS (Mud Vase) */}
            {activeModal === 'pottery' && (
              <div className="modal-inner-content">
                <div className="modal-header-ornament">
                  <img src="/objects/mud-vase.png" alt="" className="modal-mini-cutout" />
                  <span className="modal-kicker">{m.pottery.kicker}</span>
                </div>
                <h2 className="modal-serif-title">{m.pottery.title}</h2>
                <p className="modal-editorial-lead">{m.pottery.intro}</p>

                <div className="menu-items-list">
                  {m.pottery.items.map((item) => (
                    <div key={item.name} className="menu-item-row">
                      <div className="menu-item-text">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-item-detail">{item.detail}</span>
                      </div>
                      <span className="menu-item-price">
                        {item.price} <small>{m.currency}</small>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="workshop-callout-card">
                  <h3>{m.pottery.workshopTitle}</h3>
                  <p>{m.pottery.workshopBody}</p>
                  <a
                    href={links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sanctuary-action-link"
                  >
                    {m.pottery.workshopCta}
                  </a>
                </div>
              </div>
            )}

            {/* 3. FULL CAFE MENU (Menu Paper) */}
            {activeModal === 'cafe' && (
              <div className="modal-inner-content">
                <div className="modal-header-ornament">
                  <img src="/objects/menu-paper.png" alt="" className="modal-mini-cutout" />
                  <span className="modal-kicker">{m.cafe.kicker}</span>
                </div>
                <h2 className="modal-serif-title">{m.cafe.title}</h2>

                <div className="cafe-tabs-bar" role="tablist">
                  {m.cafe.tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeCafeTab === tab.id}
                      className={`cafe-tab-pill ${activeCafeTab === tab.id ? 'active' : ''}`}
                      onClick={() => setActiveCafeTab(tab.id)}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>

                <div className="menu-items-list">
                  {(m.cafe.tabs.find((t) => t.id === activeCafeTab) || m.cafe.tabs[0]).items.map((item) => (
                    <div key={item.name} className="menu-item-row">
                      <div className="menu-item-text">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-item-detail">{item.detail}</span>
                      </div>
                      <span className="menu-item-price">
                        {item.price} <small>{m.currency}</small>
                      </span>
                    </div>
                  ))}
                </div>

                <p className="toters-footnote">{m.cafe.totersNote}</p>
              </div>
            )}

            {/* 4. THE SANCTUARY STORY (Van Gogh Painting) */}
            {activeModal === 'vangogh' && (
              <div className="modal-inner-content">
                <div className="modal-header-ornament">
                  <img src="/objects/vangogh-frame.png" alt="" className="modal-mini-cutout" />
                  <span className="modal-kicker">{m.vangogh.kicker}</span>
                </div>
                <h2 className="modal-serif-title">{m.vangogh.title}</h2>
                <p className="modal-editorial-lead">{m.vangogh.body}</p>
                <blockquote className="vangogh-epigraph">{m.vangogh.quote}</blockquote>
                <a
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sanctuary-action-link"
                >
                  {m.vangogh.igCta}
                </a>
              </div>
            )}

            {/* 5. BAQUBAH LOCATION & HOURS (Floating Window Pin) */}
            {activeModal === 'location' && (
              <div className="modal-inner-content">
                <div className="modal-header-ornament">
                  <span className="modal-kicker">{m.location.kicker}</span>
                </div>
                <h2 className="modal-serif-title">{m.location.title}</h2>

                <div className="location-details-grid">
                  <div className="loc-detail-block">
                    <span className="loc-label">{m.location.addressLabel}</span>
                    <p className="loc-val">{m.location.address}</p>
                  </div>
                  <div className="loc-detail-block">
                    <span className="loc-label">{m.location.hoursLabel}</span>
                    <p className="loc-val">{m.location.hoursWeek}</p>
                    <p className="loc-val">{m.location.hoursFri}</p>
                  </div>
                </div>

                <div className="location-cta-row">
                  <a
                    href={links.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sanctuary-action-link primary"
                  >
                    {m.location.mapCta}
                  </a>
                  <a
                    href={links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sanctuary-action-link"
                  >
                    {m.location.igCta}
                  </a>
                </div>
              </div>
            )}

            {/* 6. CREATOR / CODER PROFILE CARD (Mohamed's Wall Portrait) */}
            {activeModal === 'creator' && (
              <div className="modal-inner-content creator-profile-modal">
                <span className="modal-kicker">{m.creator.kicker}</span>

                <div className="creator-hero-row">
                  <div className="creator-pfp-ring">
                    <img
                      src="/objects/mohamed-pfp.jpg"
                      alt={m.creator.name}
                      className="creator-pfp-img"
                    />
                  </div>
                  <div className="creator-identity-col">
                    <h2 className="modal-serif-title creator-name">{m.creator.name}</h2>
                    <span className="creator-role-badge">{m.creator.role}</span>
                  </div>
                </div>

                <p className="modal-editorial-lead">{m.creator.bio}</p>

                <div className="creator-links-grid">
                  <a href={m.creator.phoneHref} className="creator-contact-card primary">
                    <span className="loc-label">{m.creator.phoneLabel}</span>
                    <strong className="creator-contact-val" dir="ltr">{m.creator.phoneDisplay}</strong>
                  </a>

                  {m.creator.igUrl ? (
                    <a
                      href={m.creator.igUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="creator-contact-card"
                    >
                      <span className="loc-label">{m.creator.igLabel}</span>
                      <strong className="creator-contact-val" dir="ltr">{m.creator.igDisplay} ↗</strong>
                    </a>
                  ) : (
                    <div className="creator-contact-card is-pending">
                      <span className="loc-label">{m.creator.igLabel}</span>
                      <strong className="creator-contact-val">{m.creator.igDisplay}</strong>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
