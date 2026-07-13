import { assetUrl } from '../config/env';
import { useRegion, useRegionNavigate, useT } from '../i18n';
import './HeaderBl.scss';

export function HeaderBl() {
  const navigate = useRegionNavigate();
  const t = useT();
  const { region } = useRegion();
  return (
    <div className="headerbl-page">
      <div className="main-layer">
        <div className="inner-layer">
          <div className="nav-bar-section">
            <div className="nav-bar-div">
              <div className="nav-left">
                <div className="logo-svg">
                  <img
                    loading="lazy"
                    src={assetUrl('assets/images/logo-orange.webp')}
                    alt="logo"
                    onClick={() => navigate('/home')}
                    data-testid="headerbl-logo"
                  />
                </div>
              </div>
              <div className="nav-right">
                <div className="img-icons">
                  <a href={region.urls.moreInfo} target="_blank" rel="noreferrer">
                    <img
                      loading="lazy"
                      src={assetUrl('assets/images/more-info.webp')}
                      alt="more info"
                    />
                    <p>{t('header.moreInfo')}</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
