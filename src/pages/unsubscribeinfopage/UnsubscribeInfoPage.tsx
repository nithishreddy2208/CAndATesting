import { useEffect, useMemo, useState } from 'react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { customerService } from '../../services';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import { useRegionNavigate, useT } from '../../i18n';
import './UnsubscribeInfoPage.scss';

type State = 'unknown' | 'subscribed' | 'unsubscribed';

export default function UnsubscribeInfoPage() {
  const t = useT();
  useDocumentTitle(t('meta.documentTitleUnsubscribe'));
  const navigate = useRegionNavigate();
  const [state, setState] = useState<State>('unknown');

  const oldEmail = useMemo(() => storage.get<string>(STORAGE_KEYS.ROemail) || '', []);

  useEffect(() => {
    if (!oldEmail) return;
    void (async () => {
      try {
        const res = await customerService.getSubscription(oldEmail);
        const list: Array<{ channel: string; priority: string; type: string }> =
          res?.subscriptions ?? [];
        const email = list.find((e) => e.channel === 'EMAIL' && e.priority === 'BULK');
        if (email?.type === 'OPTOUT') setState('unsubscribed');
        else if (email?.type === 'OPTIN') setState('subscribed');
      } catch {
        /* ignore */
      }
    })();
  }, [oldEmail]);

  return (
    <div className="unsubscribe-info-page">
      <div className="main-layer">
        <div className="inner-layer">
          {state === 'unsubscribed' && (
            <div className="show-section">
              <h1>{t('unsubscribe.leftTitle')}</h1>
              <p>{t('unsubscribe.leftText1')}</p>
              <p>{t('unsubscribe.leftText2')}</p>
              <p>{t('unsubscribe.leftText3')}</p>
              <p>{t('unsubscribe.leftText4')}</p>
            </div>
          )}
          {state === 'subscribed' && (
            <div className="show-section">
              <h1>{t('unsubscribe.backTitle')}</h1>
              <p>{t('unsubscribe.backText1')}</p>
              <p>{t('unsubscribe.backText2')}</p>
            </div>
          )}
          <div className="btn-section">
            <button type="button" onClick={() => navigate('/dashboard')}>
              {t('unsubscribe.back')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
