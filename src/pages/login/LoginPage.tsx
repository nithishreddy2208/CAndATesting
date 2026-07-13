import { useState } from "react";
import { useForm } from "react-hook-form";
import { isAxiosError } from "axios";
import { MatInput } from "../../components/MatInput";
import { MatButton } from "../../components/MatButton";
import { Footer } from "../../components/Footer";
import { SocialLoginButtons } from "../../components/SocialLoginButtons";
import { authService } from "../../services/authService";
import { customerService } from "../../services/customerService";
import { useAuth } from "../../store/AuthContext";
import { useToast } from "../../store/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { storage, STORAGE_KEYS } from "../../utils/storage";
import { assetUrl } from "../../config/env";
import {
  CognitoConfigError,
  cognitoAuthService,
} from "../../services/cognitoAuthService";
import { useRegionNavigate, useT } from "../../i18n";
import "./LoginPage.scss";

interface LoginFormValues {
  email: string;
  password: string;
}

const EMAIL_PATTERN = /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

export default function LoginPage() {
  const t = useT();
  useDocumentTitle(t("meta.documentTitleLogin"));
  const navigate = useRegionNavigate();
  const auth = useAuth();
  const toast = useToast();

  const benefits = [
    {
      img: "assets/images/gift.webp",
      alt: t("home.benefitAlts.gift"),
      label: t("login.benefits.welcomeDiscount"),
    },
    {
      img: "assets/images/party.webp",
      alt: t("home.benefitAlts.party"),
      label: t("login.benefits.collectPoints"),
    },
    {
      img: "assets/images/price-tag.webp",
      alt: t("home.benefitAlts.priceTag"),
      label: t("login.benefits.specialOffers"),
    },
    {
      img: "assets/images/cake.webp",
      alt: t("home.benefitAlts.cake"),
      label: t("login.benefits.birthdayGift"),
    },
  ];

  const [hide, setHide] = useState(true);

  const form = useForm<LoginFormValues>({
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isValid, isSubmitting },
  } = form;

  const emailReg = register("email", {
    required: t("login.validation.emailRequired"),
    pattern: {
      value: EMAIL_PATTERN,
      message: t("login.validation.emailInvalid"),
    },
  });
  const passwordReg = register("password", {
    required: t("login.validation.passwordRequired"),
  });

  const emailError =
    touchedFields.email && errors.email
      ? (errors.email.message as string)
      : null;
  const passwordError =
    touchedFields.password && errors.password
      ? (errors.password.message as string)
      : null;

  const onSubmit = handleSubmit(async (values) => {
    const email = values.email.toLowerCase();

    try {
      const gentok = await authService.tokenGenerate(email, values.password);

      if (!gentok.status?.success) {
        toast.show(gentok.status?.message ?? t("common.genericError"));
        return;
      }

      storage.set(STORAGE_KEYS.alphnumb, values.password);

      const user = (gentok.user ?? {}) as {
        sessionId?: string;
        userRegisteredForPassword?: boolean;
      };
      if (!user.userRegisteredForPassword) {
        storage.set(STORAGE_KEYS.notregerror, t("login.errors.emailNotRegistered"));
        navigate("/login/errorpage");
        return;
      }

      const sessionId = user.sessionId ?? "";
      storage.set(STORAGE_KEYS.nodeviceid, "nodeviceid");

      const pswdvalidate = await authService.passwordValidate(
        email,
        sessionId,
        values.password,
      );

      if (!pswdvalidate.status?.success) {
        if (pswdvalidate.status?.code === 1528) {
          storage.set(STORAGE_KEYS.psederror, t("login.errors.passwordInvalid"));
          navigate("/login/errorpage");
        } else {
          toast.show(pswdvalidate.status?.message ?? t("common.genericError"));
        }
        return;
      }

      const token = pswdvalidate.auth?.token ?? "";
      auth.login(token, email);

      let getcustomer: {
        customers?: { customer?: Array<{ item_status?: { code?: number } }> };
        status?: { code?: number; message?: string };
      };
      try {
        getcustomer = await customerService.getByEmail(email);
      } catch (err) {
        if (isAxiosError(err) && err.response?.status === 401) {
          storage.set(STORAGE_KEYS.errormismatch, t("login.errors.unauthorized"));
          navigate("/login/errorpage");
          return;
        }
        throw err;
      }

      if (getcustomer.customers !== undefined) {
        const code = getcustomer.customers.customer?.[0]?.item_status?.code;
        if (code === 1012 || code === 1013) {
          storage.set(STORAGE_KEYS.notregerror, t("login.errors.emailNotRegistered"));
          navigate("/login/errorpage");
          return;
        }

        const lookup = (await customerService.lookupStatus(email)) as {
          statusLabel?: string;
        };
        if (lookup.statusLabel === "Deletion_Pending") {
          storage.set(STORAGE_KEYS.deleterror, lookup.statusLabel);
          navigate("/login/errorpage");
          return;
        }
        navigate("/dashboard/vouchers");
      } else if (getcustomer.status?.code === 401) {
        storage.set(
          STORAGE_KEYS.errormismatch,
          getcustomer.status.message ?? "",
        );
        navigate("/login/errorpage");
      }
    } catch (err) {
      const message =
        isAxiosError(err) &&
        err.response?.data &&
        typeof err.response.data === "object"
          ? ((err.response.data as { status?: { message?: string } }).status
              ?.message ?? t("common.genericError"))
          : t("common.genericError");
      toast.show(message);
    }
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

  return (
    <div className="login-page">
      <div className="main-layer">
        <div className="inner-layer">
          <div className="main-section">
            <form onSubmit={onSubmit} noValidate>
              <div className="section-2">
                <h1>{t("login.title")}</h1>
                <div className="matField">
                  <MatInput
                    label={t("login.emailLabel")}
                    type="email"
                    autoComplete="email"
                    error={emailError}
                    data-testid="login-email"
                    {...emailReg}
                  />
                </div>
                <div className="matField">
                  <MatInput
                    label={t("login.passwordLabel")}
                    type={hide ? "password" : "text"}
                    autoComplete="current-password"
                    error={passwordError}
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
                        alt="toggle"
                        loading="lazy"
                        onClick={() => setHide((p) => !p)}
                        data-testid="login-password-toggle"
                      />
                    }
                    data-testid="login-password"
                    {...passwordReg}
                  />
                </div>
              </div>
              <div className="section-3">
                <MatButton
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  data-testid="login-submit"
                >
                  {t("login.submit")}
                </MatButton>
                <div>
                  <p
                    onClick={() => navigate("/login/resetpassword")}
                    style={{ cursor: "pointer" }}
                    data-testid="login-forgot"
                  >
                    {t("login.forgotPassword")}
                  </p>
                  <p
                    onClick={() => navigate("/register")}
                    style={{ cursor: "pointer" }}
                    data-testid="login-register"
                  >
                    {t("login.notMember")}
                  </p>
                </div>
              </div>
            </form>

            {/* <div className="social-divider">alebo</div> */}
            <SocialLoginButtons onSocialClick={handleSocialClick} />

            <div className="section-4">
              <h1>
                {t("login.benefitsHeading")}{" "}
                <span className="Italictxt">{t("brand.forYou")}</span>
              </h1>
              <div className="benefits-div">
                {benefits.map((b) => (
                  <div key={b.alt} className="benefits-list">
                    <img loading="lazy" src={assetUrl(b.img)} alt={b.alt} />
                    <p>{b.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-7">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
