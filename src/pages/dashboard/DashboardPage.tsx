import { useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import dayjs from 'dayjs';
import OtpInput from 'react-otp-input';
import { MatInput } from '../../components/MatInput';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useToast } from '../../store/ToastContext';
import { assetUrl } from '../../config/env';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import { useAuth } from '../../store/AuthContext';
import { Barcode } from '../../components/Barcode';
import {
  customerService,
  walletService,
  authService,
} from '../../services';
import {
  nameValidatorFactory,
  patterns,
} from '../../utils/validators';
import {
  renderWithPlaceholders,
  useRegionNavigate,
  useT,
  type TranslationKey,
} from '../../i18n';
import './DashboardPage.scss';

type Customer = {
  firstname?: string;
  lastname?: string;
  email?: string;
  external_id?: string;
  custom_fields?: { field?: { name: string; value: string }[] };
  extended_fields?: { field?: { name: string; value: string }[] };
};

type Subpage = 'fields' | 'name' | 'dob' | 'email' | 'pswd';
type Popup =
  | 'none'
  | 'unsubscribe1'
  | 'unsubscribe2'
  | 'unsubscribe3'
  | 'subscribe2'
  | 'subscribe3'
  | 'delete1'
  | 'delete2'
  | 'signout'
  | 'otp'
  | 'pswdotp';

type NameForm = { salutation: 'MRS' | 'MR' | 'OTHER' | ''; firstname: string; surname: string };
type DobForm = { dob: string };
type EmailForm = { newemail: string };
type PswdForm = { currentpswd: string; password: string; confirm_password: string };

export default function DashboardPage() {
  const t = useT();
  useDocumentTitle(t('meta.documentTitleDashboard'));
  const navigate = useRegionNavigate();
  const toast = useToast();
  const { logout: authLogout } = useAuth();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [statusLabel, setStatusLabel] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean | null>(null);
  const [subpage, setSubpage] = useState<Subpage>('fields');
  const [popup, setPopup] = useState<Popup>('none');
  const [memberOpen, setMemberOpen] = useState(false);
  const [pendingNewEmail, setPendingNewEmail] = useState('');
  const [pswdSessionId, setPswdSessionId] = useState('');

  const customer = customers[0];
  const oldEmail = useMemo(() => storage.get<string>(STORAGE_KEYS.ROemail) || '', []);

  const salutationLabel = useMemo(() => {
    const s = customer?.custom_fields?.field?.find((f) => f.name === 'salutation')?.value;
    if (s === 'MRS') return t('dashboard.salutationLabels.mrs');
    if (s === 'MR') return t('dashboard.salutationLabels.mr');
    if (s === 'OTHER') return t('dashboard.salutationLabels.other');
    return '';
  }, [customer, t]);

  const dobDate = useMemo(() => {
    if (!customer) return 'DD.MM.YYYY';
    const fields = customer.extended_fields?.field;
    if (!fields || fields.length === 0) return 'dd.MM.yyyy';
    const dob = fields.find((f) => f.name === 'dob')?.value;
    if (!dob) return 'DD.MM.YYYY';
    return dayjs(dob).format('DD.MM.YYYY');
  }, [customer]);

  const loadCustomer = useCallback(async () => {
    if (!oldEmail) return;
    try {
      const res = await customerService.getByEmail(oldEmail);
      if (String(res?.status?.success) === 'true') {
        setCustomers(res.customers?.customer || []);
      }
    } catch {
      /* swallow */
    }
  }, [oldEmail]);

  useEffect(() => {
    if (!oldEmail) return;
    void loadCustomer();
    void (async () => {
      try {
        const status = await customerService.lookupStatus(oldEmail);
        if (status?.statusLabel) setStatusLabel(status.statusLabel);
      } catch {
        /* ignore */
      }
      try {
        const sub = await customerService.getSubscription(oldEmail);
        const list = sub?.subscriptions ?? [];
        const email = list.find(
          (e: { channel: string; priority: string }) =>
            e.channel === 'EMAIL' && e.priority === 'BULK'
        );
        if (email?.type === 'OPTOUT') setSubscribed(false);
        else if (email?.type === 'OPTIN') setSubscribed(true);
      } catch {
        /* ignore */
      }
    })();
  }, [loadCustomer, oldEmail]);

  const closePage = () => {
    setSubpage('fields');
    setPopup('none');
    setMemberOpen(false);
    void loadCustomer();
  };

  const goSignout = () => {
    setSubpage('fields');
    setMemberOpen(false);
    storage.clear();
    setPopup('signout');
  };

  const finishLogout = () => {
    authLogout();
    navigate('/login');
  };

  return (
    <div className="dashboard-page">
      <div className="main-section">
        <div className="inner-section">
          {subpage === 'fields' && (
            <FieldsView
              customer={customer}
              salutationLabel={salutationLabel}
              dobDate={dobDate}
              subscribed={subscribed}
              statusLabel={statusLabel}
              onEdit={(s) => setSubpage(s)}
              onProfileDelete={() => setPopup('delete1')}
              onSignout={goSignout}
              onAppleWallet={() =>
                walletService.appleWallet(customer?.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer?.external_id || '').catch(() => undefined)
              }
            />
          )}

          {subpage === 'name' && customer && (
            <NameUpdateForm
              customer={customer}
              onClose={closePage}
              onSubmit={async (v) => {
                try {
                  const body = {
                    root: {
                      customer: [
                        {
                          email: oldEmail,
                          firstname: v.firstname,
                          lastname: v.surname,
                          custom_fields: {
                            field: [{ name: 'salutation', value: v.salutation }],
                          },
                          extended_fields: {
                            field: [
                              {
                                name: 'gender',
                                value:
                                  v.salutation === 'MR'
                                    ? 'Male'
                                    : v.salutation === 'MRS'
                                    ? 'Female'
                                    : 'Other',
                              },
                            ],
                          },
                        },
                      ],
                    },
                  };
                  const res = await customerService.updateCustomer(oldEmail, body);
                  if (String(res?.status?.success) === 'true') closePage();
                  else toast.show(res?.status?.message || t('dashboard.toasts.updateFailed'));
                } catch {
                  toast.show(t('dashboard.toasts.updateFailed'));
                }
              }}
              onSignout={goSignout}
              memberOpen={memberOpen}
              setMemberOpen={setMemberOpen}
              externalId={customer.external_id || ''}
              onAppleWallet={() =>
                walletService.appleWallet(customer.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer.external_id || '').catch(() => undefined)
              }
            />
          )}

          {subpage === 'dob' && customer && (
            <DobUpdateForm
              customer={customer}
              onClose={closePage}
              onSubmit={async (v) => {
                try {
                  const body = {
                    root: {
                      customer: [
                        {
                          email: oldEmail,
                          extended_fields: {
                            field: [
                              {
                                name: 'dob',
                                value: dayjs(v.dob).format('DD-MM-YYYY'),
                              },
                            ],
                          },
                        },
                      ],
                    },
                  };
                  const res = await customerService.updateCustomer(oldEmail, body);
                  if (String(res?.status?.success) === 'true') closePage();
                  else toast.show(res?.status?.message || t('dashboard.toasts.updateFailed'));
                } catch {
                  toast.show(t('dashboard.toasts.updateFailed'));
                }
              }}
              onSignout={goSignout}
              memberOpen={memberOpen}
              setMemberOpen={setMemberOpen}
              externalId={customer.external_id || ''}
              onAppleWallet={() =>
                walletService.appleWallet(customer.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer.external_id || '').catch(() => undefined)
              }
            />
          )}

          {subpage === 'email' && customer && (
            <EmailUpdateForm
              customer={customer}
              subscribed={subscribed}
              onClose={closePage}
              onUnsubscribe={() => setPopup('unsubscribe1')}
              onSubscribe={() => setPopup('subscribe2')}
              onSubmit={async (v) => {
                try {
                  const sendotp = await customerService.sendEmailOtp(oldEmail, {
                    entityType: 'email',
                    entityValue: v.newemail,
                    action: 'GENERIC',
                    template: '',
                    emailTemplate: {
                      subject: t('dashboard.email.otpSubject'),
                      body: t('dashboard.email.otpBody'),
                    },
                    channels: [{ type: 'email', value: v.newemail }],
                  });
                  if (sendotp?.createdId !== undefined) {
                    setPendingNewEmail(v.newemail);
                    setPopup('otp');
                  }
                } catch {
                  toast.show(t('dashboard.toasts.sendFailed'));
                }
              }}
              onSignout={goSignout}
              memberOpen={memberOpen}
              setMemberOpen={setMemberOpen}
              externalId={customer.external_id || ''}
              onAppleWallet={() =>
                walletService.appleWallet(customer.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer.external_id || '').catch(() => undefined)
              }
            />
          )}

          {subpage === 'pswd' && (
            <PasswordUpdateForm
              onClose={closePage}
              onSubmit={async (v) => {
                try {
                  const tg = await authService.tokenGenerate(oldEmail, v.password);
                  if (String(tg?.status?.success) !== 'true') return;
                  const sessionId = tg.user?.sessionId || '';
                  storage.set('nodeviceid', 'nodeviceid');
                  const resetRes = await authService.resetPassword(oldEmail, sessionId, v.password);
                  if (String(resetRes?.status?.success) !== 'true') {
                    if (resetRes?.status?.code === 1527) {
                      toast.show(t('dashboard.toasts.passwordSame'));
                    }
                    return;
                  }
                  const otpRes = await authService.otpGenerate(oldEmail, sessionId);
                  if (String(otpRes?.status?.success) === 'true') {
                    setPswdSessionId(sessionId);
                    setPopup('pswdotp');
                  }
                } catch {
                  toast.show(t('dashboard.toasts.passwordChangeFailed'));
                }
              }}
              onSignout={goSignout}
              memberOpen={memberOpen}
              setMemberOpen={setMemberOpen}
              externalId={customer?.external_id || ''}
              onAppleWallet={() =>
                walletService.appleWallet(customer?.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer?.external_id || '').catch(() => undefined)
              }
            />
          )}
        </div>
      </div>

      {(popup === 'unsubscribe1' || popup === 'unsubscribe2' || popup === 'unsubscribe3') && (
        <UnsubscribePopup
          step={popup}
          onClose={() => setPopup('none')}
          onNext={() => setPopup('unsubscribe2')}
          onConfirm={async () => {
            try {
              const dateStr = dayjs().format('YYYY-MM-DD HH:mm:ss.000');
              const postData = {
                root: {
                  customer: [{
                    email: oldEmail,
                    custom_fields: {
                      field: [
                        { name: 'emailmarketinglastch', value: dateStr },
                        { name: 'emailmarketingconsen', value: 'false' },
                      ],
                    },
                    subscriptions: {
                      subscription: [{
                        priority: 'BULK',
                        scope: 'all',
                        is_subscribed: '0',
                        channel: 'email',
                      }],
                    },
                  }],
                },
              };
              const res = await customerService.updateCustomer(oldEmail, postData);
              if (String((res as Record<string, unknown>)?.status && ((res as Record<string, unknown>).status as Record<string, unknown>)?.success) === 'true') {
                setPopup('unsubscribe3');
              } else {
                toast.show(t('dashboard.toasts.updateFailed'));
              }
            } catch {
              toast.show(t('dashboard.toasts.updateFailed'));
            }
          }}
        />
      )}

      {(popup === 'subscribe2' || popup === 'subscribe3') && (
        <SubscribePopup
          step={popup}
          onClose={() => setPopup('none')}
          onConfirm={async () => {
            try {
              const dateStr = dayjs().format('YYYY-MM-DD HH:mm:ss.000');
              const postData = {
                root: {
                  customer: [{
                    email: oldEmail,
                    custom_fields: {
                      field: [
                        { name: 'emailmarketinglastch', value: dateStr },
                        { name: 'emailmarketingconsen', value: 'true' },
                      ],
                    },
                    subscriptions: {
                      subscription: [{
                        priority: 'BULK',
                        scope: 'all',
                        is_subscribed: '1',
                        channel: 'email',
                      }],
                    },
                  }],
                },
              };
              const res = await customerService.updateCustomer(oldEmail, postData);
              if (String((res as Record<string, unknown>)?.status && ((res as Record<string, unknown>).status as Record<string, unknown>)?.success) === 'true') {
                setPopup('subscribe3');
              } else {
                toast.show(t('dashboard.toasts.updateFailed'));
              }
            } catch {
              toast.show(t('dashboard.toasts.updateFailed'));
            }
          }}
        />
      )}

      {(popup === 'delete1' || popup === 'delete2') && (
        <DeleteAccountPopup
          step={popup}
          onClose={() => setPopup('none')}
          onConfirm={async () => {
            try {
              const dateStr = dayjs().format('DD-MM-YYYYTHH:mm:ss');
              const res = await customerService.customerDelete(oldEmail, {
                type: 'CUSTOMER',
                baseType: 'DELETE',
                comments: 'deleted from the website' + dateStr,
                customerIdentificationInfo: {
                  source: 'INSTORE',
                  identifierType: 'email',
                  identifierValue: oldEmail,
                },
              });
              if (res?.createdId !== undefined) setPopup('delete2');
            } catch {
              toast.show(t('dashboard.toasts.somethingWrong'));
            }
          }}
          onLogout={finishLogout}
        />
      )}

      {popup === 'signout' && <SignoutPopup onLogout={finishLogout} />}

      {popup === 'pswdotp' && (
        <PswdOtpPopup
          oldEmail={oldEmail}
          sessionId={pswdSessionId}
          onClose={() => {
            setPopup('none');
            setPswdSessionId('');
          }}
          onSuccess={() => {
            toast.show(t('dashboard.toasts.passwordUpdated'));
            setPopup('none');
            setPswdSessionId('');
            setSubpage('fields');
            setMemberOpen(false);

            customerService.sendEmailCommunication(oldEmail, {}).catch(() => undefined);
            storage.clear();
            authLogout();
            navigate('/login');
          }}
          onError={(msg) => toast.show(msg)}
          memberFooter={
            <PopupMemberStrip
              externalId={customer?.external_id || ''}
              onSignout={goSignout}
              onAppleWallet={() =>
                walletService.appleWallet(customer?.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer?.external_id || '').catch(() => undefined)
              }
            />
          }
        />
      )}

      {popup === 'otp' && (
        <EmailOtpPopup
          oldEmail={oldEmail}
          newEmail={pendingNewEmail}
          onClose={() => {
            setPopup('none');
            setPendingNewEmail('');
          }}
          onSuccess={() => {
            toast.show(t('dashboard.toasts.emailUpdated'));
            storage.clear();
            navigate('/login');
          }}
          onError={(msg) => toast.show(msg)}
          memberFooter={
            <PopupMemberStrip
              externalId={customer?.external_id || ''}
              onSignout={goSignout}
              onAppleWallet={() =>
                walletService.appleWallet(customer?.external_id || '').catch(() => undefined)
              }
              onGoogleWallet={() =>
                walletService.googleWallet(customer?.external_id || '').catch(() => undefined)
              }
            />
          }
        />
      )}
    </div>
  );
}

function FieldsView(props: {
  customer?: Customer;
  salutationLabel: string;
  dobDate: string;
  subscribed: boolean | null;
  statusLabel: string;
  onEdit: (sub: Exclude<Subpage, 'fields'>) => void;
  onProfileDelete: () => void;
  onSignout: () => void;
  onAppleWallet: () => void;
  onGoogleWallet: () => void;
}) {
  const t = useT();
  const { customer } = props;
  return (
    <div className="section-list">
      <div className="section-div">
        <h3>{t('dashboard.section.myDetails')}</h3>
        <div className="div-container">
          <div className="top-section">
            <img loading="lazy" src={assetUrl('assets/images/profile.webp')} alt={t('altText.profile')} />
          </div>
          <div className="middle-section">
            <p>
              <span>{props.salutationLabel}</span>
            </p>
            <p className="wordwrap">
              {customer ? `${customer.firstname || ''} ${customer.lastname || ''}` : ''}
            </p>
          </div>
          <div className="bottom-section">
            <p onClick={() => props.onEdit('name')}>{t('dashboard.edit')}</p>
          </div>
        </div>
      </div>
      <div className="section-div">
        <h3>{t('dashboard.section.dob')}</h3>
        <div className="div-container">
          <div className="top-section">
            <img loading="lazy" src={assetUrl('assets/images/party.webp')} alt={t('altText.party')} />
          </div>
          <div className="middle-section">
            <p style={{ letterSpacing: '2px' }}>{props.dobDate}</p>
          </div>
          <div className="bottom-section">
            <p onClick={() => props.onEdit('dob')}>{t('dashboard.edit')}</p>
          </div>
        </div>
      </div>
      <div className="section-div">
        <h3>{t('dashboard.section.emailPrefs')}</h3>
        <div className="div-container">
          <div className="top-section">
            <img loading="lazy" src={assetUrl('assets/images/emailicon.webp')} alt={t('altText.emailIcon')} />
          </div>
          <div className="middle-section">
            <p className="wordwrap">{customer?.email || ''}</p>
            {props.subscribed === true && (
              <p>
                {renderWithPlaceholders(t('dashboard.subscribed'), {
                  forYou: <span className="Italictxt">{t('brand.forYou')}</span>,
                })}
              </p>
            )}
            {props.subscribed === false && (
              <p>
                {renderWithPlaceholders(t('dashboard.unsubscribed'), {
                  forYou: <span className="Italictxt">{t('brand.forYou')}</span>,
                })}
              </p>
            )}
          </div>
          <div className="bottom-section">
            <p onClick={() => props.onEdit('email')}>{t('dashboard.edit')}</p>
          </div>
        </div>
      </div>
      <div className="section-div">
        <h3>{t('dashboard.section.password')}</h3>
        <div className="div-container">
          <div className="top-section">
            <img loading="lazy" src={assetUrl('assets/images/lockicon.webp')} alt={t('altText.lockIcon')} />
          </div>
          <div className="middle-section">
            <input type="password" maxLength={8} value="........" readOnly />
          </div>
          <div className="bottom-section">
            <p onClick={() => props.onEdit('pswd')}>{t('dashboard.edit')}</p>
          </div>
        </div>
      </div>
      <div className="section-div">
        <h3>{t('dashboard.section.account')}</h3>
        <div className="div-container">
          <div className="top-section">
            <img loading="lazy" src={assetUrl('assets/images/delete.webp')} alt={t('altText.deleteIcon')} />
          </div>
          <div className="middle-section">
            {props.statusLabel === 'Deletion_Pending' ? (
              <p className="errortxt">{t('dashboard.deletePending')}</p>
            ) : (
              <p>{t('dashboard.deleteText')}</p>
            )}
          </div>
          {props.statusLabel !== 'Deletion_Pending' && (
            <div className="bottom-section">
              <p onClick={props.onProfileDelete}>{t('dashboard.deleteCta')}</p>
            </div>
          )}
        </div>
      </div>
      <div className="section-div">
        <h3>{t('dashboard.section.membershipId')}</h3>
        <div className="membership-container">
          <div className="memebership-info" style={{ marginTop: '19px' }}>
            <div className="membership-header-logo">
              <div className="header-txt">
                <h3>{t('dashboard.section.membershipId')}</h3>
              </div>
              <div className="img-logo">
                <img
                  loading="lazy"
                  src={assetUrl('assets/images/white-trans.webp')}
                  alt={t('altText.membershipLogo')}
                />
              </div>
            </div>
            <p className="header-para">{t('dashboard.membershipIdHelp')}</p>
          </div>
          <div className="barcode-section barcode">
            <Barcode value={customer?.external_id || ''} />
          </div>
          <div className="memebership-info" style={{ paddingBottom: '10px' }}>
            <div
              className="membership-header-logo"
              style={{ justifyContent: 'space-evenly' }}
            >
              <div className="img-awallet">
                <img
                  src={assetUrl('assets/images/applewallet.webp')}
                  alt={t('altText.appleWallet')}
                  onClick={props.onAppleWallet}
                />
              </div>
              <div className="img-gwallet">
                <img
                  src={assetUrl('assets/images/google-wallet.webp')}
                  alt={t('altText.googleWallet')}
                  onClick={props.onGoogleWallet}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section-div">
        <div className="btn-singout">
          <button type="button" onClick={props.onSignout}>
            {t('dashboard.signOut')}
          </button>
        </div>
      </div>
    </div>
  );
}

type EditCommonProps = {
  onClose: () => void;
  onSignout: () => void;
  memberOpen: boolean;
  setMemberOpen: (b: boolean) => void;
  externalId: string;
  onAppleWallet: () => void;
  onGoogleWallet: () => void;
};

function EditFooter({
  memberOpen,
  setMemberOpen,
  externalId,
  onSignout,
  onAppleWallet,
  onGoogleWallet,
  primaryButton,
}: EditCommonProps & { primaryButton: React.ReactNode }) {
  const t = useT();
  return (
    <div className="section-3">
      {!memberOpen && (
        <>
          <div className="btn-section">{primaryButton}</div>
          <div className="membership" onClick={() => setMemberOpen(true)}>
            <img loading="lazy" src={assetUrl('assets/images/Scancard.webp')} alt={t('altText.scannerImage')} />
            <p>{t('dashboard.membershipBadge')}</p>
          </div>
        </>
      )}
      {memberOpen && (
        <>
          <div className="membership-container">
            <div
              className="membership"
              onClick={() => setMemberOpen(false)}
              style={{ padding: 0 }}
            >
              <img
                src={assetUrl('assets/images/member-down-arrow.webp')}
                alt={t('altText.scannerImage')}
              />
              <p>{t('dashboard.membershipBadge')}</p>
            </div>
            <div className="memebership-info" style={{ marginTop: '19px' }}>
              <div className="membership-header-logo">
                <div className="header-txt">
                  <h3>{t('dashboard.section.membershipId')}</h3>
                </div>
                <div className="img-logo">
                  <img
                    loading="lazy"
                    src={assetUrl('assets/images/white-trans.webp')}
                    alt={t('altText.membershipLogo')}
                  />
                </div>
              </div>
              <p className="header-para">{t('dashboard.membershipIdHelp')}</p>
            </div>
            <div className="barcode-section barcode">
              <Barcode value={externalId} />
            </div>
            <div className="memebership-info" style={{ paddingBottom: '10px' }}>
              <div
                className="membership-header-logo"
                style={{ justifyContent: 'space-evenly' }}
              >
                <div className="img-awallet">
                  <img
                    src={assetUrl('assets/images/applewallet.webp')}
                    alt={t('altText.appleWallet')}
                    onClick={onAppleWallet}
                  />
                </div>
                <div className="img-gwallet">
                  <img
                    src={assetUrl('assets/images/google-wallet.webp')}
                    alt={t('altText.googleWallet')}
                    onClick={onGoogleWallet}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="section-div">
            <div className="btn-singout">
              <button type="button" onClick={onSignout}>
                {t('dashboard.signOut')}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function EditHeader({ titleKey, onClose }: { titleKey: TranslationKey; onClose: () => void }) {
  const t = useT();
  return (
    <div className="header-section">
      <h3>{t(titleKey)}</h3>
      <img src={assetUrl('assets/images/close.webp')} alt={t('altText.closeButton')} onClick={onClose} />
    </div>
  );
}

function NameUpdateForm(
  props: EditCommonProps & {
    customer: Customer;
    onSubmit: (v: NameForm) => Promise<void>;
  }
) {
  const t = useT();
  const nameValidator = nameValidatorFactory({
    invalid: t('validators.nameInvalid'),
    noSpecialChars: t('validators.nameNoSpecialChars'),
  });
  const sal = props.customer.custom_fields?.field?.find((f) => f.name === 'salutation')?.value;
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid, isDirty, touchedFields },
  } = useForm<NameForm>({
    defaultValues: {
      salutation: (sal as NameForm['salutation']) || '',
      firstname: props.customer.firstname || '',
      surname: props.customer.lastname || '',
    },
    mode: 'onChange',
  });

  return (
    <div className="update-section-div">
      <EditHeader titleKey="dashboard.name.title" onClose={props.onClose} />
      <div className="form-section">
        <form onSubmit={handleSubmit((v) => props.onSubmit(v))}>
          <div className="section-2">
            <div className="radio-section">
              <label>{t('dashboard.name.salutation')}</label>
              <div className="radio-option">
                <div className="input-radio">
                  <input
                    type="radio"
                    value="MRS"
                    {...register('salutation', { required: true })}
                  />
                  <span>{t('dashboard.salutationLabels.mrs')}</span>
                </div>
                <div className="input-radio">
                  <input
                    type="radio"
                    value="MR"
                    {...register('salutation', { required: true })}
                  />
                  <span>{t('dashboard.salutationLabels.mr')}</span>
                </div>
                <div className="input-radio">
                  <input
                    type="radio"
                    value="OTHER"
                    {...register('salutation', { required: true })}
                  />
                  <span>{t('dashboard.salutationLabels.other')}</span>
                </div>
              </div>
            </div>
            {errors.salutation && (touchedFields.salutation || isDirty) && (
              <div className="errinvalid">
                <div className="error">{t('dashboard.name.validation.salutationRequired')}</div>
              </div>
            )}

            <div className="matField">
              <Controller
                control={control}
                name="firstname"
                rules={{ required: true, validate: nameValidator }}
                render={({ field, fieldState }) => (
                  <MatInput
                    label={t('dashboard.name.firstname')}
                    {...field}
                    error={
                      fieldState.error?.type === 'required'
                        ? t('dashboard.name.validation.firstnameRequired')
                        : fieldState.error?.message
                    }
                  />
                )}
              />
            </div>

            <div className="matField">
              <Controller
                control={control}
                name="surname"
                rules={{ required: true, validate: nameValidator }}
                render={({ field, fieldState }) => (
                  <MatInput
                    label={t('dashboard.name.surname')}
                    {...field}
                    error={
                      fieldState.error?.type === 'required'
                        ? t('dashboard.name.validation.surnameRequired')
                        : fieldState.error?.message
                    }
                  />
                )}
              />
            </div>
          </div>
          <EditFooter
            {...props}
            primaryButton={
              <button type="submit" disabled={!isValid}>
                {t('dashboard.name.save')}
              </button>
            }
          />
        </form>
      </div>
    </div>
  );
}

function DobUpdateForm(
  props: EditCommonProps & {
    customer: Customer;
    onSubmit: (v: DobForm) => Promise<void>;
  }
) {
  const t = useT();
  const dobValue = props.customer.extended_fields?.field?.find((f) => f.name === 'dob')?.value;
  const initial = dobValue ? dayjs(dobValue).format('YYYY-MM-DD') : '';
  const {
    register,
    handleSubmit,
    formState: { isValid },
  } = useForm<DobForm>({
    defaultValues: { dob: initial },
    mode: 'onChange',
  });

  const max = dayjs().subtract(18, 'year').format('YYYY-MM-DD');

  return (
    <div className="update-section-div">
      <EditHeader titleKey="dashboard.dob.title" onClose={props.onClose} />
      <div className="form-section">
        <form onSubmit={handleSubmit((v) => props.onSubmit(v))}>
          <div className="section-2">
            <div className="matField dob-div-page">
              <MatInput
                label={t('dashboard.dob.label')}
                type="date"
                max={max}
                defaultValue={initial}
                {...register('dob', { required: true })}
              />
            </div>
            <div className="dob-text">
              <p>{t('dashboard.dob.help')}</p>
            </div>
          </div>
          <EditFooter
            {...props}
            primaryButton={
              <button type="submit" disabled={!isValid}>
                {t('dashboard.dob.save')}
              </button>
            }
          />
        </form>
      </div>
    </div>
  );
}

function EmailUpdateForm(
  props: EditCommonProps & {
    customer: Customer;
    subscribed: boolean | null;
    onUnsubscribe: () => void;
    onSubscribe: () => void;
    onSubmit: (v: EmailForm) => Promise<void>;
  }
) {
  const t = useT();
  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid },
  } = useForm<EmailForm>({
    defaultValues: { newemail: props.customer.email || '' },
    mode: 'onChange',
  });
  const newemail = watch('newemail');
  const oldemail = props.customer.email || '';

  return (
    <div className="update-section-div">
      <EditHeader titleKey="dashboard.email.title" onClose={props.onClose} />
      <div className="form-section">
        <form onSubmit={handleSubmit((v) => props.onSubmit(v))}>
          <div className="section-2">
            <div className="matField dob-div-page">
              <Controller
                control={control}
                name="newemail"
                rules={{ required: true, pattern: patterns.EMAIL }}
                render={({ field, fieldState }) => (
                  <MatInput
                    label={t('dashboard.email.label')}
                    {...field}
                    error={
                      fieldState.error?.type === 'required'
                        ? t('dashboard.email.validation.emailRequired')
                        : fieldState.error
                        ? t('dashboard.email.validation.emailInvalid')
                        : undefined
                    }
                  />
                )}
              />
            </div>
            {props.subscribed === true && (
              <div className="dob-text">
                <p>
                  {renderWithPlaceholders(t('dashboard.email.unsubscribePrompt'), {
                    action: (
                      <span style={{ textDecoration: 'underline' }} onClick={props.onUnsubscribe}>
                        {t('dashboard.email.unsubscribeCta')}
                      </span>
                    ),
                  })}
                </p>
              </div>
            )}
            {props.subscribed === false && (
              <div className="dob-text">
                <p>
                  {renderWithPlaceholders(t('dashboard.email.subscribePrompt'), {
                    action: (
                      <span style={{ textDecoration: 'underline' }} onClick={props.onSubscribe}>
                        {t('dashboard.email.subscribeCta')}
                      </span>
                    ),
                  })}
                </p>
              </div>
            )}
          </div>
          <EditFooter
            {...props}
            primaryButton={
              <button type="submit" disabled={!isValid || newemail === oldemail}>
                {t('dashboard.email.changeCta')}
              </button>
            }
          />
        </form>
      </div>
    </div>
  );
}

function PasswordUpdateForm(
  props: EditCommonProps & {
    onSubmit: (v: PswdForm) => Promise<void>;
  }
) {
  const t = useT();
  // Collect every unmet password rule in one go so the UI can show them all
  // simultaneously and strike them off individually as each one is satisfied,
  // matching the behavior of the reset-password and register screens.
  const validatePassword = (v: unknown): string | true => {
    const value = typeof v === 'string' ? v : '';
    if (value.length === 0) return t('dashboard.password.validation.currentRequired');
    const msgs: string[] = [];
    if (value.length < 8) msgs.push(t('dashboard.password.validation.minLength'));
    if (!/[A-Z]/.test(value)) msgs.push(t('validators.passwordNeedsUpper'));
    if (!/[a-z]/.test(value)) msgs.push(t('validators.passwordNeedsLower'));
    if (!/[0-9]/.test(value)) msgs.push(t('validators.passwordNeedsNumber'));
    if (/\s/.test(value)) msgs.push(t('validators.passwordNoSpace'));
    return msgs.length === 0 || msgs.join('\n');
  };
  const {
    control,
    handleSubmit,
    watch,
    formState: { isValid, errors: pswdErrors },
  } = useForm<PswdForm>({
    defaultValues: { currentpswd: '', password: '', confirm_password: '' },
    mode: 'onChange',
  });
  const password = watch('password');
  const currentpswd = watch('currentpswd');
  const samePassword = currentpswd && password && currentpswd === password;
  const passwordEmpty = !password || password.length === 0;
  const passwordInvalid = passwordEmpty || Boolean(pswdErrors.password);

  const [hide2, setHide2] = useState(true);
  const [hide, setHide] = useState(true);
  const [hide3, setHide3] = useState(true);

  const blockSpace = (e: React.KeyboardEvent) => {
    if (e.key === ' ') e.preventDefault();
  };

  return (
    <div className="update-section-div">
      <EditHeader titleKey="dashboard.password.title" onClose={props.onClose} />
      <div className="form-section">
        <form onSubmit={handleSubmit((v) => props.onSubmit(v))}>
          <div className="section-2">
            <div className="matField dob-div-page">
              <Controller
                control={control}
                name="currentpswd"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <MatInput
                    label={t('dashboard.password.currentLabel')}
                    type={hide2 ? 'password' : 'text'}
                    onKeyDown={blockSpace}
                    suffix={
                      <img
                        src={assetUrl(hide2 ? 'assets/images/eye-close.webp' : 'assets/images/eye-open.webp')}
                        alt={t('altText.toggle')}
                        loading="lazy"
                        onClick={() => setHide2((p) => !p)}
                      />
                    }
                    {...field}
                    error={fieldState.error ? t('dashboard.password.validation.currentRequired') : undefined}
                  />
                )}
              />
            </div>
            <div className="matField">
              <Controller
                control={control}
                name="password"
                rules={{ validate: { all: validatePassword } }}
                render={({ field, fieldState }) => {
                  const showErrors =
                    (fieldState.isTouched || fieldState.isDirty) && fieldState.error;
                  const messages = showErrors
                    ? String(fieldState.error?.message ?? '').split('\n').filter(Boolean)
                    : [];
                  return (
                    <>
                      <MatInput
                        label={t('dashboard.password.newLabel')}
                        type={hide ? 'password' : 'text'}
                        hint={t('dashboard.password.hint')}
                        onKeyDown={blockSpace}
                        suffix={
                          <img
                            src={assetUrl(hide ? 'assets/images/eye-close.webp' : 'assets/images/eye-open.webp')}
                            alt={t('altText.toggle')}
                            loading="lazy"
                            onClick={() => setHide((p) => !p)}
                          />
                        }
                        {...field}
                      />
                      {messages.map((msg, i) => (
                        <div key={i}>
                          <span className="error">{msg}</span>
                        </div>
                      ))}
                    </>
                  );
                }}
              />
              {samePassword && (
                <div className="error">{t('dashboard.password.validation.sameAsCurrent')}</div>
              )}
            </div>
            <div className="matField">
              <Controller
                control={control}
                name="confirm_password"
                rules={{
                  required: { value: true, message: t('dashboard.password.validation.currentRequired') },
                  validate: (v) => v === password || t('dashboard.password.validation.passwordsMustMatch'),
                }}
                render={({ field, fieldState }) => (
                  <MatInput
                    label={t('dashboard.password.confirmLabel')}
                    type={hide3 ? 'password' : 'text'}
                    readOnly={passwordInvalid}
                    onKeyDown={blockSpace}
                    suffix={
                      <img
                        src={assetUrl(hide3 ? 'assets/images/eye-close.webp' : 'assets/images/eye-open.webp')}
                        alt={t('altText.toggle')}
                        loading="lazy"
                        onClick={() => setHide3((p) => !p)}
                      />
                    }
                    {...field}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </div>
          </div>
          <EditFooter
            {...props}
            primaryButton={
              <button type="submit" disabled={!isValid || Boolean(samePassword)}>
                {t('dashboard.password.changeCta')}
              </button>
            }
          />
        </form>
      </div>
    </div>
  );
}

function PopupMemberStrip({
  externalId,
  onSignout,
  onAppleWallet,
  onGoogleWallet,
}: {
  externalId: string;
  onSignout: () => void;
  onAppleWallet: () => void;
  onGoogleWallet: () => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="section-3">
      {!open && (
        <div className="membership" onClick={() => setOpen(true)}>
          <img loading="lazy" src={assetUrl('assets/images/Scancard.webp')} alt={t('altText.scannerImage')} />
          <p>{t('dashboard.membershipBadge')}</p>
        </div>
      )}
      {open && (
        <>
          <div className="membership-container">
            <div className="membership" onClick={() => setOpen(false)} style={{ padding: 0 }}>
              <img src={assetUrl('assets/images/member-down-arrow.webp')} alt={t('altText.scannerImage')} />
              <p>{t('dashboard.membershipBadge')}</p>
            </div>
            <div className="memebership-info" style={{ marginTop: '19px' }}>
              <div className="membership-header-logo">
                <div className="header-txt">
                  <h3>{t('dashboard.section.membershipId')}</h3>
                </div>
                <div className="img-logo">
                  <img loading="lazy" src={assetUrl('assets/images/white-trans.webp')} alt={t('altText.membershipLogo')} />
                </div>
              </div>
              <p className="header-para">{t('dashboard.membershipIdHelp')}</p>
            </div>
            <div className="barcode-section barcode">
              <Barcode value={externalId} />
            </div>
            <div className="memebership-info" style={{ paddingBottom: '10px' }}>
              <div className="membership-header-logo" style={{ justifyContent: 'space-evenly' }}>
                <div className="img-awallet">
                  <img
                    src={assetUrl('assets/images/applewallet.webp')}
                    alt={t('altText.appleWallet')}
                    onClick={onAppleWallet}
                  />
                </div>
                <div className="img-gwallet">
                  <img
                    src={assetUrl('assets/images/google-wallet.webp')}
                    alt={t('altText.googleWallet')}
                    onClick={onGoogleWallet}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="section-div">
            <div className="btn-singout">
              <button type="button" onClick={onSignout}>{t('dashboard.signOut')}</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function PopupShell({
  children,
  onClose,
  footer,
}: {
  children: React.ReactNode;
  onClose?: () => void;
  footer?: React.ReactNode;
}) {
  const t = useT();
  return (
    <div className="popup-div">
      <div className="unsubscribepopup-div">
        <div className="unsubscribe-popup w3-animate-zoom">
          <div className="content">
            <div className="popup-section-div">
              <div className="header-section">
                <div className="logo-section">
                  <img
                    src={assetUrl('assets/images/logo-orange.webp')}
                    alt=""
                    onClick={onClose}
                  />
                </div>
                <div className="close-section">
                  <img
                    src={assetUrl('assets/images/close.webp')}
                    alt={t('altText.closeButton')}
                    onClick={onClose}
                  />
                </div>
              </div>
              <div className="pd-24">{children}</div>
            </div>
          </div>
        </div>
      </div>
      {footer}
    </div>
  );
}

function UnsubscribePopup({
  step,
  onClose,
  onNext,
  onConfirm,
}: {
  step: 'unsubscribe1' | 'unsubscribe2' | 'unsubscribe3';
  onClose: () => void;
  onNext: () => void;
  onConfirm: () => void;
}) {
  const t = useT();
  return (
    <PopupShell onClose={onClose}>
      {step === 'unsubscribe1' && (
        <>
          <div className="unsubscribetext">
            <p>
              {renderWithPlaceholders(t('dashboard.popup.unsubscribe1Q1'), {
                forYou: <span className="Italictxt">{t('brand.forYou')}</span>,
              })}
            </p>
            <p>{t('dashboard.popup.unsubscribe1Q2')}</p>
          </div>
          <div className="btn-section">
            <button type="button" onClick={onNext}>
              {t('dashboard.popup.unsubscribeYes')}
            </button>
          </div>
          <div className="btn-section">
            <p className="underline" onClick={onClose}>
              {t('common.notNow')}
            </p>
          </div>
        </>
      )}
      {step === 'unsubscribe2' && (
        <>
          <div className="unsubscribetext">
            <p>{t('dashboard.popup.reallyQuestion')}</p>
          </div>
          <div className="btn-section">
            <button type="button" onClick={onConfirm}>
              {t('dashboard.popup.unsubscribeYes')}
            </button>
          </div>
          <div className="btn-section">
            <button type="button" className="white" onClick={onClose}>
              {t('dashboard.popup.unsubscribeCancel')}
            </button>
          </div>
        </>
      )}
      {step === 'unsubscribe3' && (
        <div className="unsubscribetext">
          <p style={{ whiteSpace: 'pre-line' }}>{t('dashboard.popup.unsubscribeDone')}</p>
        </div>
      )}
    </PopupShell>
  );
}

function SubscribePopup({
  step,
  onClose,
  onConfirm,
}: {
  step: 'subscribe2' | 'subscribe3';
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useT();
  return (
    <PopupShell onClose={onClose}>
      {step === 'subscribe2' && (
        <>
          <div className="unsubscribetext">
            <p>{t('dashboard.popup.reallyQuestion')}</p>
          </div>
          <div className="btn-section">
            <button type="button" onClick={onConfirm}>
              {t('dashboard.popup.subscribeYes')}
            </button>
          </div>
          <div className="btn-section">
            <button type="button" className="white" onClick={onClose}>
              {t('common.cancelAlt')}
            </button>
          </div>
        </>
      )}
      {step === 'subscribe3' && (
        <div className="unsubscribetext">
          <p>{t('dashboard.popup.subscribeDone')}</p>
        </div>
      )}
    </PopupShell>
  );
}

function DeleteAccountPopup({
  step,
  onClose,
  onConfirm,
  onLogout,
}: {
  step: 'delete1' | 'delete2';
  onClose: () => void;
  onConfirm: () => void;
  onLogout: () => void;
}) {
  const t = useT();
  return (
    <PopupShell onClose={step === 'delete2' ? onLogout : onClose}>
      {step === 'delete1' && (
        <>
          <div className="unsubscribetext">
            <p>
              {renderWithPlaceholders(t('dashboard.popup.delete1'), {
                forYou: <span className="Italictxt">{t('brand.forYou')}</span>,
              })}
            </p>
          </div>
          <div className="btn-section">
            <button type="button" onClick={onConfirm}>
              {t('dashboard.popup.deleteYes')}
            </button>
            <div className="btn-section">
              <p className="underline" onClick={onClose}>
                {t('common.notNow')}
              </p>
            </div>
          </div>
        </>
      )}
      {step === 'delete2' && (
        <div className="unsubscribetext">
          <p style={{ whiteSpace: 'pre-line' }}>
            {renderWithPlaceholders(t('dashboard.popup.delete2'), {
              forYou: <span className="Italictxt">{t('brand.forYou')}</span>,
            })}
          </p>
        </div>
      )}
    </PopupShell>
  );
}

function SignoutPopup({ onLogout }: { onLogout: () => void }) {
  const t = useT();
  return (
    <PopupShell onClose={onLogout}>
      <div className="unsubscribetext">
        <p>{t('dashboard.popup.signoutClose')}</p>
      </div>
      <div className="btn-section">
        <button type="button" onClick={onLogout}>
          {t('dashboard.signOut')}
        </button>
      </div>
    </PopupShell>
  );
}

function EmailOtpPopup({
  oldEmail,
  newEmail,
  onClose,
  onSuccess,
  onError,
  memberFooter,
}: {
  oldEmail: string;
  newEmail: string;
  onClose: () => void;
  onSuccess: () => void;
  onError: (msg: string) => void;
  memberFooter?: React.ReactNode;
}) {
  const t = useT();
  const [otp, setOtp] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (otp.length < 6 || submitting) return;
    setSubmitting(true);

    const postotpbody = {
      entityType: 'email',
      entityValue: newEmail,
      code: otp,
      action: 'GENERIC',
    };

    const newemailLower = newEmail.toLowerCase();
    const newemailEncoded = encodeURIComponent(newemailLower);

    try {
      const solauth = await authService.tokenGenerate(newemailEncoded, 'Demo@1234');
      if (
        solauth.status?.success === true &&
        (solauth.user as Record<string, unknown>)?.userRegisteredForPassword === false
      ) {
        const valdotp = await customerService.emailOtpValidate(
          oldEmail,
          newemailEncoded,
          postotpbody
        );
        if (String(valdotp?.success) === 'true') {
          onSuccess();
        } else {
          setSubmitting(false);
          onError(t('dashboard.toasts.emailUpdateFailed'));
        }
      } else {
        setSubmitting(false);
        onError(t('dashboard.toasts.emailUpdateFailed'));
      }
    } catch {
      setSubmitting(false);
      onError(t('dashboard.toasts.emailUpdateFailed'));
    }
  };

  return (
    <PopupShell onClose={onClose} footer={memberFooter}>
      <div className="unsubscribetext">
        <p>{t('dashboard.popup.otpInstruction')}</p>
      </div>
      <div className="otpreg-box">
        <div className="otp-content-div">
          <div className="otp-field">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderInput={(props) => <input {...props} />}
              inputStyle={{
                width: '14%',
                height: 50,
                border: '1px solid #000',
                borderRadius: 8,
                fontSize: 20,
                outline: 'none',
              }}
              containerStyle={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            />
          </div>
        </div>
        <div className="btn-section">
          <button
            type="button"
            disabled={otp.length < 6 || submitting}
            onClick={handleSubmit}
          >
            {t('dashboard.popup.confirmOtp')}
          </button>
        </div>
      </div>
    </PopupShell>
  );
}

function PswdOtpPopup({
  oldEmail,
  sessionId,
  onClose,
  onSuccess,
  onError,
  memberFooter,
}: {
  oldEmail: string;
  sessionId: string;
  onClose: () => void;
  onSuccess: () => void;
  onError: (msg: string) => void;
  memberFooter?: React.ReactNode;
}) {
  const t = useT();
  const [otp, setOtp] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (otp.length < 6 || submitting) return;
    setSubmitting(true);
    try {
      const valdotp = await authService.otpValidate(oldEmail, sessionId, otp);
      if (valdotp.status?.success === true) {
        onSuccess();
      } else {
        setSubmitting(false);
        onError(valdotp.status?.message ?? t('dashboard.toasts.otpFailed'));
      }
    } catch {
      setSubmitting(false);
      onError(t('dashboard.toasts.otpFailed'));
    }
  };

  return (
    <PopupShell onClose={onClose} footer={memberFooter}>
      <div className="unsubscribetext">
        <p>{t('dashboard.popup.otpInstruction')}</p>
      </div>
      <div className="otpreg-box">
        <div className="otp-content-div">
          <div className="otp-field">
            <OtpInput
              value={otp}
              onChange={setOtp}
              numInputs={6}
              renderInput={(props) => <input {...props} />}
              inputStyle={{
                width: '14%',
                height: 50,
                border: '1px solid #000',
                borderRadius: 8,
                fontSize: 20,
                outline: 'none',
              }}
              containerStyle={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            />
          </div>
        </div>
        <div className="btn-section">
          <button
            type="button"
            disabled={otp.length < 6 || submitting}
            onClick={handleSubmit}
          >
            {t('dashboard.popup.confirmOtp')}
          </button>
        </div>
      </div>
    </PopupShell>
  );
}
