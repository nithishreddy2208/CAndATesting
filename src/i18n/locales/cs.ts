import type { Translation } from './sk';

/**
 * Czech (CZ) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings come from the
 * legacy `react-app-CZ` Czech app where available; the rest are direct Czech
 * renderings of the Slovak source.
 */
export const cs: Translation = {
  meta: {
    documentTitleHome: 'C&A | Domů',
    documentTitleLogin: 'C&A | Přihlásit',
    documentTitleRegister: 'C&A | Registrace',
    documentTitlePasswordUpdate: 'C&A | Heslo aktualizováno',
    documentTitleResetPassword: 'C&A | Změnit heslo',
    documentTitleUnsubscribe: 'C&A | Odhlášení',
    documentTitleErrorPage: 'C&A | Chyba',
    documentTitleDashboard: 'C&A | Můj účet',
    documentTitlePoints: 'C&A | Moje body',
    documentTitleVouchers: 'C&A | Moje kupóny',
  },

  common: {
    continue: 'Pokračovat',
    cancel: 'Zrušit',
    cancelAlt: 'Zrušit',
    back: 'Zpět',
    submit: 'Odeslat',
    save: 'Uložit',
    or: 'nebo',
    yes: 'Ano',
    notNow: 'Nyní ne',
    close: 'Zavřít',
    change: 'změnit',
    delete: 'smazat',
    confirmOtp: 'Potvrďte jednorázový kód',
    signIn: 'Přihlásit',
    signOut: 'Odhlásit se',
    loading: 'Načítání…',
    genericError: 'Chyba',
    updateFailed: 'Aktualizace se nezdařila',
    sendFailed: 'Odeslání se nezdařilo',
    somethingWrong: 'Něco se pokazilo',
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
    myAccount: 'Můj účet',
    shopOnline: 'Nakupujte online',
    moreInfo: 'Další informace',
  },

  footer: {
    faq: 'Časté dotazy',
    terms: 'Smluvní podmínky',
    privacy: 'Zásady ochrany osobních údajů',
  },

  home: {
    welcome: 'Vítejte v C&A',
    subtitle: 'Od vašeho členství vás dělí jen dva kroky.',
    benefitsHeading: 'Připojte se nyní a získáte:',
    joinNow: 'Připojit nyní',
    signIn: 'Přihlásit',
    benefits: {
      welcomeDiscount: '10% uvítací slevu',
      memberOffers: 'Speciální členské nabídky a výhody za nasbírané body',
      saleDiscount: 'Extra slevu pro členy během VÝPRODEJE',
      birthdayGift: 'Speciální dárek k narozeninám',
      personalEmails: 'Personalizované e-maily a komunikaci s nabídkami a výhodami speciálně pro vás',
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
    title: 'Přihlásit',
    emailLabel: 'E-mailová adresa',
    passwordLabel: 'Heslo',
    forgotPassword: 'Zapomněl/a jsem heslo',
    notMember: 'Ještě nejsem členem',
    submit: 'Pokračovat',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Zadejte svou e-mailovou adresu',
      emailInvalid: 'Zadejte platnou e-mailovou adresu',
      passwordRequired: 'Je vyžadováno heslo',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'E-mailovou adresu z Facebooku se nepodařilo získat. Zkuste to prosím znovu.',
      facebookSessionInvalid: 'Server nedokázal ověřit Facebook relaci.',
      facebookSignInFailed: 'Přihlášení přes Facebook se nezdařilo.',
      facebookAccountMissing:
        'Účet s touto e-mailovou adresou neexistuje. Pokračujte registrací.',
    },
    benefits: {
      welcomeDiscount: 'uvítací bonus',
      collectPoints: 'sbírejte body',
      specialOffers: 'speciální nabídky',
      birthdayGift: 'dárek k narozeninám',
    },
  },

  register: {
    title: 'Vítejte v C&A',
    description:
      'Níže zadejte své osobní údaje a vytvořte si svůj účet C&A {forYou}.',
    salutation: 'Oslovení',
    salutationOptions: {
      mrs: 'Paní',
      mr: 'Pan',
      other: 'Jiné',
    },
    emailLabel: 'E-mailová adresa',
    firstnameLabel: 'Jméno',
    surnameLabel: 'Příjmení',
    dobLabel: 'Datum narození',
    passwordLabel: 'Heslo',
    passwordHint: '8 znaků; 1 malé písmeno, 1 velké písmeno, 1 číslici',
    submit: 'Pokračovat',
    signInInstead: 'Přihlásit',
    validation: {
      emailRequired: 'Zadejte svou e-mailovou adresu',
      emailInvalid: 'Zadejte platnou e-mailovou adresu',
      firstnameRequired: 'Zadejte své jméno',
      surnameRequired: 'Zadejte své příjmení',
      dobRequired: 'Prosím vyberte své datum narození',
      passwordRequired: 'Je vyžadováno heslo',
      passwordMinLength: 'Heslo musí obsahovat minimálně 8 znaků',
      passwordNeedsUpper: 'Je vyžadováno velké písmeno',
      passwordNeedsLower: 'Je vyžadováno malé písmeno',
      passwordNeedsNumber: 'Je vyžadována číslice',
      passwordNoSpace: 'Mezera není povolena',
    },
    consent: {
      almostDoneTitle: 'Skoro hotovo!',
      almostDoneText:
        'Dejte nám svolení, abychom vás kontaktovali s personalizovanými nabídkami a zprávami, a my vám poskytneme 10% uvítací slevu na váš příští nákup.',
      pleaseAcceptTitle: 'Přihlaste se k odběru našich e-mailových zpráv',
      pleaseAcceptText:
        'Abyste získali 10% uvítací slevu a speciální členské výhody a nabídky, musíte souhlasit s odběrem personalizovaných nabídek a zpráv prostřednictvím e-mailu.',
      termsLine: 'Svou registrací souhlasíte s našimi {terms} a {privacy}',
      termsLink: 'Smluvními podmínkami',
      privacyLink: 'Zásadami ochrany osobních údajů',
      checkboxText:
        'Svým potvrzením souhlasíte se zasíláním personalizovaných e-mailů. Obsahují doporučení produktů a připomínky, které jsou přizpůsobeny vašim preferencím, promoakce a průzkumy, které nám pomáhají dále se zlepšovat. Kliknutím na odkaz pro odhlášení v e-mailech můžete svůj souhlas kdykoli odvolat. Další informace o používání osobních údajů, odhlášení z odběru a vašich právech naleznete v Zásadách ochrany osobních údajů ve zpravodaji C&A. Za souhlas získáte kupón na 10% slevu!',
      acceptCta: 'Pokračovat',
    },
    toasts: {
      facebookEmailMissing:
        'E-mailovou adresu z Facebooku se nepodařilo získat. Zkuste to prosím znovu.',
      facebookSessionInvalid: 'Server nedokázal ověřit Facebook relaci.',
      facebookFilled: 'Údaje z Facebooku byly vyplněny. Doplňte heslo a pokračujte.',
      facebookSignInFailed: 'Přihlášení přes Facebook se nezdařilo.',
      alreadyRegistered: 'Email ID je již zaregistrován',
    },
  },

  resetPassword: {
    title: 'Obnovit moje heslo',
    emailLabel: 'E-mailová adresa',
    newPasswordLabel: 'Zadej prosím své nové heslo',
    confirmPasswordLabel: 'Zadej prosím své nové heslo znovu',
    passwordHint: '8 znaků; 1 malé písmeno, 1 velké písmeno, 1 číslici',
    submit: 'Pokračovat',
    otpInstruction:
      'Prosím, zadejte jednorázový kód, který jsme poslali na vaši registrovanou e-mailovou adresu.',
    confirmOtp: 'Potvrďte jednorázový kód',
    validation: {
      emailRequired: 'Zadejte svou e-mailovou adresu',
      emailInvalid: 'Zadejte platnou e-mailovou adresu',
      passwordRequired: 'Je vyžadováno heslo',
      passwordMinLength: 'Heslo musí obsahovat minimálně 8 znaků',
      passwordNeedsUpper: 'Je vyžadováno velké písmeno',
      passwordNeedsLower: 'Je vyžadováno malé písmeno',
      passwordNeedsNumber: 'Je vyžadována číslice',
      passwordNoSpace: 'Mezera není povolena',
      passwordsMustMatch: 'Obě hesla se musí shodovat',
    },
    toasts: {
      alreadyRegistered: 'Email ID je již zaregistrován',
      samePassword: 'Vaše nové heslo je stejné jako aktuální',
    },
  },

  passwordUpdate: {
    successText: 'Vaše heslo bylo aktualizováno. Přihlaste se pomocí svého nového hesla.',
    signInCta: 'Přihlásit',
  },

  errorPage: {
    pswdInvalid:
      'Ups! Něco nám tady nesedí. Zkontrolujte své uživatelské jméno a heslo a zkuste to znovu.',
    registerInvalid:
      'Ups, zdá se, že se něco nepovedlo: tato e-mailová adresa není zaregistrována.',
    emailMismatch:
      'Ups, zdá se, že se něco nepovedlo: zadejte platnou e-mailovou adresu',
    deletePending:
      'Ups, zdá se, že se něco nepovedlo: smazání účtu se zpracovává a bude dokončeno do 24 hodin.',
    tryAgain: 'Zkuste to prosím znovu',
    register: 'Prosím zaregistrujte se',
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
    membersGetMore: 'Členové C&A {forYou} získají víc!',
    intro1:
      'Body sbíráte za každý nákup. Pokud nakupujete v online obchodě C&A, ujistěte se, že používáte stejnou e-mailovou adresu, kterou používáte v programu C&A {forYou}.',
    intro2:
      'Jakmile dosáhnete 4000 bodů, stanete se členem programu Plus a získáte ještě víc.',
    intro3: 'Čas od času vás překvapíme kupónem s odměnou.',
    intro4: 'Body budou k vašemu zůstatku připsány 30 dní po nákupu.',
    youHavePoints: 'Máte {points} bodů',
    membershipStarted: 'Datum zahájení vašeho členství: {date}',
    pointsValidity: 'Vaše body jsou platné 12 měsíců od začátku roku vašeho členství.',
    historyHeading: 'Historie bodů',
    historyEmpty: 'Vaše historie bodů není k dispozici',
    pointsUnit: 'body',
    pending: '(nevyřízené)',
    purchase: 'Nákup',
    return: 'Vrácení',
    plusUpgrade: 'Aktualizace na program Plus dne',
    pointsExpired: 'Body vypršely dne',
    plusRenewal: 'Obnovení programu Plus dne',
    on: 'dne',
    showHistory: 'Historie bodů',
    goToVouchers: 'Moje kupóny',
    moreInfo: 'Další informace',
    plusBenefitsHeading: 'Výhody Plus členství',
    plusBenefitSale: 'Další sleva během VÝPRODEJE',
    plusBenefitBirthday: 'Více radosti k vašim narozeninám',
    plusBenefitOffers: 'Speciální členské nabídky',
    startShopping: 'Přejít do online obchodu C&A',
    backToPoints: 'Zpět k nabídce Moje body',
  },

  vouchers: {
    greeting: 'Dobrý den, {name}!',
    intro:
      'Níže najdete své členské ID a poukazy na slevy. Užijte si speciální členské nabídky a výhody!',
    membershipIdHeading: 'Moje členské ID',
    membershipIdHelp:
      'Abyste mohli využívat všechny členské výhody a nabídky, při placení u pokladny vždy načtěte své členské ID.',
    noCoupons: 'Kupon není k dispozici',
    myPointsHeading: 'Moje body',
    myPointsBlurb:
      'Chcete zjistit, kolik bodů jste získali? Stačí kliknout na tlačítko níže a zjistíte svůj aktuální zůstatek.',
    goToPoints: 'Zobrazit všechny moje body',
    goToShop: 'Přejít do online obchodu C&A',
    backToVouchers: 'Zpět na Moje kupóny',
    coupon: {
      offlineInstruction:
        'Při placení u pokladny načtěte tento čárový kód a vaše členské ID.',
      onlineInstruction:
        'Použijte tento kód poukazu při placení v online obchodě C&A.',
      copyCode: 'Zkopírujte tento kód',
      copiedToast: 'Kód kupónu je zkopírován',
      onlineCta: 'Kliknutím sem zobrazíte kód online poukazu',
      validUntil: 'Uplatněte do {date}',
      tnc: 'Kliknutím sem zobrazíte smluvní podmínky nabídky',
      switchToOffline: 'Kliknutím sem zobrazíte čárový kód slevy v obchodě',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Vaše údaje',
      dob: 'Datum narození',
      emailPrefs: 'E-mailové preference',
      password: 'Vaše heslo',
      account: 'Váš účet',
      membershipId: 'Moje členské ID',
    },
    edit: 'změnit',
    deleteCta: 'smazat',
    subscribed:
      'Přihlásili jste se k odběru personalizovaných zpráv C&A {forYou} prostřednictvím e-mailu.',
    unsubscribed:
      'Odhlásili jste odběr personalizovaných zpráv C&A {forYou} prostřednictvím e-mailu.',
    deletePending: 'Smazání účtu se zpracovává a bude dokončeno do 24 hodin.',
    deleteText: 'Smažte můj účet. Tuto akci nelze vrátit zpět.',
    membershipIdHelp:
      'Abyste mohli využívat všechny členské výhody a nabídky, při placení u pokladny vždy načtěte své členské ID.',
    membershipBadge: 'členské ID',
    signOut: 'Odhlásit se',
    salutationLabels: {
      mrs: 'Paní',
      mr: 'Pan',
      other: 'Jiné',
    },
    name: {
      title: 'Změnit moje údaje',
      salutation: 'Oslovení',
      firstname: 'Jméno',
      surname: 'Příjmení',
      save: 'Uložit',
      validation: {
        salutationRequired: 'Prosím vyberte své Oslovení',
        firstnameRequired: 'Zadejte své jméno',
        surnameRequired: 'Zadejte své příjmení',
      },
    },
    dob: {
      title: 'Datum narození',
      label: 'Datum narození',
      help:
        'Řekni nám svoje datum narození, a pokud jsi přihlášen k přijímání osobních zpráv od nás, můžeš se těšit na malé narozeninové překvapení od nás.',
      save: 'Uložit',
    },
    email: {
      title: 'Změnit e-mailovou adresu',
      label: 'Zadejte novou e-mailovou adresu',
      unsubscribePrompt:
        'Pokud již nechcete dostávat naše marketingové e-mailové zprávy, {action}.',
      unsubscribeCta: 'klikněte na odhlášení odběru',
      subscribePrompt:
        'Pokud chcete dostávat naše personalizované e-mailové zprávy, {action}.',
      subscribeCta: 'klikněte na „Přihlásit se k odběru"',
      changeCta: 'Změnit e-mailovou adresu',
      otpSubject: 'Jednorázový kód pro změnu e-mailové adresy C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Váš jednorázový kód je: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Zadejte svou e-mailovou adresu',
        emailInvalid: 'Zadejte platnou e-mailovou adresu',
      },
    },
    password: {
      title: 'Změnit Vaše heslo',
      currentLabel: 'Zadej prosím své aktuální heslo',
      newLabel: 'Zadej prosím své nové heslo',
      confirmLabel: 'Zadej prosím své nové heslo znovu',
      hint: '8 znaků; 1 malé písmeno, 1 velké písmeno, 1 číslici',
      changeCta: 'Změnit heslo',
      validation: {
        currentRequired: 'Je vyžadováno heslo',
        minLength: 'Heslo musí obsahovat minimálně 8 znaků',
        sameAsCurrent: 'Toto heslo jste již použili, vytvořte prosím nové.',
        passwordsMustMatch: 'Obě hesla se musí shodovat',
      },
    },
    popup: {
      otpInstruction:
        'Prosím, zadejte jednorázový kód, který jsme poslali na vaši registrovanou e-mailovou adresu.',
      confirmOtp: 'Potvrďte jednorázový kód',
      unsubscribe1Q1:
        'Opravdu chcete odhlásit odběr našich C&A {forYou} e-mailů?',
      unsubscribe1Q2:
        'Do své e-mailové schránky již nebudete dostávat personalizované zprávy se speciálními členskými nabídkami a dalšími výhodami.',
      unsubscribeYes: 'Ano, odhlásit odběr',
      reallyQuestion: 'Opravdu si to přejete?',
      unsubscribeCancel: 'Zrušit',
      unsubscribeDone:
        'Je nám líto, že odcházíte!\n\nÚspěšně jste odhlásili odběr personalizovaných e-mailů a komunikace.',
      subscribeYes: 'Ano, odběr',
      subscribeDone: 'Rádi Vás zase vidíme!',
      delete1:
        'Jste si jistý/á? Smazání vašeho účtu C&A {forYou} bude mít za následek ztrátu přístupu ke speciálním členským nabídkám a výhodám, bodům a vašemu členství v programu Plus.',
      deleteYes: 'Ano, smažte můj účet',
      delete2:
        'Je nám líto, že odcházíte.\n\nVáš účet C&A {forYou} byl smazán a v důsledku toho již nebudete mít přístup ke speciálním členským nabídkám a výhodám, bodům a vašemu členství v programu Plus.\n\nTuto obrazovku můžete zavřít.',
      signoutClose: 'Tuto obrazovku můžete zavřít.',
    },
    toasts: {
      updateFailed: 'Aktualizace se nezdařila',
      sendFailed: 'Odeslání se nezdařilo',
      passwordChangeFailed: 'Změna hesla se nezdařila',
      passwordSame: 'Vaše nové heslo je stejné jako aktuální',
      passwordUpdated: 'Vaše heslo bylo úspěšně resetováno',
      somethingWrong: 'Něco se pokazilo',
      emailUpdated:
        'Vaše e-mailová adresa byla aktualizována a platnost vaší přihlašovací relace vypršela. Přihlaste se prosím znovu s použitím nové e-mailové adresy.',
      emailUpdateFailed: 'Email update failed',
      otpFailed: 'Ověření se nezdařilo',
    },
  },

  facebookButton: {
    defaultLabel: 'Pokračovat přes Facebook',
    notConfigured: 'Přihlášení přes Facebook zatím není nakonfigurováno',
    loading: 'Načítání…',
  },

  facebookAuth: {
    permissionDenied: 'Aplikace nemá oprávnění z vašeho Facebook účtu.',
    cancelled: 'Přihlášení přes Facebook bylo zrušeno.',
  },

  validators: {
    passwordNeedsUpper: 'Je vyžadováno velké písmeno',
    passwordNeedsLower: 'Je vyžadováno malé písmeno',
    passwordNeedsNumber: 'Je vyžadována číslice',
    passwordNoSpace: 'Mezera není povolena',
    nameInvalid: 'Zadejte platné jméno',
    nameNoSpecialChars: 'Speciální znaky nejsou povoleny',
    passwordsMustMatch: 'Hesla se neshodují.',
  },

  cmsKeys: {
    couponHowTo: 'Jak uplatnit poukaz',
    pointsHowItWorks: 'Jak to funguje',
    pointsDeal: 'Zde je nabídka',
  },
};
