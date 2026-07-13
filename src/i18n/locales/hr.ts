import type { Translation } from './sk';

/**
 * Croatian (HR) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings come from the
 * legacy `react-app-HR` Croatian app where available; the rest are direct
 * Croatian renderings of the Slovak source.
 */
export const hr: Translation = {
  meta: {
    documentTitleHome: 'C&A | Početna',
    documentTitleLogin: 'C&A | Prijava',
    documentTitleRegister: 'C&A | Registracija',
    documentTitlePasswordUpdate: 'C&A | Lozinka ažurirana',
    documentTitleResetPassword: 'C&A | Promijeni lozinku',
    documentTitleUnsubscribe: 'C&A | Otkazivanje',
    documentTitleErrorPage: 'C&A | Pogreška',
    documentTitleDashboard: 'C&A | Moj račun',
    documentTitlePoints: 'C&A | Moji bodovi',
    documentTitleVouchers: 'C&A | Moji kuponi',
  },

  common: {
    continue: 'Nastavak',
    cancel: 'Poništi',
    cancelAlt: 'Poništi',
    back: 'Natrag',
    submit: 'Pošalji',
    save: 'Spremi',
    or: 'ili',
    yes: 'Da',
    notNow: 'Ne sada',
    close: 'Zatvori',
    change: 'promijeni',
    delete: 'izbriši',
    confirmOtp: 'Potvrdite jednokratnu šifru',
    signIn: 'Prijava',
    signOut: 'Odjava',
    loading: 'Učitavanje…',
    genericError: 'Greška',
    updateFailed: 'Ažuriranje nije uspjelo',
    sendFailed: 'Slanje nije uspjelo',
    somethingWrong: 'Nešto je pošlo po zlu',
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
    myPoints: 'Moji bodovi',
    myAccount: 'Moj račun',
    shopOnline: 'Online kupovina',
    moreInfo: 'Više informacija',
  },

  footer: {
    faq: 'Česta pitanja',
    terms: 'Uvjeti i odredbe',
    privacy: 'Pravilnik o zaštiti privatnosti',
  },

  home: {
    welcome: 'Dobro došli u program vjernosti C&A',
    subtitle: 'Postanite član u samo dva koraka.',
    benefitsHeading: 'Pridružite nam se sada i dobit ćete:',
    joinNow: 'Pridružite nam se',
    signIn: 'Prijava',
    benefits: {
      welcomeDiscount: '10 % popusta dobrodošlice',
      memberOffers: 'Posebne članske ponude i pogodnosti skupljanjem bodova',
      saleDiscount: 'Dodatni popust za članove tijekom RASPRODAJE',
      birthdayGift: 'Poseban rođendanski poklon',
      personalEmails: 'Personalizirane e-poruke i komunikaciju',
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
    emailLabel: 'Adresa e-pošte',
    passwordLabel: 'Lozinka',
    forgotPassword: 'Zaboravljena lozinka',
    notMember: 'Još nisam član',
    submit: 'Nastavak',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Unesite svoju adresu e-pošte',
      emailInvalid: 'Unesite valjanu adresu e-pošte',
      passwordRequired: 'Potrebna je lozinka',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'Adresu e-pošte s Facebooka nije moguće dohvatiti. Pokušajte ponovno.',
      facebookSessionInvalid: 'Poslužitelj nije mogao provjeriti Facebook sesiju.',
      facebookSignInFailed: 'Prijava putem Facebooka nije uspjela.',
      facebookAccountMissing:
        'Račun s ovom adresom e-pošte ne postoji. Nastavite registracijom.',
    },
    benefits: {
      welcomeDiscount: 'Popust dobrodošlice',
      collectPoints: 'Skupljanje bodova',
      specialOffers: 'Posebne ponude',
      birthdayGift: 'Rođendanski poklon',
    },
  },

  register: {
    title: 'Dobro došli u C&A',
    description:
      'Kreirajte svoj korisnički račun C&A {forYou} unošenjem osobnih detalja u nastavku.',
    salutation: 'Oslovljavanje',
    salutationOptions: {
      mrs: 'Gđa/gđica',
      mr: 'Gosp.',
      other: 'Drugo',
    },
    emailLabel: 'Adresa e-pošte',
    firstnameLabel: 'Ime',
    surnameLabel: 'Prezime',
    dobLabel: 'Datum rođenja',
    passwordLabel: 'Lozinka',
    passwordHint: '8 znakova; 1 malo slovo, 1 veliko slovo, 1 brojku',
    submit: 'Nastavak',
    signInInstead: 'Prijava',
    validation: {
      emailRequired: 'Unesite svoju adresu e-pošte',
      emailInvalid: 'Unesite valjanu adresu e-pošte',
      firstnameRequired: 'Unesite svoje ime',
      surnameRequired: 'Unesite svoje prezime',
      dobRequired: 'Odaberite svoj datum rođenja',
      passwordRequired: 'Potrebna je lozinka',
      passwordMinLength: 'Lozinka mora imati najmanje 8 znakova',
      passwordNeedsUpper: 'Potrebno je veliko slovo',
      passwordNeedsLower: 'Potrebno je malo slovo',
      passwordNeedsNumber: 'Potrebna je brojka',
      passwordNoSpace: 'Razmak nije dopušten',
    },
    consent: {
      almostDoneTitle: 'Skoro ste gotovi!',
      almostDoneText:
        'Dajte nam svoj pristanak za kontakt s personaliziranim ponudama i porukama i darovat ćemo vam 10 % popusta dobrodošlice koji možete koristiti pri sljedećoj kupovini.',
      pleaseAcceptTitle: 'Prihvatite naše poruke e-pošte',
      pleaseAcceptText:
        'Da biste ostvarili 10 % popusta dobrodošlice i posebne članske pogodnosti i ponude, trebate pristati na primanje personaliziranih ponuda i poruka putem e-pošte.',
      termsLine: 'Registracijom prihvaćate naše {terms} te naš {privacy}',
      termsLink: 'Uvjete i odredbe',
      privacyLink: 'Pravilnik o zaštiti privatnosti',
      checkboxText:
        'Vaša suglasnost znači pristanak na primanje personaliziranih e-poruka. One sadrže preporuke proizvoda i podsjetnike prilagođene vama, promocije i ankete koje nam pomažu da se poboljšamo. Svoju suglasnost možete povući u svakom trenutku klikom na poveznicu za otkazivanje u e-porukama. Više informacija o korištenju podataka, otkazivanju i svojim pravima potražite u biltenu C&A s Pravilnikom o zaštiti privatnosti. Svojim pristankom također osiguravate svojih 10 % popusta dobrodošlice!',
      acceptCta: 'Nastavak',
    },
    toasts: {
      facebookEmailMissing:
        'Adresu e-pošte s Facebooka nije moguće dohvatiti. Pokušajte ponovno.',
      facebookSessionInvalid: 'Poslužitelj nije mogao provjeriti Facebook sesiju.',
      facebookFilled: 'Podaci s Facebooka su popunjeni. Dopunite lozinku i nastavite.',
      facebookSignInFailed: 'Prijava putem Facebooka nije uspjela.',
      alreadyRegistered: 'Ova adresa e-pošte je već registrirana',
    },
  },

  resetPassword: {
    title: 'Promijeni lozinku',
    emailLabel: 'Adresa e-pošte',
    newPasswordLabel: 'Unesite novu lozinku',
    confirmPasswordLabel: 'Ponovite novu lozinku',
    passwordHint: '8 znakova; 1 malo slovo, 1 veliko slovo, 1 brojku',
    submit: 'Nastavak',
    otpInstruction:
      'Unesite jednokratnu šifru koju smo poslali na vašu registriranu adresu e-pošte',
    confirmOtp: 'Potvrdite jednokratnu šifru',
    validation: {
      emailRequired: 'Unesite svoju adresu e-pošte',
      emailInvalid: 'Unesite valjanu adresu e-pošte',
      passwordRequired: 'Potrebna je lozinka',
      passwordMinLength: 'Lozinka mora imati najmanje 8 znakova',
      passwordNeedsUpper: 'Potrebno je veliko slovo',
      passwordNeedsLower: 'Potrebno je malo slovo',
      passwordNeedsNumber: 'Potrebna je brojka',
      passwordNoSpace: 'Razmak nije dopušten',
      passwordsMustMatch: 'Lozinke moraju biti identične',
    },
    toasts: {
      alreadyRegistered: 'Ova adresa e-pošte je već registrirana',
      samePassword: 'Vaša nova lozinka jednaka je trenutnoj',
    },
  },

  passwordUpdate: {
    successText: 'Vaša je lozinka ažurirana. Molimo prijavite se koristeći svoju novu lozinku',
    signInCta: 'Prijava',
  },

  errorPage: {
    pswdInvalid:
      'Oh! Nešto se ne poklapa. Provjerite korisničko ime i lozinku i pokušajte ponovno.',
    registerInvalid:
      'Oh, čini se da je došlo do pogreške: ova adresa e-pošte nije registrirana',
    emailMismatch: 'Oh, čini se da je došlo do pogreške: unesite valjanu adresu e-pošte',
    deletePending:
      'Oh, čini se da je došlo do pogreške: brisanje računa u postupku je i završit će se u roku od 24 sata.',
    tryAgain: 'Pokušajte ponovno',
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
    membersGetMore: 'Članovi dobivaju više!',
    intro1:
      'Bodove skupljate svakom kupovinom. Ako kupujete u C&A online shopu, obavezno koristite istu adresu e-pošte koju koristite za program C&A {forYou}.',
    intro2: 'Kada skupite 150 bodova, otključat ćete članstvo Plus i dobivati još i više.',
    intro3: 'S vremena na vrijeme iznenadit ćemo Vas nagradnim kuponom.',
    intro4: 'Bodovi se dodaju vašem zbroju 30 dana nakon kupovine.',
    youHavePoints: 'Imate {points} bodova',
    membershipStarted: 'Početni datum vašeg članstva: {date}',
    pointsValidity: 'Bodovi vrijede 12 mjeseci od početka Vaše godine članstva.',
    historyHeading: 'Povijest bodova',
    historyEmpty: 'Nije dostupna povijest vaših bodova',
    pointsUnit: 'bodova',
    pending: '(u obradi)',
    purchase: 'Kupovina',
    return: 'Povrat',
    plusUpgrade: 'Napredak u Plus',
    pointsExpired: 'Datum isteka bodova',
    plusRenewal: 'Plus obnovljen',
    on: 'dana',
    showHistory: 'Povijest bodova',
    goToVouchers: 'Idi na Moji kuponi',
    moreInfo: 'Više informacija',
    plusBenefitsHeading: 'Pogodnosti članstva Plus',
    plusBenefitSale: 'Veći popusti tijekom RASPRODAJE',
    plusBenefitBirthday: 'Više za Vaš rođendan',
    plusBenefitOffers: 'Više posebnih ponuda za članove Plus',
    startShopping: 'Počni kupovati kod C&A',
    backToPoints: 'Natrag na Moji bodovi',
  },

  vouchers: {
    greeting: 'Pozdrav {name}!',
    intro:
      'Ovdje uvijek možete pronaći svoj članski broj i dostupne nagradne kupone. Uživajte u posebnim članskim pogodnostima i ponudama.',
    membershipIdHeading: 'Moja kartica vjernosti',
    membershipIdHelp:
      'Uvijek skenirajte svoju karticu vjernosti u trgovini prilikom plaćanja kako biste iskoristili sve pogodnosti i ponude za članove.',
    noCoupons: 'Nema dostupnih kupona',
    myPointsHeading: 'Moji bodovi',
    myPointsBlurb:
      'Želite li znati koliko ste bodova već skupili? Samo kliknite na gumb u nastavku i vidjet ćete stanje bodova.',
    goToPoints: 'Idi na Moje bodove',
    goToShop: 'Idi u C&A online shop',
    backToVouchers: 'Natrag na Moje bonove',
    coupon: {
      offlineInstruction:
        'Skenirajte ovaj bar kod i svoju karticu vjernosti prilikom plaćanja u trgovini.',
      onlineInstruction: 'Upotrijebite ovaj kod kupona tijekom plaćanja u C&A online shopu',
      copyCode: 'Kopiraj ovaj kod',
      copiedToast: 'Kod kupona je kopiran',
      onlineCta: 'Kliknite ovdje i pronađite svoj kod kupona za online kupovinu',
      validUntil: 'Vrijedi do: {date}',
      tnc: 'Kliknite ovdje da biste vidjeli uvjete i odredbe ponude',
      switchToOffline: 'Kliknite ovdje da biste vidjeli bar kod za popust u trgovini',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Moji podaci',
      dob: 'Datum rođenja',
      emailPrefs: 'Preference za e-poštu',
      password: 'Moja lozinka',
      account: 'Moj račun',
      membershipId: 'Moja kartica vjernosti',
    },
    edit: 'promijeni',
    deleteCta: 'Izbriši',
    subscribed:
      'Prijavljeni ste za primanje personaliziranih poruka u sklopu programa C&A {forYou} putem e-pošte.',
    unsubscribed:
      'Otkazali ste primanje personaliziranih poruka u sklopu programa C&A {forYou} putem e-pošte.',
    deletePending: 'Brisanje računa u postupku je i završit će se u roku od 24 sata.',
    deleteText: 'Izbriši moj račun. Ovu akciju nije moguće poništiti.',
    membershipIdHelp:
      'Uvijek skenirajte svoju karticu vjernosti u trgovini prilikom plaćanja kako biste iskoristili sve pogodnosti i ponude za članove.',
    membershipBadge: 'kartica vjernosti',
    signOut: 'Odjava',
    salutationLabels: {
      mrs: 'Gđa/gđica',
      mr: 'Gosp.',
      other: 'Drugo',
    },
    name: {
      title: 'Promijeni moje podatke',
      salutation: 'Oslovljavanje',
      firstname: 'Ime',
      surname: 'Prezime',
      save: 'Spremi',
      validation: {
        salutationRequired: 'Odaberite oslovljavanje',
        firstnameRequired: 'Unesite svoje ime',
        surnameRequired: 'Unesite svoje prezime',
      },
    },
    dob: {
      title: 'Datum rođenja',
      label: 'Datum rođenja',
      help:
        'Recite nam kad vam je rođendan – ako ste prijavljeni za primanje personaliziranih poruka, možete očekivati malo rođendansko iznenađenje.',
      save: 'Spremi',
    },
    email: {
      title: 'Promijeni moju adresu e-pošte',
      label: 'Unos nove adrese e-pošte',
      unsubscribePrompt: 'Ako više ne želite primati naše marketinške poruke, {action}.',
      unsubscribeCta: 'kliknite na otkazivanje',
      subscribePrompt: 'Ako želite primati naše personalizirane e-poruke, {action}.',
      subscribeCta: 'kliknite na prijavljivanje',
      changeCta: 'Promijeni moju adresu e-pošte',
      otpSubject: 'Jednokratna šifra za promjenu adrese e-pošte u sklopu program C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Vaša jednokratna šifra je: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Unesite svoju adresu e-pošte',
        emailInvalid: 'Unesite valjanu adresu e-pošte',
      },
    },
    password: {
      title: 'Promijeni lozinku',
      currentLabel: 'Unesite svoju trenutačnu lozinku',
      newLabel: 'Unesite novu lozinku',
      confirmLabel: 'Ponovite novu lozinku',
      hint: '8 znakova; 1 malo slovo, 1 veliko slovo, 1 brojku',
      changeCta: 'Promijeni lozinku',
      validation: {
        currentRequired: 'Potrebna je lozinka',
        minLength: 'Lozinka mora imati najmanje 8 znakova',
        sameAsCurrent: 'Ovu ste lozinku već koristili, kreirajte novu',
        passwordsMustMatch: 'Lozinke moraju biti identične',
      },
    },
    popup: {
      otpInstruction:
        'Unesite jednokratnu šifru koju smo poslali na vašu registriranu adresu e-pošte',
      confirmOtp: 'Potvrdite jednokratnu šifru',
      unsubscribe1Q1:
        'Jeste li sigurni da želite otkazati primanje e-poruka u sklopu programa C&A {forYou}?',
      unsubscribe1Q2:
        'Više nećete dobivati personalizirane poruke s posebnim ponudama i drugim pogodnostima za članove putem e-pošte.',
      unsubscribeYes: 'Da, otkaži',
      reallyQuestion: 'Jeste li sigurni?',
      unsubscribeCancel: 'Poništi',
      unsubscribeDone:
        'Žao nam je što odlazite!\n\nUspješno ste otkazali primanje personaliziranih e-poruka.',
      subscribeYes: 'Da, prijavi',
      subscribeDone: 'Drago nam je da ste se vratili!',
      delete1:
        'Jeste li sigurni? Ako izbrišete svoj korisnički račun C&A {forYou}, izgubit ćete posebne članske ponude i pogodnosti, bodove i svoje članstvo (Plus).',
      deleteYes: 'Da, izbriši moj račun',
      delete2:
        'Žao nam je što odlazite.\n\nVaš korisnički račun je izbrisan. Možete zatvoriti ovaj prikaz.',
      signoutClose: 'Možete zatvoriti ovaj prikaz.',
    },
    toasts: {
      updateFailed: 'Ažuriranje nije uspjelo',
      sendFailed: 'Slanje nije uspjelo',
      passwordChangeFailed: 'Promjena lozinke nije uspjela',
      passwordSame: 'Vaša nova lozinka jednaka je trenutnoj',
      passwordUpdated: 'Vaša je lozinka uspješno resetirana',
      somethingWrong: 'Nešto je pošlo po zlu',
      emailUpdated:
        'Vaša je adresa e-pošte ažurirana i vaša je sesija prijave istekla. Molimo vas da se ponovno prijavite koristeći svoju novu adresu e-pošte.',
      emailUpdateFailed: 'Ažuriranje adrese e-pošte nije uspjelo',
      otpFailed: 'Provjera nije uspjela',
    },
  },

  facebookButton: {
    defaultLabel: 'Nastavi putem Facebooka',
    notConfigured: 'Prijava putem Facebooka još nije postavljena',
    loading: 'Učitavanje…',
  },

  facebookAuth: {
    permissionDenied: 'Aplikacija nema dopuštenje s vašeg Facebook računa.',
    cancelled: 'Prijava putem Facebooka je poništena.',
  },

  validators: {
    passwordNeedsUpper: 'Potrebno je veliko slovo',
    passwordNeedsLower: 'Potrebno je malo slovo',
    passwordNeedsNumber: 'Potrebna je brojka',
    passwordNoSpace: 'Razmak nije dopušten',
    nameInvalid: 'Unesite valjano ime',
    nameNoSpecialChars: 'Posebni znakovi nisu dopušteni',
    passwordsMustMatch: 'Lozinke se ne podudaraju.',
  },

  cmsKeys: {
    couponHowTo: 'Kako se koriste nagradni kuponi',
    pointsHowItWorks: 'Evo kako to funkcionira',
    pointsDeal: 'Evo kako to izgleda',
  },
};
