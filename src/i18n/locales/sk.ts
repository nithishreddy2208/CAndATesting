/**
 * Slovak (SK) translations.
 *
 * Structure: free-form nested objects. Values must be strings, optionally
 * with `{name}`-style placeholders (resolved at runtime by `t(key, vars)`).
 *
 * Keep this object as the single source of truth for Slovak copy across the
 * app. Mirror the same shape in `en.ts` (and any future locale files) so the
 * `Translation` type stays consistent.
 */

export const sk = {
  meta: {
    documentTitleHome: 'C&A | Domov',
    documentTitleLogin: 'C&A | Prihlásiť sa',
    documentTitleRegister: 'C&A | Registrácia',
    documentTitlePasswordUpdate: 'C&A | Heslo aktualizované',
    documentTitleResetPassword: 'C&A | Zmeniť heslo',
    documentTitleUnsubscribe: 'C&A | Odhlásenie',
    documentTitleErrorPage: 'C&A | Chyba',
    documentTitleDashboard: 'C&A | Môj účet',
    documentTitlePoints: 'C&A | Moje body',
    documentTitleVouchers: 'C&A | Moje kupóny',
  },

  common: {
    continue: 'Pokračovať',
    cancel: 'Zrušiť',
    cancelAlt: 'Prekliči',
    back: 'Späť',
    submit: 'Odoslať',
    save: 'Uložiť',
    or: 'alebo',
    yes: 'Áno',
    notNow: 'Teraz nie',
    close: 'Zavrieť',
    change: 'zmeniť',
    delete: 'odstrániť',
    confirmOtp: 'Potvrďte jednorazový kód',
    signIn: 'Prihlásiť sa',
    signOut: 'Odhlásiť sa',
    loading: 'Načítava sa…',
    genericError: 'Nastala chyba',
    updateFailed: 'Aktualizácia zlyhala',
    sendFailed: 'Odoslanie zlyhalo',
    somethingWrong: 'Niečo sa pokazilo',
  },

  brand: {
    forYou: 'for you',
    cna: 'C&A',
  },

  altText: {
    logo: 'logo',
    closeButton: 'close btn',
    profile: 'profile',
    party: 'party',
    emailIcon: 'email icon',
    lockIcon: 'lock icon',
    deleteIcon: 'delete icon',
    appleWallet: 'apple wallet',
    googleWallet: 'google wallet',
    membershipLogo: 'logo',
    scannerImage: 'scannerimage',
    toggle: 'toggle',
    arrow: 'arrow',
    globe: 'globe',
    cnaLogo: 'C&A',
    priceTag: 'price-tag',
    cake: 'cake',
    coupon: 'My voucher',
    points: 'My point',
    myAccount: 'My account',
    shop: 'shop online',
    moreInfo: 'more info',
  },

  header: {
    myVouchers: 'Moje kupóny',
    myPoints: 'Moje body',
    myAccount: 'Môj účet',
    shopOnline: 'Nakupujte online',
    moreInfo: 'Viac informácií',
  },

  footer: {
    faq: 'Časté otázky',
    terms: 'Zmluvné podmienky',
    privacy: 'Zásady ochrany osobných údajov',
  },

  home: {
    welcome: 'Vitajte v C&A',
    subtitle: 'Od členstva vás delia už len dva kroky.',
    benefitsHeading: 'Pripojte sa už teraz a získate:',
    joinNow: 'Pripojte sa teraz',
    signIn: 'Prihlásiť sa',
    benefits: {
      welcomeDiscount: '10 % zľavu na privítanie',
      memberOffers: 'Špeciálne členské ponuky a výhody zbieraním bodov',
      saleDiscount: 'Extra členskú zľavu počas VÝPREDAJA',
      birthdayGift: 'Špeciálny darček k narodeninám',
      personalEmails: 'Personalizované e-maily a komunikáciu',
    },
    benefitAlts: {
      gift: 'gift png',
      party: 'party png',
      priceTag: 'price-tag png',
      cake: 'cake png',
      envelope: 'envelope png',
    },
  },

  login: {
    title: 'Prihlásiť sa',
    emailLabel: 'E-mailová adresa',
    passwordLabel: 'Heslo',
    forgotPassword: 'Zabudol(a) som heslo',
    notMember: 'Zatiaľ nie som členom',
    submit: 'Pokračovať',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Zadajte svoju e-mailovú adresu',
      emailInvalid: 'Zadajte platnú e-mailovú adresu',
      passwordRequired: 'Vyžaduje sa vaše heslo',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'E-mailovú adresu z Facebooku sa nepodarilo získať. Skúste to znova.',
      facebookSessionInvalid: 'Server nedokázal overiť Facebook reláciu.',
      facebookSignInFailed: 'Nepodarilo sa prihlásiť cez Facebook.',
      facebookAccountMissing:
        'Účet s týmto e-mailom neexistuje. Pokračujte registráciou.',
    },
    benefits: {
      welcomeDiscount: 'Zľava na privítanie',
      collectPoints: 'Zbierajte body',
      specialOffers: 'Špeciálne ponuky',
      birthdayGift: 'Narodeninový darček',
    },
  },

  register: {
    title: 'Vitajte v C&A',
    description:
      'Vytvorte si účet C&A {forYou} zadaním svojich osobných údajov nižšie.',
    salutation: 'Oslovenie',
    salutationOptions: {
      mrs: 'Pani',
      mr: 'Pán',
      other: 'Iné',
    },
    emailLabel: 'E-mailová adresa',
    firstnameLabel: 'Krstné meno',
    surnameLabel: 'Priezvisko',
    dobLabel: 'Dátum môjho narodenia',
    passwordLabel: 'Heslo',
    passwordHint: '8 znakov; 1 malé písmeno, 1 veľké písmeno, 1 číslo',
    submit: 'Pokračovať',
    signInInstead: 'Prihlásiť sa',
    validation: {
      emailRequired: 'Zadajte svoju e-mailovú adresu',
      emailInvalid: 'Zadajte platnú e-mailovú adresu',
      firstnameRequired: 'Zadajte svoje krstné meno',
      surnameRequired: 'Zadajte svoje priezvisko',
      dobRequired: 'Vyberte dátum narodenia',
      passwordRequired: 'Vyžaduje sa vaše heslo',
      passwordMinLength: 'Heslo musí mať aspoň 8 znakov',
      passwordNeedsUpper: 'Vyžaduje sa veľké písmeno',
      passwordNeedsLower: 'Vyžaduje sa malé písmeno',
      passwordNeedsNumber: 'Vyžaduje sa číslo',
      passwordNoSpace: 'Medzera nie je povolená',
    },
    consent: {
      almostDoneTitle: 'Ste takmer na konci!',
      almostDoneText:
        'Dovoľte nám, aby sme vás kontaktovali s personalizovanými ponukami a správami a pri ďalšom nákupe vám poskytneme 10 % zľavu na privítanie.',
      pleaseAcceptTitle: 'Prosím, prijmite naše e-mailové správy',
      pleaseAcceptText:
        'Ak chcete získať 10 % zľavu na privítanie a špeciálne členské výhody a ponuky, musíte súhlasiť s doručovaním personalizovaných ponúk a správ prostredníctvom e-mailu.',
      termsLine: 'Registráciou súhlasíte s našimi {terms} a našimi {privacy}',
      termsLink: 'Zmluvnými podmienkami',
      privacyLink: 'Zásadami ochrany osobných údajov',
      checkboxText:
        'Súhlasom povoľujete doručovanie personalizovaných e-mailov. Obsahujú odporúčania a pripomenutia produktov, ktoré sú vám prispôsobené na mieru, propagačné akcie a prieskumy, ktoré nám pomáhajú ďalej sa zlepšovať. Svoj súhlas môžete kedykoľvek odvolať kliknutím na odkaz na odhlásenie sa v e-mailoch. Viac informácií o používaní údajov, odhlásení sa a vašich právach nájdete v Zásadách ochrany osobných údajov bulletinu C&A. Svojím súhlasom si zároveň zaistíte svoju 10 % zľavu na privítanie!',
      acceptCta: 'Pokračovať',
    },
    toasts: {
      facebookEmailMissing:
        'E-mailovú adresu z Facebooku sa nepodarilo získať. Skúste to znova.',
      facebookSessionInvalid: 'Server nedokázal overiť Facebook reláciu.',
      facebookFilled: 'Údaje z Facebooku boli vyplnené. Doplňte heslo a pokračujte.',
      facebookSignInFailed: 'Nepodarilo sa prihlásiť cez Facebook.',
      alreadyRegistered: 'Táto e-mailová adresa je už zaregistrovaná',
    },
  },

  resetPassword: {
    title: 'Zmeniť heslo',
    emailLabel: 'E-mailová adresa',
    newPasswordLabel: 'Zadajte svoje nové heslo',
    confirmPasswordLabel: 'Zopakujte svoje nové heslo',
    passwordHint: '8 znakov; 1 malé písmeno, 1 veľké písmeno, 1 číslo',
    submit: 'Pokračovať',
    otpInstruction:
      'Zadajte jednorazový kód, ktorý sme vám poslali na vašu registrovanú e-mailovú adresu',
    confirmOtp: 'Potvrďte jednorazový kód',
    validation: {
      emailRequired: 'Zadajte svoju e-mailovú adresu',
      emailInvalid: 'Zadajte platnú e-mailovú adresu',
      passwordRequired: 'Vyžaduje sa vaše heslo',
      passwordMinLength: 'Heslo musí mať aspoň 8 znakov',
      passwordNeedsUpper: 'Vyžaduje sa veľké písmeno',
      passwordNeedsLower: 'Vyžaduje sa malé písmeno',
      passwordNeedsNumber: 'Vyžaduje sa číslo',
      passwordNoSpace: 'Medzera nie je povolená',
      passwordsMustMatch: 'Obe heslá sa musia zhodovať',
    },
    toasts: {
      alreadyRegistered: 'Táto e-mailová adresa je už zaregistrovaná',
      samePassword: 'Vaše nové heslo a aktuálne heslo sú rovnaké',
    },
  },

  passwordUpdate: {
    successText: 'Vaše heslo bolo aktualizované. Prihlásiť sa novým heslom.',
    signInCta: 'Prihlásiť sa',
  },

  errorPage: {
    pswdInvalid:
      'Ale nie! Niečo nesedí. Skontrolujte svoje používateľské meno a heslo a skúste to znova.',
    registerInvalid:
      'Ale nie, niečo asi nie je v poriadku: táto e-mailová adresa nie je registrovaná.',
    emailMismatch: 'Ale nie, niečo asi nie je v poriadku: zadajte platnú e-mailovú adresu',
    deletePending:
      'Ale nie, niečo asi nie je v poriadku: prebieha odstránenie účtu a táto činnosť sa dokončí do 24 hodín.',
    tryAgain: 'Skúste to znova',
    register: 'Zaregistrujte sa',
  },

  unsubscribe: {
    leftTitle: "We're sorry to see you go!",
    leftText1:
      "You've successfully unsubscribed from personalised email messages from C&A for you.",
    leftText2:
      "Don't worry, you can still access our exclusive member offers and benefits by logging into your C&A for you account.",
    leftText3:
      'You might still receive other C&A email communications, but you can opt out by using the unsubscribe link in those emails.',
    leftText4: 'Please allow up to 24 hours for these changes to take effect.',
    backTitle: 'Good to see you back!',
    backText1:
      "You've successfully subscribed from personalised email messages from C&A for you.",
    backText2: 'Please allow up to 24 hours for these changes to take effect.',
    back: 'Back',
  },

  points: {
    membersGetMore: 'Členovia získavajú viac!',
    intro1:
      'Za každý nákup zbierate body. Ak nakupujete v online obchode C&A, uistite sa, že používate rovnakú e-mailovú adresu, akú používate v programe C&A {forYou}.',
    intro2: 'Keď dosiahnete 150 bodov, odomknete naše Plus členstvo a získate ešte viac.',
    intro3: 'Z času na čas vás prekvapíme kupónom s odmenou.',
    intro4: 'Body sa pripíšu k vášmu bodovému stavu 30 dní po vašom nákupe.',
    youHavePoints: 'Máte {points} bodov',
    membershipStarted: 'Dátum začiatku vášho členstva: {date}',
    pointsValidity: 'Vaše body sú platné 12 mesiacov od začiatku roku vášho členstva.',
    historyHeading: 'História bodov',
    historyEmpty: 'Vaša história bodov nie je k dispozícii',
    pointsUnit: 'body',
    pending: '(prebieha)',
    purchase: 'Nákup',
    return: 'Vrátenie',
    plusUpgrade: 'Zvýšenie úrovne na Plus povolené',
    pointsExpired: 'Platnosť bodov vypršala',
    plusRenewal: 'Obnovenie Plus povolené',
    on: 'dňa',
    showHistory: 'História bodov',
    goToVouchers: 'Prejsť na Moje kupóny',
    moreInfo: 'Viac informácií',
    plusBenefitsHeading: 'Výhody Plus členstva',
    plusBenefitSale: 'Ďalšie zľavy počas VÝPREDAJA',
    plusBenefitBirthday: 'Viac k narodeninám',
    plusBenefitOffers: 'Viac špeciálnych ponúk pre Plus členov',
    startShopping: 'Začnite nakupovať v C&A',
    backToPoints: 'Naspäť na Moje body',
  },

  vouchers: {
    greeting: 'Dobrý deň {name}!',
    intro:
      'tu vždy nájdete svoje členské ID a dostupné kupóny s odmenou. Využite svoje špeciálne členské výhody a ponuky.',
    membershipIdHeading: 'Moje členské ID',
    membershipIdHelp:
      'Počas platby v predajniach vždy naskenujte svoje členské ID, aby ste mohli využívať všetky členské výhody a ponuky.',
    noCoupons: 'K dispozícii nie je žiadny kupón',
    myPointsHeading: 'Moje body',
    myPointsBlurb:
      'Chcete vedieť, koľko bodov ste už nazbierali? Stačí kliknúť na tlačidlo nižšie a zobrazí sa vám bodový stav.',
    goToPoints: 'Prejsť na Moje body',
    goToShop: 'Prejsť do online obchodu C&A',
    backToVouchers: 'Naspäť na Moje kupóny',
    coupon: {
      offlineInstruction:
        'Naskenujte tento čiarový kód a svoje členské ID pri pokladni v predajniach.',
      onlineInstruction: 'Tento kód kupónu použite pri platení v online obchode C&A',
      copyCode: 'Skopírovať tento kód',
      copiedToast: 'Kód kupónu sa skopíroval',
      onlineCta: 'Kliknutím sem získate svoj zľavový kód pre online',
      validUntil: 'Použite najneskôr {date}',
      tnc: 'Kliknutím sem zobrazíte zmluvné podmienky ponuky',
      switchToOffline: 'Kliknutím sem zobrazíte čiarový kód zľavy v predajniach',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Moje údaje',
      dob: 'Dátum môjho narodenia',
      emailPrefs: 'Moje predvoľby e-mailu',
      password: 'Moje heslo',
      account: 'Môj účet',
      membershipId: 'Moje členské ID',
    },
    edit: 'zmeniť',
    deleteCta: 'odstrániť',
    subscribed:
      'Prihlásili ste sa na odber personalizovaných správ z C&A {forYou} prostredníctvom e-mailu.',
    unsubscribed: 'Zrušili ste odber personalizovaných e-mailov z C&A {forYou}.',
    deletePending: 'Odstránenie účtu sa spracováva a bude dokončené do 24 hodín.',
    deleteText: 'Odstrániť môj účet. Táto akcia sa nedá vrátiť späť.',
    membershipIdHelp:
      'Počas platby v predajniach vždy naskenujte svoje členské ID, aby ste mohli využívať všetky členské výhody a ponuky.',
    membershipBadge: 'členské ID',
    signOut: 'Odhlásiť sa',
    salutationLabels: {
      mrs: 'Pani',
      mr: 'Pán',
      other: 'Iné',
    },
    name: {
      title: 'Zmeniť moje údaje',
      salutation: 'Oslovenie',
      firstname: 'Krstné meno',
      surname: 'Priezvisko',
      save: 'Uložiť',
      validation: {
        salutationRequired: 'Vyberte svoje oslovenie',
        firstnameRequired: 'Zadajte svoje krstné meno',
        surnameRequired: 'Zadajte svoje priezvisko',
      },
    },
    dob: {
      title: 'Dátum môjho narodenia',
      label: 'Dátum môjho narodenia',
      help:
        'Uveďte svoj dátum narodenia – ak ste sa prihlásili na odber personalizovaných správ, získate od nás malé narodeninové prekvapenie.',
      save: 'Uložiť',
    },
    email: {
      title: 'Zmeniť moju e-mailovú adresu',
      label: 'Zadajte novú e-mailovú adresu',
      unsubscribePrompt:
        'Ak už nechcete dostávať naše marketingové e-maily, {action}.',
      unsubscribeCta: 'kliknutím sa odhláste z ich odberu',
      subscribePrompt: 'Ak chcete dostávať naše personalizované e-mailové správy, {action}.',
      subscribeCta: 'kliknutím sa prihláste na odber',
      changeCta: 'Zmeniť moju e-mailovú adresu',
      otpSubject: 'Jednorazový kód na zmenu e-mailovej adresy v C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Váš jednorazový kód je: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Zadajte svoju e-mailovú adresu',
        emailInvalid: 'Zadajte platnú e-mailovú adresu',
      },
    },
    password: {
      title: 'Moje heslo',
      currentLabel: 'Zadajte svoje aktuálne heslo',
      newLabel: 'Zadajte svoje nové heslo',
      confirmLabel: 'Zopakujte svoje nové heslo',
      hint: '8 znakov; 1 malé písmeno, 1 veľké písmeno, 1 číslo',
      changeCta: 'Zmeniť heslo',
      validation: {
        currentRequired: 'Vyžaduje sa vaše heslo',
        minLength: 'Heslo musí mať aspoň 8 znakov',
        sameAsCurrent: 'Toto heslo ste už použili, vytvorte si nové',
        passwordsMustMatch: 'Obe heslá sa musia zhodovať',
      },
    },
    popup: {
      otpInstruction:
        'Zadajte jednorazový kód, ktorý sme vám poslali na vašu registrovanú e-mailovú adresu',
      confirmOtp: 'Potvrďte jednorazový kód',
      unsubscribe1Q1:
        'Naozaj sa chcete odhlásiť z odberu našich e-mailov z C&A {forYou}?',
      unsubscribe1Q2:
        'Už nebudete dostávať e-mailom personalizované správy so špeciálnymi členskými ponukami a inými výhodami.',
      unsubscribeYes: 'Áno, zrušiť odber',
      reallyQuestion: 'Naozaj?',
      unsubscribeCancel: 'Zrušiť',
      unsubscribeDone:
        'Je nám ľúto, že odchádzate!\n\nÚspešne ste zrušili odber personalizovaných e-mailov a komunikácie.',
      subscribeYes: 'Áno, prihlásiť sa na odber',
      subscribeDone: 'Radi vás opäť vidíme!',
      delete1:
        'Naozaj? Odstránenie vášho účtu C&A {forYou} bude mať za následok stratu prístupu k špeciálnym členským ponukám a výhodám, bodom a vášmu (Plus) členstvu.',
      deleteYes: 'Áno, odstrániť môj účet',
      delete2:
        'Je nám ľúto, že odchádzate.\n\nVáš účet C&A {forYou} bol odstránený, už nebudete mať prístup k špeciálnym členským ponukám a výhodám, bodom a vášmu (Plus) členstvu.\n\nTúto obrazovku môžete zavrieť.',
      signoutClose: 'Túto obrazovku môžete zavrieť.',
    },
    toasts: {
      updateFailed: 'Aktualizácia zlyhala',
      sendFailed: 'Odoslanie zlyhalo',
      passwordChangeFailed: 'Zmena hesla zlyhala',
      passwordSame: 'Vaše nové heslo a aktuálne heslo sú rovnaké',
      passwordUpdated: 'Vaše heslo bolo úspešne obnovené',
      somethingWrong: 'Niečo sa pokazilo',
      emailUpdated:
        'Vaša e-mailová adresa bola aktualizovaná. Prihláste sa prosím s novou e-mailovou adresou.',
      emailUpdateFailed: 'Email update failed',
      otpFailed: 'Overenie zlyhalo',
    },
  },

  facebookButton: {
    defaultLabel: 'Pokračovať cez Facebook',
    notConfigured: 'Facebook prihlásenie zatiaľ nie je nakonfigurované',
    loading: 'Načítava sa…',
  },

  facebookAuth: {
    permissionDenied: 'Aplikácia nemá povolenie z vášho Facebook účtu.',
    cancelled: 'Prihlásenie cez Facebook bolo zrušené.',
  },

  validators: {
    passwordNeedsUpper: 'Vyžaduje sa veľké písmeno',
    passwordNeedsLower: 'Vyžaduje sa malé písmeno',
    passwordNeedsNumber: 'Vyžaduje sa číslo',
    passwordNoSpace: 'Medzera nie je povolená',
    nameInvalid: 'Zadajte platné meno',
    nameNoSpecialChars: 'Nevyžaduje sa špeciálny znak',
    passwordsMustMatch: 'Heslá sa nezhodujú.',
  },

  /**
   * CMS lookup keys used to resolve region-specific reward/marketing copy
   * coming back from the loyalty backend. The values must match the entry
   * names the regional CMS uses; they are NOT user-visible labels.
   */
  cmsKeys: {
    couponHowTo: 'Ako používať kupóny s odmenou',
    pointsHowItWorks: 'Funguje to takto',
    pointsDeal: 'Tu je ponuka',
  },
} as const;

/**
 * Loosens the literal-string types produced by `as const` while preserving
 * the nested key structure, so other locale files can supply any `string`
 * value for the same key paths.
 */
type WidenStrings<T> = {
  [K in keyof T]: T[K] extends string ? string : WidenStrings<T[K]>;
};

export type Translation = WidenStrings<typeof sk>;
