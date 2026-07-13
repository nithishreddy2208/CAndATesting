import type { Translation } from './sk';

/**
 * Slovenian (SI) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings here come
 * from the legacy `react-app-SI` SI app where available; the rest are
 * direct Slovenian renderings of the Slovak source.
 */
export const sl: Translation = {
  meta: {
    documentTitleHome: 'C&A | Domov',
    documentTitleLogin: 'C&A | Prijava',
    documentTitleRegister: 'C&A | Registracija',
    documentTitlePasswordUpdate: 'C&A | Geslo posodobljeno',
    documentTitleResetPassword: 'C&A | Spremeni geslo',
    documentTitleUnsubscribe: 'C&A | Odjava',
    documentTitleErrorPage: 'C&A | Napaka',
    documentTitleDashboard: 'C&A | Moj račun',
    documentTitlePoints: 'C&A | Moje točke',
    documentTitleVouchers: 'C&A | Moji kuponi',
  },

  common: {
    continue: 'Naprej',
    cancel: 'Prekliči',
    cancelAlt: 'Prekliči',
    back: 'Nazaj',
    submit: 'Pošlji',
    save: 'Shrani',
    or: 'ali',
    yes: 'Da',
    notNow: 'Ne zdaj',
    close: 'Zapri',
    change: 'sprememba',
    delete: 'izbriši',
    confirmOtp: 'Potrditev enkratne kode',
    signIn: 'Prijava',
    signOut: 'Odjava',
    loading: 'Nalaganje…',
    genericError: 'Napaka',
    updateFailed: 'Posodobitev ni uspela',
    sendFailed: 'Pošiljanje ni uspelo',
    somethingWrong: 'Nekaj je šlo narobe',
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
    myVouchers: 'Moji kuponi',
    myPoints: 'Moje točke',
    myAccount: 'Moj račun',
    shopOnline: 'Spletna trgovina',
    moreInfo: 'Več informacij',
  },

  footer: {
    faq: 'Pogosta vprašanja',
    terms: 'Pogoji in določila',
    privacy: 'Pravilnik o zasebnosti',
  },

  home: {
    welcome: 'Dobrodošli v C&A',
    subtitle: 'Od članstva vas ločita le še dva koraka.',
    benefitsHeading: 'Pridružite se zdaj in dobili boste:',
    joinNow: 'Pridružite se zdaj',
    signIn: 'Prijava',
    benefits: {
      welcomeDiscount: '10 % popusta za dobrodošlico',
      memberOffers: 'Posebne ponudbe in ugodnosti za člane z zbiranjem točk',
      saleDiscount: 'Dodaten popust za člane v času RAZPRODAJE',
      birthdayGift: 'Posebno darilo za rojstni dan',
      personalEmails: 'Prilagojena e-sporočila in novice',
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
    title: 'Prijava',
    emailLabel: 'E-poštni naslov',
    passwordLabel: 'Geslo',
    forgotPassword: 'Pozabljeno geslo',
    notMember: 'Nisem še član',
    submit: 'Naprej',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Vnesite svoj e-poštni naslov',
      emailInvalid: 'Vnesite veljaven e-poštni naslov',
      passwordRequired: 'Potrebno je vaše geslo',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'E-poštnega naslova s Facebooka ni bilo mogoče pridobiti. Poskusite znova.',
      facebookSessionInvalid: 'Strežnik ni mogel preveriti seje Facebook.',
      facebookSignInFailed: 'Prijava prek Facebooka ni uspela.',
      facebookAccountMissing:
        'Račun s tem e-naslovom ne obstaja. Nadaljujte z registracijo.',
    },
    benefits: {
      welcomeDiscount: 'Popust dobrodošlice',
      collectPoints: 'Zbiranje točk',
      specialOffers: 'Posebne ponudbe',
      birthdayGift: 'Darilo za rojstni dan',
    },
  },

  register: {
    title: 'Dobrodošli v C&A',
    description:
      'Ustvarite svoj račun C&A {forYou} tako, da spodaj vpišete svoje osebne podatke.',
    salutation: 'Naslavljanje',
    salutationOptions: {
      mrs: 'Ga.',
      mr: 'G.',
      other: 'Drugo',
    },
    emailLabel: 'E-poštni naslov',
    firstnameLabel: 'Ime',
    surnameLabel: 'Priimek',
    dobLabel: 'Moj datum rojstva',
    passwordLabel: 'Geslo',
    passwordHint: '8 znakov; 1 mala črka, 1 velika tiskana črka, 1 številka',
    submit: 'Naprej',
    signInInstead: 'Prijava',
    validation: {
      emailRequired: 'Vnesite svoj e-poštni naslov',
      emailInvalid: 'Vnesite veljaven e-poštni naslov',
      firstnameRequired: 'Vnesite ime',
      surnameRequired: 'Vnesite priimek',
      dobRequired: 'Izberite svoj datum rojstva',
      passwordRequired: 'Potrebno je vaše geslo',
      passwordMinLength: 'Geslo mora vsebovati vsaj 8 znakov',
      passwordNeedsUpper: 'Potrebna je velika tiskana črka',
      passwordNeedsLower: 'Potrebna je mala črka',
      passwordNeedsNumber: 'Potrebna je številka',
      passwordNoSpace: 'Presledek ni dovoljen',
    },
    consent: {
      almostDoneTitle: 'Skoraj ste že končali!',
      almostDoneText:
        'Dovolite nam, da vas obveščamo o prilagojenih ponudbah in sporočilih, mi pa vam bomo dodelili 10 % popusta za dobrodošlico pri vašem naslednjem nakupu.',
      pleaseAcceptTitle: 'Prosimo, sprejmite naša e-poštna sporočila',
      pleaseAcceptText:
        'Če želite prejeti 10 % popusta za dobrodošlico ter posebne članske ugodnosti in ponudbe, se morate strinjati s prejemanjem prilagojenih ponudb in sporočil po e-pošti.',
      termsLine: 'Z registracijo soglašate z našimi {terms} ter našo {privacy}',
      termsLink: 'Pogoji in določili',
      privacyLink: 'Politiko zasebnosti',
      checkboxText:
        'S soglasjem se strinjate s prejemanjem prilagojenih e-poštnih sporočil. Ta vsebujejo vam prilagojena priporočila za izdelke in opomnike, promocije in ankete, ki nam pomagajo pri nadaljnjem izboljševanju. Svoje soglasje lahko s klikom na povezavo za odjavo v e-sporočilu kadar koli prekličete. Za več informacij o uporabi podatkov, odjavi od naročnine in vaših pravicah si oglejte Pravilnik o zasebnosti novic C&A. S svojim soglasjem si zagotovite tudi 10 % popusta za dobrodošlico!',
      acceptCta: 'Naprej',
    },
    toasts: {
      facebookEmailMissing:
        'E-poštnega naslova s Facebooka ni bilo mogoče pridobiti. Poskusite znova.',
      facebookSessionInvalid: 'Strežnik ni mogel preveriti seje Facebook.',
      facebookFilled: 'Podatki s Facebooka so vneseni. Dopolnite geslo in nadaljujte.',
      facebookSignInFailed: 'Prijava prek Facebooka ni uspela.',
      alreadyRegistered: 'Ta e-poštni naslov je že registriran',
    },
  },

  resetPassword: {
    title: 'Spremeni geslo',
    emailLabel: 'E-poštni naslov',
    newPasswordLabel: 'Vnesite svoje novo geslo',
    confirmPasswordLabel: 'Ponovite svoje novo geslo',
    passwordHint: '8 znakov; 1 mala črka, 1 velika tiskana črka, 1 številka',
    submit: 'Naprej',
    otpInstruction:
      'Vnesite enkratno kodo, ki smo jo poslali na vaš registrirani e-poštni naslov.',
    confirmOtp: 'Potrditev enkratne kode',
    validation: {
      emailRequired: 'Vnesite svoj e-poštni naslov',
      emailInvalid: 'Vnesite veljaven e-poštni naslov',
      passwordRequired: 'Potrebno je vaše geslo',
      passwordMinLength: 'Geslo mora vsebovati vsaj 8 znakov',
      passwordNeedsUpper: 'Potrebna je velika tiskana črka',
      passwordNeedsLower: 'Potrebna je mala črka',
      passwordNeedsNumber: 'Potrebna je številka',
      passwordNoSpace: 'Presledek ni dovoljen',
      passwordsMustMatch: 'Obe gesli se morata ujemati',
    },
    toasts: {
      alreadyRegistered: 'Ta e-poštni naslov je že registriran',
      samePassword: 'Vaše novo geslo je enako trenutnemu',
    },
  },

  passwordUpdate: {
    successText: 'Vaše geslo je bilo posodobljeno. Prijavite se z novim geslom.',
    signInCta: 'Prijava',
  },

  errorPage: {
    pswdInvalid:
      'Ups! Nekaj se ne ujema. Preverite uporabniško ime in geslo ter poskusite znova.',
    registerInvalid: 'Ups, zdi se, da je nekaj narobe: ta e-poštni naslov ni registriran.',
    emailMismatch: 'Ups, zdi se, da je nekaj narobe: vnesite veljaven e-poštni naslov',
    deletePending:
      'Ups, zdi se, da je nekaj narobe: izbris računa je v obdelavi in bo zaključen v 24 urah.',
    tryAgain: 'Poskusite znova',
    register: 'Registrirajte se',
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
    membersGetMore: 'Člani dobijo več!',
    intro1:
      'Z vsakim opravljenim nakupom prejmete točke. Če nakupujete v spletni trgovini C&A, bodite pozorni, da boste uporabili isti e-naslov kot za C&A {forYou}.',
    intro2: 'Ko dosežete 150 točk, boste odklenili članstvo Plus in dobili še več.',
    intro3: 'Občasno vas bomo presenetili z nagradnim kuponom.',
    intro4: 'Po 30 dneh od nakupa se bodo točke prenesle na vaše stanje.',
    youHavePoints: 'Imate {points} točk',
    membershipStarted: 'Datum začetka članstva: {date}',
    pointsValidity: 'Vaše točke veljajo 12 mesecev od začetka vašega članskega leta.',
    historyHeading: 'Zgodovina točk',
    historyEmpty: 'Vaša zgodovina točk ni na voljo',
    pointsUnit: 'točke',
    pending: '(na čakanju)',
    purchase: 'Nakup',
    return: 'Vračilo',
    plusUpgrade: 'Napredovanje na Plus',
    pointsExpired: 'Točke so potekle',
    plusRenewal: 'Plus podaljšanje',
    on: 'na',
    showHistory: 'Zgodovina točk',
    goToVouchers: 'Pojdite na Moje kupone',
    moreInfo: 'Več informacij',
    plusBenefitsHeading: 'Prednosti članstva Plus',
    plusBenefitSale: 'Več popusta v času RAZPRODAJE',
    plusBenefitBirthday: 'Več za vaš rojstni dan',
    plusBenefitOffers: 'Več posebnih ponudb za člane Plus',
    startShopping: 'Začnite nakupovati pri C&A',
    backToPoints: 'Nazaj na Moje točke',
  },

  vouchers: {
    greeting: 'Pozdravljeni, {name}!',
    intro:
      'Tu lahko vedno najdete svoj ID člana in razpoložljive nagradne kupone. Uživajte v posebnih članskih ugodnostih in ponudbah.',
    membershipIdHeading: 'Moj ID člana',
    membershipIdHelp:
      'Med plačevanjem v trgovini vedno poskenirajte svoj ID člana in uživajte v vseh članskih ugodnostih in ponudbah.',
    noCoupons: 'Kuponi niso na voljo',
    myPointsHeading: 'Moje točke',
    myPointsBlurb:
      'Ali želite vedeti, koliko točk ste že zbrali? Kliknite spodnji gumb, da si ogledate stanje svojih točk.',
    goToPoints: 'Pojdite na Moje točke',
    goToShop: 'Pojdite v spletno trgovino C&A',
    backToVouchers: 'Nazaj na Moje kupone',
    coupon: {
      offlineInstruction:
        'Ob plačilu v trgovini poskenirajte to črtno kodo in svoj ID člana.',
      onlineInstruction: 'To kodo kupona uporabite med plačilom v spletni trgovini C&A',
      copyCode: 'Kopiraj to kodo',
      copiedToast: 'Koda kupona je kopirana',
      onlineCta: 'Kliknite tukaj za kodo spletnega kupona',
      validUntil: 'Uporabite pred {date}',
      tnc: 'Kliknite tukaj za pogoje ponudbe',
      switchToOffline: 'Kliknite tukaj za črtno kodo za popust v prodajalni',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Moji podatki',
      dob: 'Moj datum rojstva',
      emailPrefs: 'Moje e-poštne nastavitve',
      password: 'Moje geslo',
      account: 'Moj račun',
      membershipId: 'Moj ID člana',
    },
    edit: 'sprememba',
    deleteCta: 'izbriši',
    subscribed:
      'Naročeni ste na prejemanje prilagojenih sporočil C&A {forYou} po e-pošti.',
    unsubscribed: 'Odjavili ste se od prejemanja prilagojenih e-sporočil C&A {forYou}.',
    deletePending: 'Izbris računa je v obdelavi in bo zaključen v 24 urah.',
    deleteText: 'Izbriši moj račun. Tega dejanja ni mogoče razveljaviti.',
    membershipIdHelp:
      'Med plačevanjem v trgovini vedno poskenirajte svoj ID člana in uživajte v vseh članskih ugodnostih in ponudbah.',
    membershipBadge: 'ID člana',
    signOut: 'Odjava',
    salutationLabels: {
      mrs: 'Ga.',
      mr: 'G.',
      other: 'Drugo',
    },
    name: {
      title: 'Spremeni moje podatke',
      salutation: 'Naslavljanje',
      firstname: 'Ime',
      surname: 'Priimek',
      save: 'Shrani',
      validation: {
        salutationRequired: 'Izberite naslavljanje',
        firstnameRequired: 'Vnesite ime',
        surnameRequired: 'Vnesite priimek',
      },
    },
    dob: {
      title: 'Moj datum rojstva',
      label: 'Moj datum rojstva',
      help:
        'Sporočite nam datum rojstva – če ste naročeni na prejemanje prilagojenih sporočil, lahko pričakujete naše presenečenje za rojstni dan.',
      save: 'Shrani',
    },
    email: {
      title: 'Spremeni moj e-poštni naslov',
      label: 'Vnesite nov e-poštni naslov',
      unsubscribePrompt:
        'Če naših tržnih e-sporočil ne želite več prejemati, {action}.',
      unsubscribeCta: 'kliknite za odjavo',
      subscribePrompt: 'Če želite prejemati naša prilagojena e-sporočila, {action}.',
      subscribeCta: 'kliknite za prijavo',
      changeCta: 'Spremeni moj e-poštni naslov',
      otpSubject: 'Enkratna koda za spremembo e-poštnega naslova v C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Vaša enkratna koda je: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Vnesite svoj e-poštni naslov',
        emailInvalid: 'Vnesite veljaven e-poštni naslov',
      },
    },
    password: {
      title: 'Moje geslo',
      currentLabel: 'Vnesite svoje trenutno geslo',
      newLabel: 'Vnesite svoje novo geslo',
      confirmLabel: 'Ponovite svoje novo geslo',
      hint: '8 znakov; 1 mala črka, 1 velika tiskana črka, 1 številka',
      changeCta: 'Spremeni geslo',
      validation: {
        currentRequired: 'Potrebno je vaše geslo',
        minLength: 'Geslo mora vsebovati vsaj 8 znakov',
        sameAsCurrent: 'To geslo ste že uporabili, ustvarite novo.',
        passwordsMustMatch: 'Obe gesli se morata ujemati',
      },
    },
    popup: {
      otpInstruction:
        'Vnesite enkratno kodo, ki smo jo poslali na vaš registrirani e-poštni naslov.',
      confirmOtp: 'Potrditev enkratne kode',
      unsubscribe1Q1:
        'Ali ste prepričani, da se želite odjaviti od naših e-sporočil C&A {forYou}?',
      unsubscribe1Q2:
        'Po elektronski pošti ne boste več prejemali prilagojenih sporočil s posebnimi ponudbami za člane in drugimi ugodnostmi.',
      unsubscribeYes: 'Da, odjavi me',
      reallyQuestion: 'Ste prepričani?',
      unsubscribeCancel: 'Prekliči',
      unsubscribeDone:
        'Žal nam je, da odhajate!\n\nUspešno ste se odjavili od vam prilagojenih e-sporočil in novic.',
      subscribeYes: 'Da, naroči me',
      subscribeDone: 'Lepo vas je spet videti!',
      delete1:
        'Ste prepričani? Z izbrisom računa C&A {forYou}, izgubite dostop do posebnih ponudb in ugodnosti za člane, točk in članstva (Plus).',
      deleteYes: 'Da, izbriši moj račun',
      delete2:
        'Žal nam je, da odhajate.\n\nVaš račun C&A {forYou} je bil izbrisan, zato ne boste imeli več dostopa do posebnih ponudb in ugodnosti za člane, točk in članstva (Plus).\n\nTa zaslon lahko zaprete.',
      signoutClose: 'Ta zaslon lahko zaprete.',
    },
    toasts: {
      updateFailed: 'Posodobitev ni uspela',
      sendFailed: 'Pošiljanje ni uspelo',
      passwordChangeFailed: 'Sprememba gesla ni uspela',
      passwordSame: 'Vaše novo geslo je enako trenutnemu',
      passwordUpdated: 'Vaše geslo je bilo uspešno posodobljeno',
      somethingWrong: 'Nekaj je šlo narobe',
      emailUpdated:
        'Vaš e-poštni naslov je bil posodobljen. Prijavite se z novim e-poštnim naslovom.',
      emailUpdateFailed: 'Posodobitev e-poštnega naslova ni uspela',
      otpFailed: 'Preverjanje ni uspelo',
    },
  },

  facebookButton: {
    defaultLabel: 'Nadaljuj prek Facebooka',
    notConfigured: 'Prijava prek Facebooka še ni nastavljena',
    loading: 'Nalaganje…',
  },

  facebookAuth: {
    permissionDenied: 'Aplikacija nima dovoljenja vašega Facebook računa.',
    cancelled: 'Prijava prek Facebooka je bila preklicana.',
  },

  validators: {
    passwordNeedsUpper: 'Potrebna je velika tiskana črka',
    passwordNeedsLower: 'Potrebna je mala črka',
    passwordNeedsNumber: 'Potrebna je številka',
    passwordNoSpace: 'Presledek ni dovoljen',
    nameInvalid: 'Vnesite veljavno ime',
    nameNoSpecialChars: 'Posebni znaki niso dovoljeni',
    passwordsMustMatch: 'Gesli se ne ujemata.',
  },

  cmsKeys: {
    couponHowTo: 'Kako uporabite nagradne kupone',
    pointsHowItWorks: 'Tako deluje',
    pointsDeal: 'Dogovor je naslednji',
  },
};
