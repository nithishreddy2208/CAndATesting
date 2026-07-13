import { useEffect, useState } from 'react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import { useRegionNavigate, useT } from '../../i18n';
import './LoginErrorPage.scss';

interface ErrorState {
  pswdinvalid: boolean;
  registerinvalid: boolean;
  emailmismatch: boolean;
  Deletstatus: boolean;
}

const INITIAL: ErrorState = {
  pswdinvalid: false,
  registerinvalid: false,
  emailmismatch: false,
  Deletstatus: false,
};

const KEYS = [
  STORAGE_KEYS.psederror,
  STORAGE_KEYS.notregerror,
  STORAGE_KEYS.errormismatch,
  STORAGE_KEYS.deleterror,
] as const;

export default function LoginErrorPage() {
  const t = useT();
  useDocumentTitle(t('meta.documentTitleErrorPage'));
  const navigate = useRegionNavigate();
  const [state, setState] = useState<ErrorState>(INITIAL);

  useEffect(() => {
    const next = { ...INITIAL };
    if (storage.get<string>(STORAGE_KEYS.psederror) === 'Password entered is invalid') {
      next.pswdinvalid = true;
      storage.remove(STORAGE_KEYS.notregerror);
      storage.remove(STORAGE_KEYS.errormismatch);
      storage.remove(STORAGE_KEYS.deleterror);
    } else if (storage.get<string>(STORAGE_KEYS.notregerror) === 'Email ID is not registered') {
      next.registerinvalid = true;
      storage.remove(STORAGE_KEYS.psederror);
      storage.remove(STORAGE_KEYS.errormismatch);
      storage.remove(STORAGE_KEYS.deleterror);
    } else if (storage.get<string>(STORAGE_KEYS.errormismatch) === 'Identifier mismatch') {
      next.emailmismatch = true;
      storage.remove(STORAGE_KEYS.psederror);
      storage.remove(STORAGE_KEYS.notregerror);
      storage.remove(STORAGE_KEYS.deleterror);
    } else if (storage.get<string>(STORAGE_KEYS.deleterror) === 'Deletion_Pending') {
      next.Deletstatus = true;
      storage.remove(STORAGE_KEYS.psederror);
      storage.remove(STORAGE_KEYS.notregerror);
      storage.remove(STORAGE_KEYS.errormismatch);
    }
    setState(next);
  }, []);

  function goToPage(page: string) {
    KEYS.forEach((k) => storage.remove(k));
    navigate(`/${page}`);
  }

  return (
    <div className="errorpage-page">
      <div className="main-layer">
        <div className="inner-layer">
          {state.pswdinvalid && (
            <div className="show-section">
              <p>{t('errorPage.pswdInvalid')}</p>
              <div className="btn-section">
                <button type="button" onClick={() => goToPage('login')}>
                  {t('errorPage.tryAgain')}
                </button>
              </div>
            </div>
          )}
          {state.registerinvalid && (
            <div className="show-section">
              <p>{t('errorPage.registerInvalid')}</p>
              <div className="btn-section">
                <button type="button" onClick={() => goToPage('register')}>
                  {t('errorPage.register')}
                </button>
              </div>
            </div>
          )}
          {state.emailmismatch && (
            <div className="show-section">
              <p>{t('errorPage.emailMismatch')}</p>
              <div className="btn-section">
                <button type="button" onClick={() => goToPage('login')}>
                  {t('errorPage.tryAgain')}
                </button>
              </div>
            </div>
          )}
          {state.Deletstatus && (
            <div className="show-section">
              <p>{t('errorPage.deletePending')}</p>
              <div className="btn-section">
                <button type="button" onClick={() => goToPage('login')}>
                  {t('errorPage.tryAgain')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
