import type { Translation } from './sk';

/**
 * Hungarian (HU) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings come from the
 * legacy `react-app-HU` Hungarian app where available; the rest are direct
 * Hungarian renderings of the Slovak source.
 */
export const hu: Translation = {
  meta: {
    documentTitleHome: 'C&A | Kezdőlap',
    documentTitleLogin: 'C&A | Bejelentkezés',
    documentTitleRegister: 'C&A | Regisztráció',
    documentTitlePasswordUpdate: 'C&A | Jelszó frissítve',
    documentTitleResetPassword: 'C&A | Jelszó visszaállítása',
    documentTitleUnsubscribe: 'C&A | Leiratkozás',
    documentTitleErrorPage: 'C&A | Hiba',
    documentTitleDashboard: 'C&A | Fiókom',
    documentTitlePoints: 'C&A | Pontjaim',
    documentTitleVouchers: 'C&A | Kuponjaim',
  },

  common: {
    continue: 'Tovább',
    cancel: 'Mégsem',
    cancelAlt: 'Mégsem',
    back: 'Vissza',
    submit: 'Küldés',
    save: 'Mentés',
    or: 'vagy',
    yes: 'Igen',
    notNow: 'Most nem',
    close: 'Bezárás',
    change: 'módosítás',
    delete: 'törlés',
    confirmOtp: 'Erősítse meg az egyszeri kódot',
    signIn: 'Bejelentkezés',
    signOut: 'Kijelentkezés',
    loading: 'Betöltés…',
    genericError: 'Hiba',
    updateFailed: 'A frissítés sikertelen',
    sendFailed: 'A küldés sikertelen',
    somethingWrong: 'Valami hiba történt',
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
    myVouchers: 'Kuponjaim',
    myPoints: 'Pontjaim',
    myAccount: 'Fiókom',
    shopOnline: 'Vásárlás a webshopban',
    moreInfo: 'További információk',
  },

  footer: {
    faq: 'Gyakori kérdések',
    terms: 'Törzsvásárlói szabályzat',
    privacy: 'Adatvédelem',
  },

  home: {
    welcome: 'Üdv a C&A {forYou} világában!',
    subtitle: 'Már csak két lépésre vagy attól, hogy klubtag legyél.',
    benefitsHeading:
      'Legyél te is törzsvásárlónk, és élvezd a klubtagság előnyeit!',
    joinNow: 'Legyél te is törzsvásárlói tag!',
    signIn: 'Bejelentkezés',
    benefits: {
      welcomeDiscount: 'Új tagoknak 10%-os belépési kedvezmény',
      memberOffers:
        'Pontgyűjtéssel törzsvásárlóknak járó ajánlatok és előnyök',
      saleDiscount: 'LEÁRAZÁSOK idején extra kedvezmény klubtagjainknak',
      birthdayGift: 'Különleges születésnapi ajándék',
      personalEmails:
        'Személyre szabott ajánlatokat és előnyöket tartalmazó e-mailek és üzenetek',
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
    title: 'Bejelentkezés',
    emailLabel: 'E-mail-cím',
    passwordLabel: 'Jelszó',
    forgotPassword: 'Elfelejtettem a jelszavamat',
    notMember: 'Még nem vagyok tag',
    submit: 'Tovább',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Kérjük, add meg az e-mail-címedet.',
      emailInvalid: 'Kérjük, érvényes e-mail-címet adj meg.',
      passwordRequired: 'Add meg a jelszavadat.',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'A Facebook e-mail-címed nem érhető el. Kérjük, próbáld újra.',
      facebookSessionInvalid:
        'A szerver nem tudta ellenőrizni a Facebook munkamenetet.',
      facebookSignInFailed: 'A Facebookos bejelentkezés sikertelen.',
      facebookAccountMissing:
        'Ezzel az e-mail-címmel nem létezik fiók. Kérjük, folytasd a regisztrációval.',
    },
    benefits: {
      welcomeDiscount: 'belépési kedvezmény',
      collectPoints: 'pontgyűjtés',
      specialOffers: 'különleges ajánlatok',
      birthdayGift: 'születésnapi ajándék',
    },
  },

  register: {
    title: 'Üdv a C&A {forYou} világában!',
    description:
      'Hozd létre a C&A {forYou}-fiókodat! Ehhez szükségünk van az alábbi személyes adataidra.',
    salutation: 'Megszólítás',
    salutationOptions: {
      mrs: 'hölgy',
      mr: 'úr',
      other: 'egyéb',
    },
    emailLabel: 'E-mail-cím',
    firstnameLabel: 'Utónév',
    surnameLabel: 'Vezetéknév',
    dobLabel: 'Születési idő',
    passwordLabel: 'Jelszó',
    passwordHint: '8 karaktert, 1 kisbetűt, 1 nagybetűt, 1 számot',
    submit: 'Tovább',
    signInInstead: 'Bejelentkezés',
    validation: {
      emailRequired: 'Kérjük, add meg az e-mail-címedet.',
      emailInvalid: 'Kérjük, érvényes e-mail-címet adj meg.',
      firstnameRequired: 'Kérjük, add meg a keresztnevedet.',
      surnameRequired: 'Kérjük, add meg a vezetéknevedet.',
      dobRequired: 'Kérlek válassz születési dátumot',
      passwordRequired: 'Add meg a jelszavadat.',
      passwordMinLength: 'A jelszónak legalább 8 karakterből kell állnia.',
      passwordNeedsUpper: 'Egy nagybetű szükséges',
      passwordNeedsLower: 'Egy kisbetű szükséges',
      passwordNeedsNumber: 'Egy szám szükséges',
      passwordNoSpace: 'Szóköz nem engedélyezett',
    },
    consent: {
      almostDoneTitle: 'Már majdnem kész vagy!',
      almostDoneText:
        'Engedélyezd nekünk, hogy személyre szabott ajánlatokat és üzeneteket küldjünk neked, és erősítsd meg az e-mail-címedet. Ezután megajándékozunk egy 10%-os belépési kedvezménnyel, amelyet a következő vásárlásodnál használhatsz fel.',
      pleaseAcceptTitle:
        'Kérjük, engedélyezd, hogy e-mailben üzeneteket küldjünk neked',
      pleaseAcceptText:
        'Ha szeretnéd megkapni a 10%-os belépési kedvezményt és a törzsvásárlóknak járó előnyöket és ajánlatokat, hozzá kell járulnod, hogy személyre szabott ajánlatokat és üzeneteket küldjünk neked.',
      termsLine:
        'A regisztrálással egyúttal jelzed, hogy elfogadod {terms} és {privacy}.',
      termsLink: 'törzsvásárlói szabályzatunkat',
      privacyLink: 'adatvédelmi irányelveinket',
      checkboxText:
        'Az elfogadással beleegyezel abba, hogy személyre szabott üzeneteket küldjünk neked e-mailben. Ezek a levelek olyan ajánlatokat és emlékeztetőket tartalmaznak, amelyek érdekesek lehetnek számodra, valamint olyan promóciókat és felméréseket, amelyek célja, hogy javítsuk szolgáltatásaink minőségét. Jóváhagyásodat bármikor visszavonhatod. Ehhez csak rá kell kattintanod az e-mailjeinkben található leiratkozási hivatkozásra. A C&A hírleveleire vonatkozó adatvédelmi nyilatkozatból megtudhatod, hogyan használjuk fel az adatokat, hogyan iratkozhatsz le, és milyen jogok illetnek meg. Jóváhagyásoddal egyúttal jogot formálhatsz a 10%-os kuponra!',
      acceptCta: 'Tovább',
    },
    toasts: {
      facebookEmailMissing:
        'A Facebook e-mail-címed nem érhető el. Kérjük, próbáld újra.',
      facebookSessionInvalid:
        'A szerver nem tudta ellenőrizni a Facebook munkamenetet.',
      facebookFilled:
        'A Facebookról származó adatok kitöltve. Add meg a jelszavadat és folytasd.',
      facebookSignInFailed: 'A Facebookos bejelentkezés sikertelen.',
      alreadyRegistered: 'Az e-mail azonosító már regisztrálva van',
    },
  },

  resetPassword: {
    title: 'Jelszavam visszaállítása',
    emailLabel: 'E-mail-cím',
    newPasswordLabel: 'Kérlek add meg az új jelszavad',
    confirmPasswordLabel: 'Kérlek ismételd meg az új jelszavad',
    passwordHint: '8 karaktert, 1 kisbetűt, 1 nagybetűt, 1 számot',
    submit: 'Tovább',
    otpInstruction:
      'Kérlek, add meg az egyszer használatos kódot, amit elküldtünk a regisztrált e-mail címedre.',
    confirmOtp: 'Erősítse meg az egyszeri kódot',
    validation: {
      emailRequired: 'Kérjük, add meg az e-mail-címedet.',
      emailInvalid: 'Kérjük, érvényes e-mail-címet adj meg.',
      passwordRequired: 'Add meg a jelszavadat.',
      passwordMinLength: 'A jelszónak legalább 8 karakterből kell állnia.',
      passwordNeedsUpper: 'Egy nagybetű szükséges',
      passwordNeedsLower: 'Egy kisbetű szükséges',
      passwordNeedsNumber: 'Egy szám szükséges',
      passwordNoSpace: 'Szóköz nem engedélyezett',
      passwordsMustMatch: 'A jelszavaknak meg kell egyezniük.',
    },
    toasts: {
      alreadyRegistered: 'Az e-mail azonosító már regisztrálva van',
      samePassword: 'Az új jelszó megegyezik a jelenlegivel',
    },
  },

  passwordUpdate: {
    successText:
      'A jelszót megváltoztattuk. Kérjük, jelentkezz be az új jelszóval.',
    signInCta: 'Bejelentkezés',
  },

  errorPage: {
    pswdInvalid:
      'Hoppá! Valami nem stimmel. Kérjük, ellenőrizd a felhasználónevedet és jelszavadat, és próbáld újra.',
    registerInvalid:
      'Hoppá, valami nem stimmel: ez az e-mail cím nincs regisztrálva.',
    emailMismatch:
      'Hoppá, valami nem stimmel: kérjük, érvényes e-mail-címet adj meg.',
    deletePending:
      'Hoppá, valami nem stimmel: a fiók törlése folyamatban van, és 24 órán belül befejeződik.',
    tryAgain: 'Kérjük, próbáld újra',
    register: 'Kérlek regisztrálj',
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
    membersGetMore:
      'A C&A {forYou} klubtagok többet kapnak!',
    intro1:
      'Minden vásárlással pontokat gyűjthetsz. Ha a C&A webshopban vásárolsz, ügyelj arra, hogy ugyanazt az e-mail-címet használd, amelyet a C&A {forYou} programhoz használsz.',
    intro2:
      'Amikor eléred a 600 pontot, Plusz klubtaggá válsz, ami még több előnnyel jár.',
    intro3:
      'Minden összegyűjtött 300 pont után küldünk neked egy 10%-os kedvezményre jogosító kupont.',
    intro4: 'A pontok vásárlás után 30 nappal jelennek meg az egyenlegeden.',
    youHavePoints: '{points} pontod van.',
    membershipStarted:
      'Plusz klubtagságod ezen a napon veszi kezdetét: {date}',
    pointsValidity:
      'A pontok 12 hónapig érvényesek attól az időponttól számítva, amikor elnyerted a klubtagságot.',
    historyHeading: 'Pontjaid részletezése',
    historyEmpty: 'Pontjaid részletezése nem érhető el',
    pointsUnit: 'pontok',
    pending: '(még nem elszámolt pontok)',
    purchase: 'Vásárlás',
    return: 'Termék visszavétele',
    plusUpgrade: 'A Plusz szint elérésének időpontja',
    pointsExpired: 'Pontok lejártak',
    plusRenewal: 'A Plusz klubtagság újraindulásának időpontja',
    on: 'időpont',
    showHistory: 'Pontjaid részletezése',
    goToVouchers: 'Kuponjaim',
    moreInfo: 'További információk',
    plusBenefitsHeading: 'A Plusz tagság előnyei',
    plusBenefitSale: 'LEÁRAZÁSOK idején még nagyobb kedvezmény',
    plusBenefitBirthday: 'Még nagyobb meglepetés a születésnapodon',
    plusBenefitOffers: 'Különleges ajánlatok csak törzsvásárlói tagoknak',
    startShopping: 'Irány a C&A webshop!',
    backToPoints: 'Vissza a pontjaimhoz',
  },

  vouchers: {
    greeting: 'Kedves {name}!',
    intro:
      'Alább láthatod a törzsvásárlói azonosítódat és a kedvezményre jogosító kuponokat. Élvezd a törzsvásárlóknak járó előnyöket és ajánlatokat!',
    membershipIdHeading: 'Törzsvásárlói azonosítóm',
    membershipIdHelp:
      'Amikor üzleteinkben vásárolsz, fizetéskor mindig olvasd be a törzsvásárlói azonosítódat, mert csak így tudod igénybe venni a törzsvásárlóknak járó előnyöket és ajánlatokat.',
    noCoupons: 'Nincs elérhető kuponkód',
    myPointsHeading: 'Pontjaim',
    myPointsBlurb:
      'Szeretnéd tudni, hány pontot gyűjtöttél? Kattints a lenti gombra, és nézd meg a pontjaidat.',
    goToPoints: 'Megnézem a pontjaimat',
    goToShop: 'Irány a C&A webshop!',
    backToVouchers: 'Vissza a kuponjaimhoz',
    coupon: {
      offlineInstruction:
        'Amikor üzleteinkben vásárolsz, fizetéskor olvasd be ezt a vonalkódot és a törzsvásárlói azonosítódat.',
      onlineInstruction:
        'Amikor a C&A webshopjában vásárolsz, fizetéskor add meg ezt a kuponkódot',
      copyCode: 'Kód másolása',
      copiedToast: 'Kuponkód bemásolva',
      onlineCta: 'Kattints ide az online kuponkódodért.',
      validUntil: 'Érvényes: {date}-ig',
      tnc: 'Kattints ide, és olvasd el az ajánlatra vonatkozó feltételeket.',
      switchToOffline:
        'Kattints ide az üzleteinkben beváltható kedvezmény vonalkódjáért.',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Adataid',
      dob: 'Születési idő',
      emailPrefs: 'Az e-mailekre vonatkozó kérésed',
      password: 'Jelszó',
      account: 'Fiókod',
      membershipId: 'Törzsvásárlói azonosítóm',
    },
    edit: 'módosítás',
    deleteCta: 'törlés',
    subscribed:
      'Személyre szabott üzeneteket és e-maileket kapsz a C&A {forYou}-től.',
    unsubscribed:
      'Leiratkoztál a C&A {forYou} értesítéseiről.',
    deletePending:
      'A fiók törlése folyamatban van, és 24 órán belül befejeződik.',
    deleteText: 'Szeretném megszüntetni a fiókomat. Ez a művelet nem vonható vissza.',
    membershipIdHelp:
      'Amikor üzleteinkben vásárolsz, fizetéskor mindig olvasd be a törzsvásárlói azonosítódat, mert csak így tudod igénybe venni a törzsvásárlóknak járó előnyöket és ajánlatokat.',
    membershipBadge: 'törzsvásárlói azonosító',
    signOut: 'Kijelentkezés',
    salutationLabels: {
      mrs: 'hölgy',
      mr: 'úr',
      other: 'egyéb',
    },
    name: {
      title: 'Adataid',
      salutation: 'Megszólítás',
      firstname: 'Utónév',
      surname: 'Vezetéknév',
      save: 'Mentés',
      validation: {
        salutationRequired: 'Válassz megszólítást',
        firstnameRequired: 'Kérjük, add meg a keresztnevedet.',
        surnameRequired: 'Kérjük, add meg a vezetéknevedet.',
      },
    },
    dob: {
      title: 'Születési idő',
      label: 'Születési idő',
      help:
        'Mondd el a születési dátumodat, és ha fel vagy iratkozva arra, hogy személyre szabott üzeneteket fogadj tőlünk, akkor készülhetsz egy kis születésnapi meglepetésre tőlünk.',
      save: 'Mentés',
    },
    email: {
      title: 'Szeretném megváltoztatni az e-mail-címemet',
      label: 'Új e-mail-cím megadása',
      unsubscribePrompt:
        'Ha többé nem szeretnél marketingtartalmú e-maileket kapni tőlünk, kattints a {action}.',
      unsubscribeCta: 'leiratkozási lehetőségre',
      subscribePrompt:
        'Ha szeretnél személyre szabott üzeneteket kapni tőlünk e-mailben, kérjük, {action}.',
      subscribeCta: 'kattints ide',
      changeCta: 'Szeretném megváltoztatni az e-mail-címemet',
      otpSubject:
        'Egyszeri kód a C&A for you e-mail-cím megváltoztatásához',
      otpBody:
        '<!DOCTYPE html><html><body><p>Az egyszer használatos kódod: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Kérjük, add meg az e-mail-címedet.',
        emailInvalid: 'Kérjük, érvényes e-mail-címet adj meg.',
      },
    },
    password: {
      title: 'Jelszavam módosítása',
      currentLabel: 'Kérlek add meg a jelenlegi jelszavad',
      newLabel: 'Kérlek add meg az új jelszavad',
      confirmLabel: 'Kérlek ismételd meg az új jelszavad',
      hint: '8 karaktert, 1 kisbetűt, 1 nagybetűt, 1 számot',
      changeCta: 'Jelszó módosítás',
      validation: {
        currentRequired: 'Add meg a jelszavadat.',
        minLength: 'A jelszónak legalább 8 karakterből kell állnia.',
        sameAsCurrent: 'Ezt a jelszót már használtad. Kérjük, adj meg egy újat.',
        passwordsMustMatch: 'A jelszavaknak meg kell egyezniük.',
      },
    },
    popup: {
      otpInstruction:
        'Kérlek, add meg az egyszer használatos kódot, amit elküldtünk a regisztrált e-mail címedre.',
      confirmOtp: 'Erősítse meg az egyszeri kódot',
      unsubscribe1Q1:
        'Biztos, hogy le akarsz iratkozni a C&A {forYou} e-mailjeiről?',
      unsubscribe1Q2:
        'Többé nem küldünk neked e-mail-üzeneteket a törzsvásárlóknak járó ajánlatokról és egyéb előnyökről.',
      unsubscribeYes: 'Igen, leiratkozom',
      reallyQuestion: 'Biztos?',
      unsubscribeCancel: 'Mégsem',
      unsubscribeDone:
        'Sajnáljuk, hogy így döntöttél!\n\nSikeresen leiratkoztál a személyre szabott e-mailekről.',
      subscribeYes: 'Igen, feliratkozom',
      subscribeDone: 'Örülünk, hogy újra körünkben üdvözölhetünk!',
      delete1:
        'Biztos vagy benne? Ha megszünteted a C&A {forYou}-fiókodat, többé nem élvezheted a törzsvásárlóknak járó különleges ajánlatokat és előnyöket, továbbá elveszíted a pontjaidat és (Plusz) klubtagságodat.',
      deleteYes: 'Igen, kérem a fiókom megszüntetését',
      delete2:
        'Sajnáljuk, hogy így döntöttél.\n\nA fiókodat töröltük. Bezárhatod ezt a képernyőt.',
      signoutClose: 'Bezárhatod ezt a képernyőt.',
    },
    toasts: {
      updateFailed: 'A frissítés sikertelen',
      sendFailed: 'A küldés sikertelen',
      passwordChangeFailed: 'A jelszó módosítása sikertelen',
      passwordSame: 'Az új jelszó megegyezik a jelenlegivel',
      passwordUpdated: 'A jelszavadat visszaállítottuk.',
      somethingWrong: 'Valami hiba történt',
      emailUpdated:
        'Az e-mail azonosítód frissült, és a bejelentkezési munkameneted lejárt. Kérjük, jelentkezz be újra az új e-mail azonosítóddal.',
      emailUpdateFailed: 'Az e-mail-cím frissítése sikertelen',
      otpFailed: 'Az ellenőrzés sikertelen',
    },
  },

  facebookButton: {
    defaultLabel: 'Folytatás Facebookkal',
    notConfigured: 'A Facebookos bejelentkezés még nincs beállítva',
    loading: 'Betöltés…',
  },

  facebookAuth: {
    permissionDenied: 'Az alkalmazás nem kapott engedélyt a Facebook-fiókodtól.',
    cancelled: 'A Facebookos bejelentkezést megszakítottad.',
  },

  validators: {
    passwordNeedsUpper: 'Egy nagybetű szükséges',
    passwordNeedsLower: 'Egy kisbetű szükséges',
    passwordNeedsNumber: 'Egy szám szükséges',
    passwordNoSpace: 'Szóköz nem engedélyezett',
    nameInvalid: 'Adj meg érvényes nevet',
    nameNoSpecialChars: 'Speciális karakterek nem engedélyezettek',
    passwordsMustMatch: 'A jelszavak nem egyeznek.',
  },

  cmsKeys: {
    couponHowTo: 'Hogyan kell használni a kupont',
    pointsHowItWorks: 'A pontgyűjtés lényege',
    pointsDeal: 'Egészen pontosan',
  },
};
