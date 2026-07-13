import { Footer } from '../../components/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { assetUrl } from '../../config/env';
import { useRegionNavigate, useT } from '../../i18n';
import './HomePage.scss';

export default function HomePage() {
  const t = useT();
  useDocumentTitle(t('meta.documentTitleHome'));
  const navigate = useRegionNavigate();

  const benefits = [
    {
      img: 'assets/images/gift.webp',
      alt: t('home.benefitAlts.gift'),
      text: t('home.benefits.welcomeDiscount'),
    },
    {
      img: 'assets/images/party.webp',
      alt: t('home.benefitAlts.party'),
      text: t('home.benefits.memberOffers'),
    },
    {
      img: 'assets/images/price-tag.webp',
      alt: t('home.benefitAlts.priceTag'),
      text: t('home.benefits.saleDiscount'),
    },
    {
      img: 'assets/images/cake.webp',
      alt: t('home.benefitAlts.cake'),
      text: t('home.benefits.birthdayGift'),
    },
    {
      img: 'assets/images/envelope.webp',
      alt: t('home.benefitAlts.envelope'),
      text: t('home.benefits.personalEmails'),
    },
  ];

  return (
    <div className="home-page">
      <div className="main-layer">
        <div className="inner-layer">
          <div className="main-section">
            <div className="section-1">
              <h1>
                {t('home.welcome')} <span className="Italictxt">{t('brand.forYou')}</span>
              </h1>
              <p>{t('home.subtitle')}</p>
            </div>
            <div className="section-2">
              <h1>{t('home.benefitsHeading')}</h1>
              {benefits.map((b) => (
                <div key={b.alt} className="benefit-section">
                  <div className="section-img">
                    <img loading="lazy" src={assetUrl(b.img)} alt={b.alt} />
                  </div>
                  <div className="section-p">
                    <p>{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="section-3">
              <button type="button" onClick={() => navigate('/register')}>
                {t('home.joinNow')}
              </button>
            </div>
            <div className="section-4">
              <button type="button" onClick={() => navigate('/login')}>
                {t('home.signIn')}
              </button>
            </div>
            <div className="section-5" />
            <div className="section-6" />
            <div className="section-5" />
            <div className="section-7">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
