import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useRegionNavigate, useT } from '../../i18n';
import './PasswordUpdatePage.scss';

export default function PasswordUpdatePage() {
  const t = useT();
  useDocumentTitle(t('meta.documentTitlePasswordUpdate'));
  const navigate = useRegionNavigate();
  return (
    <div className="passwordupdate-page">
      <div className="main-layer">
        <div className="inner-layer">
          <div className="show-section">
            <p>{t('passwordUpdate.successText')}</p>
          </div>
          <div className="btn-section">
            <button
              type="button"
              onClick={() => navigate('/login')}
              data-testid="passwordupdate-login"
            >
              {t('passwordUpdate.signInCta')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
