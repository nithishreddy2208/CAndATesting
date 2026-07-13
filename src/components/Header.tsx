import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { assetUrl } from '../config/env';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { useRegion, useRegionNavigate, useT } from '../i18n';
import './Header.scss';

type Pathname = 'myaccount' | 'myvoucher' | 'mypoint' | 'myshop' | 'moreinfo' | '';

export function Header() {
  const navigate = useRegionNavigate();
  const location = useLocation();
  const t = useT();
  const { region } = useRegion();
  const [pathname, setPathname] = useState<Pathname>('');

  useEffect(() => {
    const path = location.pathname;
    if (path.endsWith('/dashboard')) {
      storage.set(STORAGE_KEYS.pathname, 'myaccount');
      setPathname('myaccount');
    } else if (path.endsWith('/dashboard/vouchers')) {
      setPathname('myvoucher');
    } else if (path.endsWith('/dashboard/points')) {
      setPathname('mypoint');
    }
  }, [location.pathname]);

  return (
    <div className="header-page">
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
                    onClick={() => navigate('/dashboard/vouchers')}
                  />
                </div>
              </div>
              <div className="nav-right">
                <div
                  className={`img-icons${pathname === 'myvoucher' ? ' boldtext' : ''}`}
                  onClick={() => navigate('/dashboard/vouchers')}
                >
                  <img loading="lazy" src={assetUrl('assets/images/coupon.webp')} alt="My voucher" />
                  <p>{t('header.myVouchers')}</p>
                </div>
                <div
                  className={`img-icons${pathname === 'mypoint' ? ' boldtext' : ''}`}
                  onClick={() => navigate('/dashboard/points')}
                >
                  <img loading="lazy" src={assetUrl('assets/images/points.webp')} alt="My point" />
                  <p>{t('header.myPoints')}</p>
                </div>
                <div
                  className={`img-icons${pathname === 'myaccount' ? ' boldtext' : ''}`}
                  onClick={() => navigate('/dashboard')}
                >
                  <img loading="lazy" src={assetUrl('assets/images/profile.webp')} alt="My account" />
                  <p>{t('header.myAccount')}</p>
                </div>
                <div className="img-icons">
                  <a href={region.urls.shop} target="_blank" rel="noreferrer">
                    <img
                      loading="lazy"
                      src={assetUrl('assets/images/shop.webp')}
                      alt="shop online"
                    />
                    <p>{t('header.shopOnline')}</p>
                  </a>
                </div>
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
