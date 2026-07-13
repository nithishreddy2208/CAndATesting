import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { isAxiosError } from "axios";
import CryptoJS from "crypto-js";
import dayjs from "dayjs";
import { MatInput } from "../../components/MatInput";
import { MatDatepicker } from "../../components/MatDatepicker";
import { Footer } from "../../components/Footer";
import { SocialLoginButtons } from "../../components/SocialLoginButtons";
import { authService } from "../../services/authService";
import { customerService } from "../../services/customerService";
import { useAuth } from "../../store/AuthContext";
import { useToast } from "../../store/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { storage, STORAGE_KEYS } from "../../utils/storage";
import { env, assetUrl } from "../../config/env";
import {
  CognitoConfigError,
  cognitoAuthService,
} from "../../services/cognitoAuthService";
import { nameValidatorFactory, required } from "../../utils/validators";
import {
  renderWithPlaceholders,
  useRegion,
  useRegionNavigate,
  useT,
} from "../../i18n";
import "./RegisterPage.scss";

interface RegisterFormValues {
  salutation: "MRS" | "MR" | "OTHER";
  email: string;
  firstname: string;
  surname: string;
  dob: string;
  password: string;
}

const EMAIL_PATTERN = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

function generateHmacBase64(payload: unknown, key: string): string {
  const message =
    typeof payload === "string" ? payload : JSON.stringify(payload);
  const signingKey = CryptoJS.enc.Utf8.parse(key);
  const hash = CryptoJS.HmacSHA256(
    CryptoJS.enc.Utf8.parse(message),
    signingKey,
  );
  return CryptoJS.enc.Base64.stringify(hash);
}

function salutationToGender(salutation: string): string {
  if (salutation === "MR") return "Male";
  if (salutation === "MRS") return "Female";
  return "Other";
}

export default function RegisterPage() {
  const t = useT();
  const { region } = useRegion();
  useDocumentTitle(t("meta.documentTitleRegister"));
  const navigate = useRegionNavigate();
  const auth = useAuth();
  const toast = useToast();

  const nameValidator = nameValidatorFactory({
    invalid: t("validators.nameInvalid"),
    noSpecialChars: t("validators.nameNoSpecialChars"),
  });

  const [hide, setHide] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [errormsg, setErrormsg] = useState(false);
  const [storedValues, setStoredValues] = useState<RegisterFormValues | null>(
    null,
  );

  const maxDob = dayjs().subtract(18, "year").format("YYYY-MM-DD");

  const form = useForm<RegisterFormValues>({
    mode: "onChange",
    defaultValues: {
      salutation: "MRS",
      email: "",
      firstname: "",
      surname: "",
      dob: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields, isValid, isSubmitting },
  } = form;

  const emailReg = register("email", {
    validate: {
      required: required(t("register.validation.emailRequired")),
      pattern: (v) =>
        EMAIL_PATTERN.test(String(v)) || t("register.validation.emailInvalid"),
    },
  });
  const firstnameReg = register("firstname", {
    validate: {
      required: required(t("register.validation.firstnameRequired")),
      name: nameValidator,
    },
  });
  const surnameReg = register("surname", {
    validate: {
      required: required(t("register.validation.surnameRequired")),
      name: nameValidator,
    },
  });
  const passwordReg = register("password", {
    validate: {
      all(v: unknown) {
        const value = typeof v === "string" ? v : "";
        if (value.length === 0) return t("register.validation.passwordRequired");
        const msgs: string[] = [];
        if (value.length < 8)
          msgs.push(t("register.validation.passwordMinLength"));
        if (!/[A-Z]/.test(value))
          msgs.push(t("register.validation.passwordNeedsUpper"));
        if (!/[a-z]/.test(value))
          msgs.push(t("register.validation.passwordNeedsLower"));
        if (!/[0-9]/.test(value))
          msgs.push(t("register.validation.passwordNeedsNumber"));
        if (/\s/.test(value))
          msgs.push(t("register.validation.passwordNoSpace"));
        return msgs.length === 0 || msgs.join("\n");
      },
    },
  });

  const emailError =
    touchedFields.email && errors.email
      ? (errors.email.message as string)
      : null;
  const firstnameError =
    touchedFields.firstname && errors.firstname
      ? (errors.firstname.message as string)
      : null;
  const surnameError =
    touchedFields.surname && errors.surname
      ? (errors.surname.message as string)
      : null;
  const dobError =
    touchedFields.dob && errors.dob ? (errors.dob.message as string) : null;
  // Surface every unfulfilled password rule as soon as the user starts typing,
  // not just after the field is blurred — the list shrinks as each rule passes.
  const passwordTouchedOrDirty = touchedFields.password || dirtyFields.password;
  const passwordError =
    passwordTouchedOrDirty && errors.password
      ? (errors.password.message as string)
      : null;
  const passwordErrors = passwordError ? passwordError.split("\n") : [];

  const onSubmit = handleSubmit((values) => {
    setStoredValues(values);
    setAccepting(true);
  });

  const handleSocialClick = (provider: string) => {
    if (provider === "facebook") {
      try {
        cognitoAuthService.signInRedirect({ identityProvider: "Facebook" });
      } catch (err) {
        if (err instanceof CognitoConfigError) {
          toast.show(err.message);
          return;
        }
        toast.show(
          err instanceof Error ? err.message : t("common.genericError"),
        );
      }
    }
  };

  const onAccept = async () => {
    if (!accepted) {
      setErrormsg(true);
      return;
    }
    if (!storedValues) return;

    const { email, password, firstname, surname, dob, salutation } =
      storedValues;
    const emailLower = email.toLowerCase();
    const gender = salutationToGender(salutation);
    const now = dayjs();
    const dateStr = now.format("YYYY-MM-DD HH:mm:ss.000");
    const dobFormatted = dob ? dayjs(dob).format("DD-MM-YYYY") : "";

    try {
      const gentok = await authService.tokenGenerate(emailLower, password);

      if (gentok.status?.success !== true) {
        setAccepting(false);
        toast.show(gentok.status?.message ?? t("common.genericError"));
        return;
      }

      if (
        (gentok.user as Record<string, unknown>)?.userRegisteredForPassword ===
        true
      ) {
        navigate("/login");
        toast.show(t("register.toasts.alreadyRegistered"));
        return;
      }

      const token = gentok.auth?.token ?? "";

      const postbody = [
        {
          identifierType: "EMAIL",
          identifierValue: emailLower,
          deviceId: env.deviceId,
          brand: env.brand,
          password,
          confirmPassword: password,
        },
        {
          loyaltyInfo: { loyaltyType: "loyalty" },
          statusLabel: "Active",
          statusLabelReason: "C&ARegWebsite",
          profiles: [
            {
              firstName: firstname,
              lastName: surname,
              identifiers: [],
              source: "INSTORE",
              fields: {
                salutation,
                logonid: `US#${emailLower}`,
                tcaccepted: "YES",
                tcaccepteddate: dateStr,
                emailmarketingconsen: "true",
                emailmarketinglastch: dateStr,
              },
            },
          ],
          extendedFields: {
            gender,
            country_of_residence: region.countryLabel,
            preferred_language: region.languageLabel,
            dob: dobFormatted,
          },
        },
        {
          requested_on: now.format("YYYY-MM-DDHH: ss: mm"),
        },
      ];

      const hmacCode = generateHmacBase64(postbody, env.keysecret);

      const finalpostbody = [
        postbody[0],
        postbody[1],
        {
          ...postbody[2],
          value: hmacCode,
        },
      ];

      const customeradd = (await customerService.neoCustomerAdd(
        token,
        emailLower,
        finalpostbody,
      )) as Record<string, unknown>;

      const regToken = (customeradd.token as string) ?? "";
      storage.set(STORAGE_KEYS.ROtoken, regToken);
      storage.set(STORAGE_KEYS.nodeviceid, "deviceid");

      if (
        !customeradd.createdId ||
        (customeradd.createdId === "" &&
          customeradd.Message === "User Already Registered")
      ) {
        navigate("/login");
        toast.show(t("register.toasts.alreadyRegistered"));
        return;
      }

      auth.login(regToken, emailLower);

      const subscriptionPayload = {
        root: {
          customer: [
            {
              email: emailLower,
              subscriptions: {
                subscription: [
                  {
                    priority: "BULK",
                    scope: "all",
                    is_subscribed: "1",
                    channel: "email",
                  },
                ],
              },
            },
          ],
        },
      };

      try {
        const subscribe = (await customerService.updateCustomer(
          emailLower,
          subscriptionPayload,
        )) as Record<string, unknown>;
        const subStatus = subscribe.status as
          | Record<string, unknown>
          | undefined;
        if (subStatus?.success === "true") {
          navigate("/dashboard/vouchers");
        } else {
          toast.show((subStatus?.message as string) ?? t("common.genericError"));
        }
      } catch {
        navigate("/dashboard/vouchers");
      }
    } catch (err) {
      if (isAxiosError(err)) {
        toast.show(err.message ?? t("common.genericError"));
      }
    }
  };

  if (accepting) {
    return (
      <div className="register-page">
        <div className="main-layer">
          <div className="inner-layer">
            <div className="main-section" style={{ paddingTop: 0 }}>
              <div className={errormsg ? "section-1 errorbox" : "section-1"}>
                {errormsg ? (
                  <>
                    <h1>{t("register.consent.pleaseAcceptTitle")}</h1>
                    <p>{t("register.consent.pleaseAcceptText")}</p>
                  </>
                ) : (
                  <>
                    <h5>{t("register.consent.almostDoneTitle")}</h5>
                    <p>{t("register.consent.almostDoneText")}</p>
                  </>
                )}
              </div>
              <div className="section-1">
                <p>
                  {renderWithPlaceholders(t("register.consent.termsLine"), {
                    terms: (
                      <a
                        href={region.urls.terms}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("register.consent.termsLink")}
                      </a>
                    ),
                    privacy: (
                      <a
                        href={region.urls.privacy}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("register.consent.privacyLink")}
                      </a>
                    ),
                  })}
                </p>
              </div>
              <div className="section-2">
                <div className="benefit-section">
                  <div className="section-img">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => {
                        setAccepted(e.target.checked);
                        if (e.target.checked) setErrormsg(false);
                      }}
                      data-testid="register-accept"
                    />
                  </div>
                  <div className="section-p">
                    <p className={errormsg ? "errtext" : ""}>
                      {t("register.consent.checkboxText")}
                    </p>
                  </div>
                </div>
              </div>
              <div className="section-3 inhgt">
                <button
                  type="button"
                  disabled={!accepted}
                  onClick={onAccept}
                  data-testid="register-accept-submit"
                >
                  {t("register.consent.acceptCta")}
                </button>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="register-page">
      <div className="main-layer">
        <div className="inner-layer">
          <div className="main-section">
            <form onSubmit={onSubmit} noValidate>
              <div className="section-1">
                <h1>
                  {t("register.title")}{" "}
                  <span className="Italictxt">{t("brand.forYou")}</span>
                </h1>
                <p>
                  {renderWithPlaceholders(t("register.description"), {
                    forYou: (
                      <span className="Italictxt">{t("brand.forYou")}</span>
                    ),
                  })}
                </p>
              </div>
              <div className="section-2">
                <div className="radio-section">
                  <label>{t("register.salutation")}</label>
                  <div className="radio-option">
                    <div className="input-radio">
                      <input
                        type="radio"
                        value="MRS"
                        defaultChecked
                        {...register("salutation", { required: true })}
                      />
                      <span>{t("register.salutationOptions.mrs")}</span>
                    </div>
                    <div className="input-radio">
                      <input
                        type="radio"
                        value="MR"
                        {...register("salutation", { required: true })}
                      />
                      <span>{t("register.salutationOptions.mr")}</span>
                    </div>
                    <div className="input-radio">
                      <input
                        type="radio"
                        value="OTHER"
                        {...register("salutation", { required: true })}
                      />
                      <span>{t("register.salutationOptions.other")}</span>
                    </div>
                  </div>
                </div>
                <div className="matField">
                  <MatInput
                    label={t("register.emailLabel")}
                    type="email"
                    autoComplete="off"
                    data-testid="register-email"
                    {...emailReg}
                  />
                  {emailError && (
                    <div>
                      <span className="error">{emailError}</span>
                    </div>
                  )}
                </div>
                <div className="matField">
                  <MatInput
                    label={t("register.firstnameLabel")}
                    data-testid="register-firstname"
                    {...firstnameReg}
                  />
                  {firstnameError && (
                    <div>
                      <span className="error">{firstnameError}</span>
                    </div>
                  )}
                </div>
                <div className="matField">
                  <MatInput
                    label={t("register.surnameLabel")}
                    data-testid="register-surname"
                    {...surnameReg}
                  />
                  {surnameError && (
                    <div>
                      <span className="error">{surnameError}</span>
                    </div>
                  )}
                </div>
                <div className="matField">
                  <Controller
                    name="dob"
                    control={form.control}
                    rules={{
                      validate: {
                        required: required(
                          t("register.validation.dobRequired"),
                        ),
                      },
                    }}
                    render={({ field }) => (
                      <MatDatepicker
                        label={t("register.dobLabel")}
                        max={maxDob}
                        data-testid="register-dob"
                        name={field.name}
                        value={field.value ?? ""}
                        onChange={(iso) => {
                          field.onChange(iso);
                          form.setValue("dob", iso, {
                            shouldTouch: true,
                            shouldValidate: true,
                          });
                        }}
                        onBlur={field.onBlur}
                        error={dobError}
                      />
                    )}
                  />
                  {dobError && (
                    <div className="errinvalid">
                      <span className="error">{dobError}</span>
                    </div>
                  )}
                </div>
                <div className="matField">
                  <MatInput
                    label={t("register.passwordLabel")}
                    type={hide ? "password" : "text"}
                    autoComplete="new-password"
                    hint={t("register.passwordHint")}
                    onKeyDown={(e) => {
                      if (e.key === " ") e.preventDefault();
                    }}
                    suffix={
                      <img
                        src={assetUrl(
                          hide
                            ? "assets/images/eye-close.webp"
                            : "assets/images/eye-open.webp",
                        )}
                        alt={t("altText.toggle")}
                        loading="lazy"
                        onClick={() => setHide((p) => !p)}
                      />
                    }
                    data-testid="register-password"
                    {...passwordReg}
                  />
                  {passwordErrors.map((msg, i) => (
                    <div key={i}>
                      <span className="error">{msg}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="section-3">
                <button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  data-testid="register-submit"
                >
                  {t("register.submit")}
                </button>
              </div>
              <div className="section-6">
                <button type="button" onClick={() => navigate("/login")}>
                  {t("register.signInInstead")}
                </button>
              </div>
            </form>

            <SocialLoginButtons onSocialClick={handleSocialClick} />
            <div className="section-4" />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
