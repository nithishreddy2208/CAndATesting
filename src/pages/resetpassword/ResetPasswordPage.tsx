import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { isAxiosError } from 'axios';
import OtpInput from 'react-otp-input';
import { MatInput } from '../../components/MatInput';
import { MatButton } from '../../components/MatButton';
import { Footer } from '../../components/Footer';
import { authService } from '../../services/authService';
import { customerService } from '../../services/customerService';
import { useToast } from '../../store/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { storage, STORAGE_KEYS } from '../../utils/storage';
import {
  emailFormat,
  required,
  confirmedMatch,
} from '../../utils/validators';
import { assetUrl } from '../../config/env';
import { useRegionNavigate, useT } from '../../i18n';
import './ResetPasswordPage.scss';

interface ResetFormValues {
  email: string;
  password: string;
  confirm_password: string;
}

const EMAIL_PATTERN = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

export default function ResetPasswordPage() {
  const t = useT();
  useDocumentTitle(t('meta.documentTitleResetPassword'));
  const navigate = useRegionNavigate();
  const toast = useToast();

  const [hide, setHide] = useState(true);
  const [hide2, setHide2] = useState(true);
  const [otpPopup, setOtpPopup] = useState(false);
  const [otp, setOtp] = useState('');
  const sessionIdRef = useRef<string>('');

  const form = useForm<ResetFormValues>({
    mode: 'onChange',
    defaultValues: { email: '', password: '', confirm_password: '' },
  });

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, touchedFields, dirtyFields, isValid, isSubmitting },
    reset,
  } = form;

  const emailReg = register('email', {
    validate: {
      required: required(t('resetPassword.validation.emailRequired')),
      pattern: (v) =>
        EMAIL_PATTERN.test(String(v)) || t('resetPassword.validation.emailInvalid'),
    },
  });
  const passwordReg = register('password', {
    validate: {
      all(v: unknown) {
        const value = typeof v === 'string' ? v : '';
        if (value.length === 0) return t('resetPassword.validation.passwordRequired');
        const msgs: string[] = [];
        if (value.length < 8) msgs.push(t('resetPassword.validation.passwordMinLength'));
        if (!/[A-Z]/.test(value)) msgs.push(t('resetPassword.validation.passwordNeedsUpper'));
        if (!/[a-z]/.test(value)) msgs.push(t('resetPassword.validation.passwordNeedsLower'));
        if (!/[0-9]/.test(value)) msgs.push(t('resetPassword.validation.passwordNeedsNumber'));
        if (/\s/.test(value)) msgs.push(t('resetPassword.validation.passwordNoSpace'));
        return msgs.length === 0 || msgs.join('\n');
      },
    },
  });
  const confirmReg = register('confirm_password', {
    validate: {
      required: required(t('resetPassword.validation.passwordRequired')),
      match: confirmedMatch(
        () => getValues('password'),
        t('resetPassword.validation.passwordsMustMatch')
      ),
    },
  });

  const passwordValid = !errors.password;

  const emailError = touchedFields.email && errors.email ? (errors.email.message as string) : null;
  // Show password errors as soon as the user starts typing (dirty) so all the
  // rules surface at once and disappear individually as they're fulfilled,
  // instead of waiting for the field to lose focus.
  const passwordTouchedOrDirty = touchedFields.password || dirtyFields.password;
  const passwordError =
    passwordTouchedOrDirty && errors.password ? (errors.password.message as string) : null;
  const passwordErrors = passwordError ? passwordError.split('\n') : [];
  const confirmError =
    touchedFields.confirm_password && errors.confirm_password
      ? (errors.confirm_password.message as string)
      : null;

  // Reference unused import to keep it available if downstream needs it.
  void emailFormat;

  const onSubmit = handleSubmit(async (values) => {
    const email = values.email.toLowerCase();
    try {
      const tokengen = await authService.tokenGenerate(email, values.password);
      if (!tokengen.status?.success) {
        toast.show(tokengen.status?.message ?? t('common.genericError'));
        return;
      }
      const user = (tokengen.user ?? {}) as { sessionId?: string; userRegisteredForPassword?: boolean };
      if (!user.userRegisteredForPassword) {
        toast.show(t('resetPassword.toasts.alreadyRegistered'));
        navigate('/register');
        return;
      }
      const sessionId = user.sessionId ?? '';
      sessionIdRef.current = sessionId;
      storage.set(STORAGE_KEYS.nodeviceid, 'nodeviceid');

      const resetpswd = await authService.resetPassword(email, sessionId, values.password);
      if (!resetpswd.status?.success) {
        if (resetpswd.status?.code === 1527) {
          toast.show(t('resetPassword.toasts.samePassword'));
        }
        return;
      }

      const genotp = await authService.otpGenerate(email, sessionId);
      if (genotp.status?.success) {
        setOtpPopup(true);
      } else if (genotp.status?.code === 1534) {
        toast.show(genotp.status.message ?? t('common.genericError'));
      } else {
        toast.show(t('resetPassword.validation.emailInvalid'));
      }
    } catch (err) {
      const message =
        isAxiosError(err) && err.response?.data && typeof err.response.data === 'object'
          ? ((err.response.data as { status?: { message?: string } }).status?.message ?? t('common.genericError'))
          : t('common.genericError');
      toast.show(message);
    }
  });

  const onOtpSubmit = async () => {
    if (otp.length === 0) return;
    const email = getValues('email').toLowerCase();
    try {
      const valdotp = await authService.otpValidate(email, sessionIdRef.current, otp);
      if (!valdotp.status?.success) {
        toast.show(valdotp.status?.message ?? t('common.genericError'));
        return;
      }
      const sendemail = (await customerService.sendEmailCommunication(email, {})) as {
        response?: { status?: { success?: boolean; message?: string } };
      };
      if (sendemail.response?.status?.success) {
        reset();
        storage.clear();
        navigate('/login/passwordupdate');
      } else {
        toast.show(sendemail.response?.status?.message ?? t('common.genericError'));
      }
    } catch (err) {
      toast.show(isAxiosError(err) ? t('common.genericError') : t('common.genericError'));
    }
  };

  return (
    <div className="resetpassword-page">
      <div className="main-layer">
        <div className="inner-layer">
          <div className="main-section">
            <form onSubmit={onSubmit} noValidate>
              <div className="section-2">
                <h1>{t('resetPassword.title')}</h1>
                <div className="matField">
                  <MatInput
                    label={t('resetPassword.emailLabel')}
                    type="email"
                    autoComplete="email"
                    data-testid="reset-email"
                    {...emailReg}
                  />
                  {emailError && (
                    <div className="errinvalid"><span className="error">{emailError}</span></div>
                  )}
                  <div className="matField">
                    <MatInput
                      label={t('resetPassword.newPasswordLabel')}
                      type={hide ? 'password' : 'text'}
                      autoComplete="new-password"
                      hint={t('resetPassword.passwordHint')}
                      onKeyDown={(e) => {
                        if (e.key === ' ') e.preventDefault();
                      }}
                      suffix={
                        <img
                          src={assetUrl(
                            hide ? 'assets/images/eye-close.webp' : 'assets/images/eye-open.webp'
                          )}
                          alt={t('altText.toggle')}
                          loading="lazy"
                          onClick={() => setHide((p) => !p)}
                        />
                      }
                      data-testid="reset-password"
                      {...passwordReg}
                    />
                    {passwordErrors.map((msg, i) => (
                      <div key={i}><span className="error">{msg}</span></div>
                    ))}
                  </div>
                  <div className="matField">
                    <MatInput
                      label={t('resetPassword.confirmPasswordLabel')}
                      type={hide2 ? 'password' : 'text'}
                      autoComplete="new-password"
                      readOnly={!passwordValid}
                      onKeyDown={(e) => {
                        if (e.key === ' ') e.preventDefault();
                      }}
                      suffix={
                        <img
                          src={assetUrl(
                            hide2 ? 'assets/images/eye-close.webp' : 'assets/images/eye-open.webp'
                          )}
                          alt={t('altText.toggle')}
                          loading="lazy"
                          onClick={() => setHide2((p) => !p)}
                        />
                      }
                      data-testid="reset-confirm-password"
                      {...confirmReg}
                    />
                    {confirmError && (
                      <div className="errinvalid"><span className="error">{confirmError}</span></div>
                    )}
                  </div>
                </div>
                <div className="section-3">
                  <MatButton
                    type="submit"
                    disabled={!isValid || isSubmitting}
                    data-testid="reset-submit"
                  >
                    {t('resetPassword.submit')}
                  </MatButton>
                </div>
              </div>
            </form>
            <div className="section-7">
              <Footer />
            </div>
          </div>
        </div>
      </div>

      {otpPopup && (
        <div className="popup-div">
          <div className="unsubscribepopup-div">
            <div className="unsubscribe-popup">
              <div className="content">
                <div className="popup-section-div">
                  <div className="header-section">
                    <div className="logo-section">
                      <img
                        loading="lazy"
                        src={assetUrl('assets/images/logo-orange.webp')}
                        alt={t('altText.logo')}
                        onClick={() => setOtpPopup(false)}
                      />
                    </div>
                    <div className="close-section">
                      <img
                        loading="lazy"
                        src={assetUrl('assets/images/close.webp')}
                        alt={t('altText.closeButton')}
                        onClick={() => setOtpPopup(false)}
                      />
                    </div>
                  </div>
                  <div className="pd-24">
                    <div className="unsubscribetext">
                      <p>{t('resetPassword.otpInstruction')}</p>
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
                        <MatButton
                          disabled={otp.length < 6}
                          onClick={onOtpSubmit}
                          data-testid="reset-otp-submit"
                        >
                          {t('resetPassword.confirmOtp')}
                        </MatButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
