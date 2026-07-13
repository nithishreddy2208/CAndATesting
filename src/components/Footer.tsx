import { assetUrl } from '../config/env';
import { useRegion, useT } from '../i18n';
import './Footer.scss';

interface FooterLink {
  href: string;
  label: string;
}

export function Footer() {
  const { region } = useRegion();
  const t = useT();

  const links: FooterLink[] = [
    { href: region.urls.faq, label: t('footer.faq') },
    { href: region.urls.terms, label: t('footer.terms') },
    { href: region.urls.privacy, label: t('footer.privacy') },
  ];

  return (
    <div className="footer-page">
      <div className="section-footer">
        <div className="footer-list">
          {links.map((link) => (
            <div key={link.href} className="footer-div">
              <a href={link.href} target="_blank" rel="noreferrer">
                <div className="footer-txt">
                  <h1>{link.label}</h1>
                </div>
                <div className="footer-img">
                  <img
                    loading="lazy"
                    src={assetUrl('assets/images/down-arrow.webp')}
                    alt="arrow"
                  />
                </div>
              </a>
            </div>
          ))}
          <div className="footer-div">
            <a href={region.urls.home} target="_blank" rel="noreferrer">
              <div className="footer-txt">
                <img
                  loading="lazy"
                  src={assetUrl('assets/images/globe.webp')}
                  alt="globe"
                />
                <span>{region.footerLabel}</span>
              </div>
              <div className="footer-img">
                <img
                  loading="lazy"
                  src={assetUrl('assets/images/Logo.webp')}
                  alt="C&amp;A"
                  className="cnalogo"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
