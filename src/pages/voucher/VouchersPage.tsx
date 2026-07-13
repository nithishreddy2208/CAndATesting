import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Footer } from '../../components/Footer';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { Barcode } from '../../components/Barcode';
import { customerService, walletService } from '../../services';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import { useToast } from '../../store/ToastContext';
import { assetUrl } from '../../config/env';
import { useRegion, useRegionNavigate, useT } from '../../i18n';
import './VouchersPage.scss';

interface Customer {
  firstname?: string;
  lastname?: string;
  external_id?: string;
}

interface CouponDetail {
  categoryType?: 'Online' | 'Offline' | string;
  bgColor?: string;
  TxColor?: string;
  discountType?: 'ABS' | 'PERC' | string;
  discountValue?: number | string;
  offerdescription?: string;
  offlineCode?: string;
  code?: string;
  validTill?: string;
  createdDate?: string;
  redemptionCount?: number;
  groupname?: string;
  seriesId?: string;
  customProperty?: Array<{ name: string; value: string }>;
  metadata?: unknown;
}

interface CouponPair {
  offlineCoupon?: CouponDetail;
  onlineCoupon?: CouponDetail;
}

interface CouponGroup {
  pairs?: CouponPair[];
}

interface CouponSeriesEntry {
  id?: string;
  metadata?: unknown;
}

export default function VouchersPage() {
  const t = useT();
  const { region } = useRegion();
  useDocumentTitle(t('meta.documentTitleVouchers'));
  const navigate = useRegionNavigate();
  const toast = useToast();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [groups, setGroups] = useState<CouponGroup[]>([]);
  const [collectPoint, setCollectPoint] = useState<string>('');
  const [tncText, setTncText] = useState<string>('');
  const [showTnc, setShowTnc] = useState(false);
  const [onlineClickCoupon, setOnlineClickCoupon] = useState<CouponPair | null>(null);

  const oldEmail = useMemo(() => storage.get<string>(STORAGE_KEYS.ROemail) || '', []);
  const customer = customers[0];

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
      let series: CouponSeriesEntry[] = [];
      try {
        const seriesRes = await customerService.getCouponSeries(oldEmail);
        series = (seriesRes?.entity ?? []) as CouponSeriesEntry[];
      } catch {
        /* ignore */
      }
      try {
        const couponsRes = await customerService.getCoupons(oldEmail);
        const raw = (couponsRes?.entity?.customers?.[0]?.coupons ?? []) as CouponDetail[];

        const parsed: CouponDetail[] = raw.map((coupon) => {
          const out: CouponDetail = { ...coupon };
          (coupon.customProperty ?? []).forEach((p) => {
            if (p.name === 'categoryType') out.categoryType = p.value;
            else if (p.name === 'offlineCode') out.offlineCode = p.value;
            else if (p.name === 'offernamedescription') out.offerdescription = p.value;
            else if (p.name === 'groupname') out.groupname = p.value;
            else if (p.name === 'couponBgColor') out.bgColor = p.value;
            else if (p.name === 'couponTxColor') out.TxColor = p.value;
          });
          const match = series.find((s) => s?.id === coupon.seriesId);
          if (match?.metadata !== undefined) out.metadata = match.metadata;
          return out;
        });

        const today = dayjs().format('YYYY-MM-DD');
        const filtered = parsed.filter(
          (c) =>
            c.redemptionCount === 0 &&
            !!c.validTill &&
            dayjs(c.validTill).format('YYYY-MM-DD') >= today
        );

        const groupNames = Array.from(
          new Set(filtered.map((c) => c.groupname).filter((g): g is string => !!g))
        );
        const newGroups: CouponGroup[] = groupNames.map((groupname) => {
          const items = filtered.filter((c) => c.groupname === groupname);
          const offlineList = items.filter((c) => c.categoryType === 'Offline');
          const remainingOnline = items.filter((c) => c.categoryType === 'Online');
          const pairs: CouponPair[] = [];

          offlineList.forEach((off) => {
            const offTime = off.createdDate ? new Date(off.createdDate).getTime() : NaN;
            let closest: CouponDetail | null = null;
            let minDiff = Infinity;
            if (!Number.isNaN(offTime)) {
              for (const on of remainingOnline) {
                const onTime = on.createdDate ? new Date(on.createdDate).getTime() : NaN;
                if (!Number.isNaN(onTime)) {
                  const diff = Math.abs(offTime - onTime);
                  if (diff < minDiff) {
                    minDiff = diff;
                    closest = on;
                  }
                }
              }
            }
            if (!closest && remainingOnline.length > 0) closest = remainingOnline[0];

            pairs.push({
              offlineCoupon: off,
              onlineCoupon: closest ?? undefined,
            });

            if (closest) {
              const idx = remainingOnline.findIndex((c) => c.code === closest!.code);
              if (idx >= 0) remainingOnline.splice(idx, 1);
            }
          });

          remainingOnline.forEach((on) => pairs.push({ onlineCoupon: on }));

          return { pairs };
        });

        setGroups(newGroups);
      } catch {
        /* ignore */
      }
      try {
        const res = await customerService.getRewardsTxt(oldEmail);
        const list: Array<{ name: string; description: string }> = res?.rewardList ?? [];
        const found = list.find((el) => el.name === t('cmsKeys.couponHowTo'));
        if (found) setCollectPoint(found.description);
      } catch {
        /* ignore */
      }
    })();
  }, [oldEmail, t]);

  async function copyText(value?: string) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      toast.show(t('vouchers.coupon.copiedToast'), { type: 'success' });
    } catch {
      /* ignore */
    }
  }

  function showOfferTnc(coupon?: CouponDetail) {
    setTncText((coupon?.metadata as string) || '');
    setShowTnc(true);
  }

  return (
    <div className="vouchers-page">
      <div className="main-section">
        <div className="inner-section">
          <div className="main-section">
            <div className="allsection">
              <div className="section-1">
                {customer && (
                  <div className="name-section">
                    <h1>{t('vouchers.greeting', { name: customer.firstname ?? '' })}</h1>
                  </div>
                )}
                <div className="para-section">
                  <p>{t('vouchers.intro')}</p>
                </div>
              </div>

              <div className="section-2">
                <div className="membership-container">
                  <div className="memebership-info" style={{ marginTop: '19px' }}>
                    <div className="membership-header-logo">
                      <div className="header-txt">
                        <h3>{t('vouchers.membershipIdHeading')}</h3>
                      </div>
                      <div className="img-logo">
                        <img
                          loading="lazy"
                          src={assetUrl('assets/images/white-trans.webp')}
                          alt={t('altText.membershipLogo')}
                        />
                      </div>
                    </div>
                    <p className="header-para">{t('vouchers.membershipIdHelp')}</p>
                  </div>
                  {customer && (
                    <div className="barcode-section barcode">
                      <Barcode value={customer.external_id || ''} />
                    </div>
                  )}
                  <div className="memebership-info" style={{ paddingBottom: '10px' }}>
                    <div
                      className="membership-header-logo"
                      style={{ justifyContent: 'space-evenly' }}
                    >
                      <div className="img-awallet">
                        <img
                          src={assetUrl('assets/images/applewallet.webp')}
                          alt={t('altText.appleWallet')}
                          onClick={() =>
                            walletService.appleWallet(customer?.external_id || '').catch(() => undefined)
                          }
                        />
                      </div>
                      <div className="img-gwallet">
                        <img
                          src={assetUrl('assets/images/google-wallet.webp')}
                          alt={t('altText.googleWallet')}
                          onClick={() =>
                            walletService.googleWallet(customer?.external_id || '').catch(() => undefined)
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="section-3 dynamictxt"
                dangerouslySetInnerHTML={{ __html: collectPoint }}
              />

              <div className="section-4">
                {groups.length === 0 ? (
                  <div className="nocoupon-txt">{t('vouchers.noCoupons')}</div>
                ) : (
                  groups.map((g, gi) =>
                    (g.pairs || []).map((pair, pi) => (
                      <CouponBlock
                        key={`${gi}-${pi}`}
                        pair={pair}
                        onCopy={copyText}
                        onTnc={showOfferTnc}
                        onOnlineClick={setOnlineClickCoupon}
                      />
                    ))
                  )
                )}
              </div>

              <div className="section-5">
                <h1>{t('vouchers.myPointsHeading')}</h1>
                <p>{t('vouchers.myPointsBlurb')}</p>
                <div className="btn-section">
                  <button type="button" onClick={() => navigate('/dashboard/points')}>
                    {t('vouchers.goToPoints')}
                  </button>
                </div>
                <div className="btn-section">
                  <a href={region.urls.shop} target="_blank" rel="noreferrer">
                    <button type="button" className="white">
                      {t('vouchers.goToShop')}
                    </button>
                  </a>
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>

      {showTnc && (
        <div className="tnc-div">
          <div className="tnc-popup">
            <div className="content">
              <div className="popup-section-div">
                <div className="header-section">
                  <img loading="lazy" src={assetUrl('assets/images/logo-orange.webp')} alt="" />
                </div>
                <div
                  className="text-section dynamictxt"
                  dangerouslySetInnerHTML={{ __html: tncText }}
                />
                <div className="btn-section">
                  <button type="button" onClick={() => setShowTnc(false)}>
                    {t('vouchers.backToVouchers')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {onlineClickCoupon && onlineClickCoupon.onlineCoupon?.redemptionCount === 0 && (
        <OnlineCouponPopup
          pair={onlineClickCoupon}
          onClose={() => setOnlineClickCoupon(null)}
          onCopy={copyText}
          onTnc={(c) => {
            setOnlineClickCoupon(null);
            showOfferTnc(c);
          }}
        />
      )}
    </div>
  );
}

function CouponBlock({
  pair,
  onCopy,
  onTnc,
  onOnlineClick,
}: {
  pair: CouponPair;
  onCopy: (s?: string) => void;
  onTnc: (c?: CouponDetail) => void;
  onOnlineClick: (p: CouponPair) => void;
}) {
  const t = useT();
  const { region } = useRegion();
  const off = pair.offlineCoupon;
  const on = pair.onlineCoupon;
  const currencySymbol = region.currency === 'EUR' ? '€' : region.currency;

  if (off?.categoryType === 'Offline') {
    const tx = off.TxColor || '#ffffff';
    return (
      <div
        className={`coupon-section${off.redemptionCount === 1 ? ' grey' : ''}`}
        style={{ background: off.bgColor || '#84aab5' }}
      >
        <div className="couponinfo-section">
          <div className="couponvalue-section">
            <h1 style={{ color: tx }}>
              {off.discountType === 'ABS' && (
                <span className="percabs" style={{ color: tx }}>
                  {currencySymbol}
                </span>
              )}
              {off.discountValue}
              {off.discountType === 'PERC' && (
                <span className="percabs" style={{ color: tx }}>%</span>
              )}
            </h1>
          </div>
          <div className="coupontxt-section">
            <p style={{ color: tx }}>
              <strong style={{ color: tx }}>{off.offerdescription}</strong>
              <br />
              {t('vouchers.coupon.offlineInstruction')}
            </p>
          </div>
        </div>
        {on?.categoryType === 'Online' && !off.offlineCode ? (
          <div className="couponinfo-barcodesection barcode">
            <p className="coupcode">{on.code}</p>
            <p className="copytxt" onClick={() => onCopy(on.code)}>
              {t('vouchers.coupon.copyCode')}
            </p>
          </div>
        ) : (
          <div className="couponinfo-barcodesection barcode">
            <Barcode value={off.offlineCode || ''} />
          </div>
        )}
        <div className={`couponfooter-section${on?.redemptionCount === 1 ? ' grey' : ''}`}>
          {on != null && off.categoryType === 'Offline' && (
            <p className="tnc" style={{ color: tx }} onClick={() => onOnlineClick(pair)}>
              {t('vouchers.coupon.onlineCta')}
            </p>
          )}
          <p style={{ color: tx }}>
            {t('vouchers.coupon.validUntil', {
              date: off.validTill ? dayjs(off.validTill).format('DD.MM.YYYY') : '',
            })}
          </p>
          <p className="tnc" style={{ color: tx }} onClick={() => onTnc(off)}>
            {t('vouchers.coupon.tnc')}
          </p>
        </div>
      </div>
    );
  }

  if (on?.categoryType === 'Online' && !off) {
    const tx = on.TxColor || '#ffffff';
    return (
      <div
        className={`coupon-section${on.redemptionCount === 1 ? ' grey' : ''}`}
        style={{ background: on.bgColor || '#84aab5' }}
      >
        <div className="couponinfo-section">
          <div className="couponvalue-section">
            <h1>
              {on.discountType === 'ABS' && (
                <span className="percabs" style={{ color: tx }}>
                  {currencySymbol}
                </span>
              )}
              {on.discountValue}
              {on.discountType === 'PERC' && (
                <span className="percabs" style={{ color: tx }}>%</span>
              )}
            </h1>
          </div>
          <div className="coupontxt-section">
            <p style={{ color: tx }}>
              <strong style={{ color: tx }}>{on.offerdescription}</strong>
              <br />
              {t('vouchers.coupon.onlineInstruction')}
            </p>
          </div>
        </div>
        <div className="couponinfo-barcodesection barcode">
          <p className="coupcode">{on.code}</p>
          <p className="copytxt" onClick={() => onCopy(on.code)}>
            {t('vouchers.coupon.copyCode')}
          </p>
        </div>
        <div className="couponfooter-section">
          <p style={{ color: tx }}>
            {t('vouchers.coupon.validUntil', {
              date: on.validTill ? dayjs(on.validTill).format('DD.MM.YYYY') : '',
            })}
          </p>
          <p className="tnc" style={{ color: tx }} onClick={() => onTnc(on)}>
            {t('vouchers.coupon.tnc')}
          </p>
        </div>
      </div>
    );
  }

  return null;
}

function OnlineCouponPopup({
  pair,
  onClose,
  onCopy,
  onTnc,
}: {
  pair: CouponPair;
  onClose: () => void;
  onCopy: (s?: string) => void;
  onTnc: (c?: CouponDetail) => void;
}) {
  const t = useT();
  const { region } = useRegion();
  const on = pair.onlineCoupon;
  if (!on || on.categoryType !== 'Online') return null;
  const tx = on.TxColor || '#ffffff';
  const currencySymbol = region.currency === 'EUR' ? '€' : region.currency;
  return (
    <div className="onlineclickcoupon-div">
      <div className="onlineclickcoupon-popup">
        <div className="content">
          <div className="popup-section-div">
            <div
              className="coupon-section"
              style={{ background: on.bgColor || '#84aab5' }}
            >
              <div className={`couponinfo-section${on.redemptionCount === 1 ? ' grey' : ''}`}>
                <div className="couponvalue-section">
                  <h1 style={{ color: tx }}>
                    {on.discountType === 'ABS' && (
                      <span className="percabs" style={{ color: tx }}>
                        {currencySymbol}
                      </span>
                    )}
                    {on.discountValue}
                    {on.discountType === 'PERC' && (
                      <span className="percabs" style={{ color: tx }}>%</span>
                    )}
                  </h1>
                </div>
                <div className="coupontxt-section">
                  <p style={{ color: tx }}>
                    <strong style={{ color: tx }}>{on.offerdescription}</strong>
                    <br />
                    {t('vouchers.coupon.onlineInstruction')}
                  </p>
                </div>
              </div>
              <div className="couponinfo-barcodesection barcode">
                <p className="coupcode">{on.code}</p>
                <p className="copytxt" onClick={() => onCopy(on.code)}>
                  {t('vouchers.coupon.copyCode')}
                </p>
              </div>
              <div className="couponfooter-section">
                <p className="tnc" style={{ color: tx }} onClick={onClose}>
                  {t('vouchers.coupon.switchToOffline')}
                </p>
                <p style={{ color: tx }}>
                  {t('vouchers.coupon.validUntil', {
                    date: on.validTill ? dayjs(on.validTill).format('DD.MM.YYYY') : '',
                  })}
                </p>
                <p className="tnc" style={{ color: tx }} onClick={() => onTnc(on)}>
                  {t('vouchers.coupon.tnc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
