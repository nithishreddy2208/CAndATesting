import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Footer } from '../../components/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { customerService } from '../../services';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import { assetUrl } from '../../config/env';
import { useRegion, useRegionNavigate, useT } from '../../i18n';
import './PointsPage.scss';

interface Customer {
  firstname?: string;
  loyalty_points?: number;
  registered_on?: string;
}

interface LedgerEntry {
  eventName: string;
  netPointsOnEvent: number;
  pending?: string;
  storeCode?: string;
  upgradedate?: string;
  convertedledgerDate?: string;
  transactionDetails?: { transactionNumber?: string; amount?: number };
  entryDetails?: unknown[];
}

export default function PointsPage() {
  const t = useT();
  const { region } = useRegion();
  useDocumentTitle(t('meta.documentTitlePoints'));
  const navigate = useRegionNavigate();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [ledger, setLedger] = useState<LedgerEntry[]>([]);
  const [noResult, setNoResult] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const [pageNumber, setPageNumber] = useState(0);
  const [howItWorks, setHowItWorks] = useState<string>('');
  const [deal, setDeal] = useState<string>('');

  const oldEmail = useMemo(() => storage.get<string>(STORAGE_KEYS.ROemail) || '', []);

  const SHOW_EVENTS = useMemo(
    () =>
      new Set([
        'TransactionAdd',
        'ReturnBill',
        'BillPointsPromotionImport',
        'RedemptionsImport',
        'PointsRedemption',
      ]),
    []
  );

  const fetchLedger = async (page: number) => {
    try {
      await customerService.getCustomerTransactions(oldEmail).catch(() => undefined);
      const res = await customerService.getPointsHistory(oldEmail, page);
      const warnings: Array<{ code?: number }> = res?.warnings ?? [];
      if (warnings.length > 0 && warnings[0]?.code === 11003) {
        setNoResult(true);
      } else {
        const raw: LedgerEntry[] = res?.ledgerEntries ?? res?.ledger ?? [];
        const filtered = raw.filter((e) => SHOW_EVENTS.has(e.eventName));
        if (page === 0) {
          setLedger(filtered);
        } else {
          setLedger((prev) => [...prev, ...filtered]);
        }
        if (filtered.length === 0 && page === 0) setNoResult(true);
      }
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!oldEmail) return;
    void (async () => {
      try {
        const res = await customerService.getByEmail(oldEmail);
        if (String(res?.status?.success) === 'true') {
          setCustomers(res.customers?.customer || []);
        }
      } catch {
        /* ignore */
      }
      try {
        const res = await customerService.getRewardsTxt(oldEmail);
        const list: Array<{ name: string; description: string }> = res?.rewardList ?? [];
        const howItWorksKey = t('cmsKeys.pointsHowItWorks');
        const dealKey = t('cmsKeys.pointsDeal');
        list.forEach((el) => {
          if (el.name === howItWorksKey) setHowItWorks(el.description);
          else if (el.name === dealKey) setDeal(el.description);
        });
      } catch {
        /* ignore */
      }
      await fetchLedger(0);
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oldEmail]);

  const handleShowMore = async () => {
    if (!showAll) {
      setShowAll(true);
      return;
    }
    const nextPage = pageNumber + 1;
    setPageNumber(nextPage);
    await fetchLedger(nextPage);
  };

  const customer = customers[0];
  const membershipStarted = customer?.registered_on
    ? dayjs(customer.registered_on).format('DD.MM.YYYY')
    : '';

  const currencySymbol = region.currency === 'EUR' ? '€' : region.currency;

  return (
    <div className="points-page">
      <div className="main-section">
        <div className="inner-section">
          <div className="main-section">
            <div className="allsection">
              <div className="section-1">
                {customer && (
                  <div className="name-section">
                    <h1>{t('points.membersGetMore')}</h1>
                  </div>
                )}
                <div className="para-section">
                  <p>
                    {t('points.intro1', { forYou: t('brand.forYou') })}
                    <br />
                    <br />
                    {t('points.intro2')}
                    <br />
                    <br />
                    {t('points.intro3')}
                    <br />
                    <br />
                    {t('points.intro4')}
                  </p>
                </div>
              </div>

              {customer && (
                <div className="point-section">
                  <h1>
                    {t('points.youHavePoints', {
                      points: customer.loyalty_points ?? 0,
                    })}
                  </h1>
                  <div className="pd-16">
                    <p className="blue">
                      {t('points.membershipStarted', { date: membershipStarted })}
                    </p>
                    <p>{t('points.pointsValidity')}</p>
                  </div>
                </div>
              )}

              <div className={`section-2${ showAll || noResult ? ' heightmax' : ''}`}>
                <div className="pointledger-section">
                  <h1>{t('points.historyHeading')}</h1>
                  {noResult && (
                    <div className="point-legder-list">
                      <p>{t('points.historyEmpty')}</p>
                    </div>
                  )}
                  {ledger.map((entry, idx) => {
                    const pts = Math.floor(entry.netPointsOnEvent);
                    const showPlus =
                      entry.eventName === 'TransactionAdd' ||
                      entry.eventName === 'BillPointsPromotionImport';

                    return (
                      <div key={idx} className="point-legder-list">
                        <h3>
                          <span>
                            {showPlus ? '+' : ''}
                            {pts} {t('points.pointsUnit')}
                            {entry.pending === 'pending' && ` ${t('points.pending')}`}
                          </span>
                        </h3>
                        {entry.eventName === 'TransactionAdd' && entry.transactionDetails && (
                          <p>
                            <span>{entry.transactionDetails.transactionNumber} </span>
                            <span>{t('points.purchase')}</span>
                            <span>
                              {' '}
                              {currencySymbol}
                              {entry.transactionDetails.amount}
                            </span>{' '}
                            {t('points.on')} <span>{entry.convertedledgerDate}</span>
                          </p>
                        )}
                        {entry.eventName === 'ReturnBill' && entry.transactionDetails && (
                          <p>
                            <span>{entry.transactionDetails.transactionNumber} </span>
                            <span>{t('points.return')}</span>
                            <span>
                              {' '}
                              {currencySymbol}
                              {entry.transactionDetails.amount}
                            </span>{' '}
                            {t('points.on')} <span>{entry.convertedledgerDate}</span>
                          </p>
                        )}
                        {entry.eventName === 'BillPointsPromotionImport' && (
                          <p>
                            <span>{t('points.plusUpgrade')}</span> {t('points.on')}{' '}
                            <span>{entry.convertedledgerDate}</span>
                          </p>
                        )}
                        {entry.eventName === 'RedemptionsImport' && (
                          <p>
                            <span>{t('points.pointsExpired')}</span> {t('points.on')}{' '}
                            <span>{entry.convertedledgerDate}</span>
                          </p>
                        )}
                        {entry.eventName === 'PointsRedemption' && (
                          <p>
                            <span>{t('points.plusRenewal')}</span> {t('points.on')}{' '}
                            <span>{entry.convertedledgerDate}</span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="section-9">
                <div className="btn-section">
                  <button type="button" onClick={handleShowMore}>
                    {t('points.showHistory')}
                  </button>
                </div>
                <div className="btn-section">
                  <button
                    type="button"
                    className="white"
                    onClick={() => navigate('/dashboard/vouchers')}
                  >
                    {t('points.goToVouchers')}
                  </button>
                </div>
              </div>

              <div
                className="section-3 dynamictxt"
                dangerouslySetInnerHTML={{ __html: deal }}
              />

              <div className="section-3">
                <div className="btn-section">
                  <button type="button" onClick={() => setShowMoreInfo(true)}>
                    {t('points.moreInfo')}
                  </button>
                </div>
              </div>

              <div className="section-5">
                <h1>{t('points.plusBenefitsHeading')}</h1>
                <div className="benefit-section">
                  <div className="section-img">
                    <img loading="lazy" src={assetUrl('assets/images/price-tag.webp')} alt={t('altText.priceTag')} />
                  </div>
                  <div className="section-p">
                    <p>{t('points.plusBenefitSale')}</p>
                  </div>
                </div>
                <div className="benefit-section">
                  <div className="section-img">
                    <img loading="lazy" src={assetUrl('assets/images/cake.webp')} alt={t('altText.cake')} />
                  </div>
                  <div className="section-p">
                    <p>{t('points.plusBenefitBirthday')}</p>
                  </div>
                </div>
                <div className="benefit-section">
                  <div className="section-img">
                    <img loading="lazy" src={assetUrl('assets/images/party.webp')} alt={t('altText.party')} />
                  </div>
                  <div className="section-p">
                    <p>{t('points.plusBenefitOffers')}</p>
                  </div>
                </div>
                <div className="btn-section">
                  <a href={region.urls.shop} target="_blank" rel="noreferrer">
                    <button type="button">{t('points.startShopping')}</button>
                  </a>
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>

      {showMoreInfo && (
        <div className="tnc-div">
          <div className="tnc-popup">
            <div className="content">
              <div className="popup-section-div">
                <div className="header-section">
                  <img loading="lazy" src={assetUrl('assets/images/logo-orange.webp')} alt="" />
                </div>
                <div
                  className="text-section dynamictxt"
                  dangerouslySetInnerHTML={{ __html: howItWorks }}
                />
                <div className="btn-section">
                  <button type="button" onClick={() => setShowMoreInfo(false)}>
                    {t('points.backToPoints')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
