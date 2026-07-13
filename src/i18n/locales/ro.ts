import type { Translation } from './sk';

/**
 * Romanian (RO) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings come from the
 * legacy `angular-app-RO` Romanian application's templates where available;
 * the rest are direct Romanian renderings of the Slovak/English source.
 */
export const ro: Translation = {
  meta: {
    documentTitleHome: 'C&A | Pagina principală',
    documentTitleLogin: 'C&A | Conectare',
    documentTitleRegister: 'C&A | Înregistrare',
    documentTitlePasswordUpdate: 'C&A | Parolă actualizată',
    documentTitleResetPassword: 'C&A | Resetează parola',
    documentTitleUnsubscribe: 'C&A | Dezabonare',
    documentTitleErrorPage: 'C&A | Eroare',
    documentTitleDashboard: 'C&A | Contul meu',
    documentTitlePoints: 'C&A | Punctele mele',
    documentTitleVouchers: 'C&A | Voucherele mele',
  },

  common: {
    continue: 'Continuare',
    cancel: 'Anulare',
    cancelAlt: 'Anulare',
    back: 'Înapoi',
    submit: 'Trimitere',
    save: 'Salvare',
    or: 'sau',
    yes: 'Da',
    notNow: 'Nu acum',
    close: 'Închidere',
    change: 'modifică',
    delete: 'ștergere',
    confirmOtp: 'Confirmați codul unic',
    signIn: 'Conectare',
    signOut: 'Delogare',
    loading: 'Se încarcă…',
    genericError: 'A apărut o eroare',
    updateFailed: 'Actualizarea a eșuat',
    sendFailed: 'Trimiterea a eșuat',
    somethingWrong: 'Ceva nu a mers bine',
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
    myVouchers: 'Voucherele mele',
    myPoints: 'Punctele mele',
    myAccount: 'Contul meu',
    shopOnline: 'Cumpără online',
    moreInfo: 'Informații suplimentare',
  },

  footer: {
    faq: 'Întrebări frecvente',
    terms: 'Termeni și condiții',
    privacy: 'Politică de confidențialitate',
  },

  home: {
    welcome: 'Bun venit la C&A',
    subtitle: 'Încă doi pași și ai devenit membru.',
    benefitsHeading: 'Înscrie-te acum și vei primi:',
    joinNow: 'Înscrie-te acum',
    signIn: 'Conectare',
    benefits: {
      welcomeDiscount: '10% bonus de bun venit',
      memberOffers:
        'Oferte speciale pentru membri și beneficii prin acumularea de puncte',
      saleDiscount: 'Reduceri suplimentare rezervate membrilor în perioadele de SALE',
      birthdayGift: 'Un cadou special de ziua ta',
      personalEmails:
        'E-mailuri și comunicate personalizate cu oferte și beneficii speciale',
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
    title: 'Conectare',
    emailLabel: 'Adresă de e-mail',
    passwordLabel: 'Parolă',
    forgotPassword: 'Am uitat parola',
    notMember: 'Încă nu sunt membru',
    submit: 'Continuare',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Te rugăm să introduci adresa ta de e-mail',
      emailInvalid: 'Te rugăm să introduci o adresă de e-mail corectă',
      passwordRequired: 'Parola este obligatorie',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'Nu am putut obține adresa de e-mail de la Facebook. Te rugăm să încerci din nou.',
      facebookSessionInvalid:
        'Serverul nu a putut verifica sesiunea Facebook.',
      facebookSignInFailed: 'Conectarea prin Facebook a eșuat.',
      facebookAccountMissing:
        'Nu există un cont cu această adresă de e-mail. Te rugăm să continui cu înregistrarea.',
    },
    benefits: {
      welcomeDiscount: 'Bonus de bun venit',
      collectPoints: 'Colectează puncte',
      specialOffers: 'Oferte speciale',
      birthdayGift: 'Cadou de ziua ta',
    },
  },

  register: {
    title: 'Bun venit la C&A',
    description:
      'Te rugăm să completezi informațiile personale de mai jos ca să-ți creezi un cont C&A {forYou}.',
    salutation: 'Formulă de adresare',
    salutationOptions: {
      mrs: 'D-ra/D-na',
      mr: 'Dl',
      other: 'Alta',
    },
    emailLabel: 'Adresă de e-mail',
    firstnameLabel: 'Prenume',
    surnameLabel: 'Nume',
    dobLabel: 'Data nașterii',
    passwordLabel: 'Parolă',
    passwordHint: '8 caractere; 1 literă mică, 1 literă mare, 1 cifră',
    submit: 'Continuare',
    signInInstead: 'Conectare',
    validation: {
      emailRequired: 'Te rugăm să introduci adresa ta de e-mail',
      emailInvalid: 'Te rugăm să introduci o adresă de e-mail corectă',
      firstnameRequired: 'Te rugăm să introduci prenumele',
      surnameRequired: 'Te rugăm să introduci numele',
      dobRequired: 'Te rog selectează data ta de naștere',
      passwordRequired: 'Parola este obligatorie',
      passwordMinLength: 'Parola trebuie să aibă cel puțin 8 caractere',
      passwordNeedsUpper: 'Este necesară o literă mare',
      passwordNeedsLower: 'Este necesară o literă mică',
      passwordNeedsNumber: 'Este necesară o cifră',
      passwordNoSpace: 'Spațiile nu sunt permise',
    },
    consent: {
      almostDoneTitle: 'Încă puțin!',
      almostDoneText:
        'Te rugăm să ne permiți să te contactăm pentru a-ți transmite oferte și mesaje personalizate, iar noi îți vom acorda un bonus de bun venit de 10% la următoarea achiziție.',
      pleaseAcceptTitle: 'Te rugăm să accepți mesajul nostru trimis pe e-mail',
      pleaseAcceptText:
        'Pentru a beneficia de bonusul de bun venit de 10%, precum și de ofertele și beneficiile rezervate membrilor, trebuie să fii de acord să primești e-mailuri cu oferte și mesaje personalizate.',
      termsLine:
        'Prin înscriere declari că ești de acord cu {terms} noastre și cu {privacy}',
      termsLink: 'Termenii și condițiile',
      privacyLink: 'Politica noastră de confidențialitate',
      checkboxText:
        'Prin acceptarea condițiilor, declari că ești de acord să primești e-mailuri personalizate. Acestea conțin recomandări de produse și mementouri create special pentru tine, promoții și sondaje care ne ajută să ne îmbunătățim activitatea. Îți poți revoca oricând consimțământul: doar faci clic pe linkul de dezabonare din e-mail. Pentru informații suplimentare despre utilizarea datelor, dezabonare și drepturile tale, consultă Politica de confidențialitate din buletinul de informații C&A. Consimțământul îți asigură voucherul de 10%!',
      acceptCta: 'Continuare',
    },
    toasts: {
      facebookEmailMissing:
        'Nu am putut obține adresa de e-mail de la Facebook. Te rugăm să încerci din nou.',
      facebookSessionInvalid:
        'Serverul nu a putut verifica sesiunea Facebook.',
      facebookFilled:
        'Datele de la Facebook au fost completate. Te rugăm să adaugi parola și să continui.',
      facebookSignInFailed: 'Conectarea prin Facebook a eșuat.',
      alreadyRegistered: 'Această adresă de e-mail este deja înregistrată',
    },
  },

  resetPassword: {
    title: 'Resetează-mi parola',
    emailLabel: 'Adresă de e-mail',
    newPasswordLabel: 'Te rog introdu parola ta nouă',
    confirmPasswordLabel: 'Te rog repetă parola ta nouă',
    passwordHint: '8 caractere; 1 literă mică, 1 literă mare, 1 cifră',
    submit: 'Continuare',
    otpInstruction:
      'Te rog, introdu codul unic pe care l-am trimis la adresa ta de email înregistrată.',
    confirmOtp: 'Confirmați codul unic',
    validation: {
      emailRequired: 'Te rugăm să introduci adresa ta de e-mail',
      emailInvalid: 'Te rugăm să introduci o adresă de e-mail corectă',
      passwordRequired: 'Parola este obligatorie',
      passwordMinLength: 'Parola trebuie să aibă cel puțin 8 caractere',
      passwordNeedsUpper: 'Este necesară o literă mare',
      passwordNeedsLower: 'Este necesară o literă mică',
      passwordNeedsNumber: 'Este necesară o cifră',
      passwordNoSpace: 'Spațiile nu sunt permise',
      passwordsMustMatch: 'Cele două parole trebuie să fie identice',
    },
    toasts: {
      alreadyRegistered: 'Această adresă de e-mail este deja înregistrată',
      samePassword: 'Noua ta parolă este identică cu cea actuală',
    },
  },

  passwordUpdate: {
    successText:
      'Parola a fost actualizată. Conectează-te cu noua parolă.',
    signInCta: 'Conectare',
  },

  errorPage: {
    pswdInvalid:
      'Ups! Ceva nu se potrivește. Te rugăm să verifici numele de utilizator și parola, apoi încearcă din nou.',
    registerInvalid:
      'Se pare că ceva nu e în regulă: această adresă de email nu este înregistrată.',
    emailMismatch:
      'Se pare că ceva nu e în regulă: te rugăm să introduci o adresă de e-mail corectă',
    deletePending:
      'Se pare că ceva nu e în regulă: ștergerea contului este în curs de procesare și va fi finalizată în 24 de ore.',
    tryAgain: 'Te rugăm să încerci din nou',
    register: 'Te rugăm să te înregistrezi',
  },

  unsubscribe: {
    leftTitle: 'Ne pare rău că ne părăsești!',
    leftText1:
      'Te-ai dezabonat cu succes de la e-mailurile personalizate C&A for you.',
    leftText2:
      'Nu te îngrijora, poți accesa în continuare ofertele speciale și beneficiile rezervate membrilor, conectându-te la contul tău C&A for you.',
    leftText3:
      'Este posibil să primești în continuare alte e-mailuri de la C&A, dar poți renunța la acestea făcând clic pe linkul de dezabonare inclus în mesajele respective.',
    leftText4:
      'Aceste modificări intră în vigoare în cel mult 24 de ore.',
    backTitle: 'Ne bucurăm să te vedem din nou!',
    backText1:
      'Te-ai abonat cu succes la mesajele de e-mail personalizate de la C&A for you.',
    backText2:
      'Aceste modificări intră în vigoare în cel mult 24 de ore.',
    back: 'Înapoi',
  },

  points: {
    membersGetMore: 'Membrii C&A {forYou} au mai multe avantaje!',
    intro1:
      'Acumulezi puncte la fiecare achiziție. Dacă faci cumpărături în magazinul online C&A, asigură-te că folosești aceeași adresă de e-mail pe care o folosești în programul C&A {forYou}.',
    intro2:
      'Când ai acumulat 150 de puncte, treci la nivelul Plus și primești și mai multe beneficii.',
    intro3:
      'Ocazional te vom surprinde cu un voucher de recompensare.',
    intro4:
      'Punctele se acordă la soldul contului la 30 de zile după achiziție.',
    youHavePoints: 'Ai acumulat {points} puncte',
    membershipStarted:
      'Data de început a participării la program: {date}',
    pointsValidity:
      'Punctele sunt valabile timp de 12 luni de la începutul anului de înscriere.',
    historyHeading: 'Istoricul de puncte',
    historyEmpty: 'Istoricul tău de puncte nu este disponibil',
    pointsUnit: 'puncte',
    pending: '(în așteptare)',
    purchase: 'Achiziție',
    return: 'Articol returnat',
    plusUpgrade: 'Upgrade la Plus',
    pointsExpired: 'Punctele au expirat',
    plusRenewal: 'Reînnoire Plus',
    on: 'în',
    showHistory: 'Istoricul de puncte',
    goToVouchers: 'Voucherele mele',
    moreInfo: 'Informații suplimentare',
    plusBenefitsHeading: 'Beneficiile aderării Plus',
    plusBenefitSale: 'Mai multe reduceri în perioadele de SALE',
    plusBenefitBirthday: 'Mai multe avantaje de ziua ta',
    plusBenefitOffers: 'Oferte speciale pentru membri',
    startShopping: 'Accesează magazinul online C&A',
    backToPoints: 'Revenire la Punctele mele',
  },

  vouchers: {
    greeting: 'Bună {name}!',
    intro:
      'Mai jos ai codul de membru și vouchere de reducere. Îți dorim să te bucuri de beneficiile și ofertele accesibile membrilor!',
    membershipIdHeading: 'Codul meu de membru',
    membershipIdHelp:
      'Ca să beneficiezi de avantajele și ofertele rezervate membrilor, scanează codul de membru în magazin atunci când plătești cumpărăturile.',
    noCoupons: 'Niciun voucher disponibil',
    myPointsHeading: 'Punctele mele',
    myPointsBlurb:
      'Vrei să afli câte puncte ai acumulat? Dă clic pe butonul de mai jos ca să vezi soldul tău de puncte.',
    goToPoints: 'Afișează punctele',
    goToShop: 'Accesează magazinul online C&A',
    backToVouchers: 'Înapoi la Voucherele mele',
    coupon: {
      offlineInstruction:
        'Scanează acest cod de bare și codul de membru atunci când finalizezi cumpărăturile în magazin.',
      onlineInstruction:
        'Folosește acest cod de voucher la finalizarea cumpărăturilor din magazinul online C&A.',
      copyCode: 'Copiază acest cod',
      copiedToast: 'Codul voucherului a fost copiat',
      onlineCta: 'Dă clic aici pentru codul de voucher online',
      validUntil: 'Valabil până la {date}',
      tnc: 'Dă clic aici pentru termenii și condițiile ofertei',
      switchToOffline:
        'Dă clic aici pentru codul de bare al reducerii aplicate în magazin',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Detaliile tale',
      dob: 'Data nașterii',
      emailPrefs: 'Preferințe de e-mail',
      password: 'Parola ta',
      account: 'Contul tău',
      membershipId: 'Codul meu de membru',
    },
    edit: 'modifică',
    deleteCta: 'ștergere',
    subscribed:
      'Te-ai abonat la mesaje de e-mail personalizate de la C&A {forYou}.',
    unsubscribed:
      'Te-ai dezabonat de la mesajele de e-mail personalizate de la C&A {forYou}.',
    deletePending:
      'Ștergerea contului este în curs de procesare și va fi finalizată în 24 de ore.',
    deleteText:
      'Ștergere cont. Această acțiune este ireversibilă.',
    membershipIdHelp:
      'Ca să beneficiezi de avantajele și ofertele rezervate membrilor, scanează codul de membru în magazin atunci când plătești cumpărăturile.',
    membershipBadge: 'cod de membru',
    signOut: 'Delogare',
    salutationLabels: {
      mrs: 'D-ra/D-na',
      mr: 'Dl',
      other: 'Alta',
    },
    name: {
      title: 'Modifică detaliile mele',
      salutation: 'Formulă de adresare',
      firstname: 'Prenume',
      surname: 'Nume',
      save: 'Salvare',
      validation: {
        salutationRequired: 'Te rog selectează Formulă de adresare',
        firstnameRequired: 'Te rugăm să introduci prenumele',
        surnameRequired: 'Te rugăm să introduci numele',
      },
    },
    dob: {
      title: 'Data nașterii',
      label: 'Data nașterii',
      help:
        'Spune-ne data ta de naștere, iar dacă ești abonat la primirea de mesaje personalizate de la noi, te poți aștepta la o mică surpriză de ziua ta de la noi.',
      save: 'Salvare',
    },
    email: {
      title: 'Modificarea adresei de e-mail',
      label: 'Introdu noua adresă de e-mail',
      unsubscribePrompt:
        'Dacă nu mai dorești să primești e-mailuri de marketing de la noi, te rugăm să dai {action}.',
      unsubscribeCta: 'clic pentru a te dezabona',
      subscribePrompt:
        'Dacă dorești să primești mesaje de e-mail personalizate, te rugăm {action}.',
      subscribeCta: 'să dai clic pentru a te abona',
      changeCta: 'Modificarea adresei de e-mail',
      otpSubject:
        'Cod unic pentru modificarea adresei de e-mail la C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Codul tău unic este: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Te rugăm să introduci adresa ta de e-mail',
        emailInvalid: 'Te rugăm să introduci o adresă de e-mail corectă',
      },
    },
    password: {
      title: 'Schimbă parola mea',
      currentLabel: 'Te rog introdu parola ta actuală',
      newLabel: 'Te rog introdu parola ta nouă',
      confirmLabel: 'Te rog repetă parola ta nouă',
      hint: '8 caractere; 1 literă mică, 1 literă mare, 1 cifră',
      changeCta: 'Schimbă parola',
      validation: {
        currentRequired: 'Parola este obligatorie',
        minLength: 'Parola trebuie să aibă cel puțin 8 caractere',
        sameAsCurrent:
          'Ai folosit deja această parolă, te rugăm să creezi una nouă.',
        passwordsMustMatch: 'Cele două parole trebuie să fie identice',
      },
    },
    popup: {
      otpInstruction:
        'Te rog, introdu codul unic pe care l-am trimis la adresa ta de email înregistrată.',
      confirmOtp: 'Confirmați codul unic',
      unsubscribe1Q1:
        'Sigur dorești să te dezabonezi de la e-mailurile C&A {forYou}?',
      unsubscribe1Q2:
        'Nu vei mai primi mesaje de e-mail personalizate cu oferte speciale și alte beneficii rezervate membrilor.',
      unsubscribeYes: 'Da, mă dezabonez',
      reallyQuestion: 'Ești sigur(ă)?',
      unsubscribeCancel: 'Anulare',
      unsubscribeDone:
        'Ne pare rău că ne părăsești!\n\nTe-ai dezabonat cu succes de la e-mailurile și comunicatele personalizate.',
      subscribeYes: 'Da, abonare',
      subscribeDone: 'Ne bucurăm să te vedem din nou!',
      delete1:
        'Sigur dorești acest lucru? Ștergerea contului C&A {forYou} duce la pierderea accesului la ofertele speciale și beneficiile rezervate membrilor, punctele acumulate și aderarea (Plus).',
      deleteYes: 'Da, doresc ștergerea contului',
      delete2:
        'Ne pare rău că ne părăsești!\n\nContul tău C&A {forYou} a fost șters. Drept urmare, nu mai ai acces la ofertele speciale și beneficiile rezervate membrilor, punctele acumulate sau aderarea (Plus).\n\nPoți să închizi acest ecran.',
      signoutClose: 'Poți să închizi acest ecran.',
    },
    toasts: {
      updateFailed: 'Actualizarea a eșuat',
      sendFailed: 'Trimiterea a eșuat',
      passwordChangeFailed: 'Schimbarea parolei a eșuat',
      passwordSame: 'Noua ta parolă este identică cu cea actuală',
      passwordUpdated: 'Parola ta a fost resetată cu succes',
      somethingWrong: 'Ceva nu a mers bine',
      emailUpdated:
        'Adresa ta de e-mail a fost actualizată. Te rugăm să te conectezi cu noua adresă de e-mail.',
      emailUpdateFailed: 'Actualizarea adresei de e-mail a eșuat',
      otpFailed: 'Verificarea a eșuat',
    },
  },

  facebookButton: {
    defaultLabel: 'Continuă cu Facebook',
    notConfigured: 'Conectarea cu Facebook nu este încă configurată',
    loading: 'Se încarcă…',
  },

  facebookAuth: {
    permissionDenied: 'Aplicația nu are permisiunea contului tău Facebook.',
    cancelled: 'Conectarea prin Facebook a fost anulată.',
  },

  validators: {
    passwordNeedsUpper: 'Este necesară o literă mare',
    passwordNeedsLower: 'Este necesară o literă mică',
    passwordNeedsNumber: 'Este necesară o cifră',
    passwordNoSpace: 'Spațiile nu sunt permise',
    nameInvalid: 'Te rugăm să introduci un nume valid',
    nameNoSpecialChars: 'Caracterele speciale nu sunt permise',
    passwordsMustMatch: 'Parolele nu se potrivesc.',
  },

  cmsKeys: {
    couponHowTo: 'Cum se folosește voucherul',
    pointsHowItWorks: 'Cum funcționează',
    pointsDeal: 'Uite care-i propunerea',
  },
};
