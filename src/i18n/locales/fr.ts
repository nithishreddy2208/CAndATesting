import type { Translation } from './sk';

/**
 * French (FR / LU) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings come from the
 * legacy `angular-app-LU` French (Luxembourg) application's templates where
 * available; the rest are direct French renderings of the Slovak/English
 * source.
 */
export const fr: Translation = {
  meta: {
    documentTitleHome: 'C&A | Accueil',
    documentTitleLogin: 'C&A | Connexion',
    documentTitleRegister: 'C&A | Inscription',
    documentTitlePasswordUpdate: 'C&A | Mot de passe mis à jour',
    documentTitleResetPassword: 'C&A | Modifier mon mot de passe',
    documentTitleUnsubscribe: 'C&A | Désinscription',
    documentTitleErrorPage: 'C&A | Erreur',
    documentTitleDashboard: 'C&A | Mon compte',
    documentTitlePoints: 'C&A | Mes points',
    documentTitleVouchers: 'C&A | Mes bons d’achat',
  },

  common: {
    continue: 'Continuer',
    cancel: 'Annuler',
    cancelAlt: 'Annuler',
    back: 'Retour',
    submit: 'Envoyer',
    save: 'Enregistrer',
    or: 'ou',
    yes: 'Oui',
    notNow: 'Pas maintenant',
    close: 'Fermer',
    change: 'modifier',
    delete: 'effacer',
    confirmOtp: 'Confirmez votre code unique',
    signIn: 'Connexion',
    signOut: 'Déconnexion',
    loading: 'Chargement…',
    genericError: 'Une erreur s’est produite',
    updateFailed: 'La mise à jour a échoué',
    sendFailed: 'L’envoi a échoué',
    somethingWrong: 'Une erreur s’est produite',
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
    myVouchers: 'Mes bons d’achat',
    myPoints: 'Mes points',
    myAccount: 'Mon compte',
    shopOnline: 'Magasins C&A',
    moreInfo: 'Plus d’informations',
  },

  footer: {
    faq: 'FAQ',
    terms: 'Conditions générales',
    privacy: 'Politique de confidentialité',
  },

  home: {
    welcome: 'Bienvenue chez C&A',
    subtitle:
      'Il ne vous reste plus que deux étapes à franchir pour devenir membre.',
    benefitsHeading: 'Rejoignez-nous maintenant et profitez :',
    joinNow: 'Rejoignez-nous maintenant',
    signIn: 'Se connecter',
    benefits: {
      welcomeDiscount: 'De 10% de réduction de bienvenue',
      memberOffers:
        'D’offres et d’avantages réservés aux membres en collectant des points',
      saleDiscount:
        'D’une réduction membre supplémentaire pendant les PROMOTIONS',
      birthdayGift: 'D’un cadeau spécial pour votre anniversaire',
      personalEmails: 'D’emails et communications personnalisés',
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
    title: 'Connexion',
    emailLabel: 'Adresse e-mail',
    passwordLabel: 'Mot de passe',
    forgotPassword: 'J’ai oublié mon mot de passe',
    notMember: 'Je ne suis pas encore membre',
    submit: 'Continuer',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Saisissez votre adresse e-mail',
      emailInvalid: 'Saisissez une adresse e-mail valide',
      passwordRequired: 'Votre mot de passe est requis',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'Impossible de récupérer votre adresse e-mail depuis Facebook. Veuillez réessayer.',
      facebookSessionInvalid:
        'Le serveur n’a pas pu vérifier votre session Facebook.',
      facebookSignInFailed: 'La connexion via Facebook a échoué.',
      facebookAccountMissing:
        'Aucun compte n’existe pour cette adresse e-mail. Veuillez poursuivre l’inscription.',
    },
    benefits: {
      welcomeDiscount: 'Cadeau de bienvenue',
      collectPoints: 'Collecter des points',
      specialOffers: 'Offres exclusives',
      birthdayGift: 'Cadeau d’anniversaire',
    },
  },

  register: {
    title: 'Bienvenue chez C&A',
    description:
      'Merci de créer votre compte C&A {forYou} en saisissant vos informations personnelles ci-dessous.',
    salutation: 'Salutation',
    salutationOptions: {
      mrs: 'Madame',
      mr: 'Monsieur',
      other: 'Autre',
    },
    emailLabel: 'Adresse e-mail',
    firstnameLabel: 'Prénom',
    surnameLabel: 'Nom',
    dobLabel: 'Ma date de naissance',
    passwordLabel: 'Mot de passe',
    passwordHint:
      '8 caractères, 1 lettre minuscule, 1 lettre majuscule, 1 chiffre',
    submit: 'Continuer',
    signInInstead: 'Se connecter',
    validation: {
      emailRequired: 'Saisissez votre adresse e-mail',
      emailInvalid: 'Saisissez une adresse e-mail valide',
      firstnameRequired: 'Saisissez votre prénom',
      surnameRequired: 'Saisissez votre nom',
      dobRequired: 'Veuillez sélectionner votre date de naissance',
      passwordRequired: 'Votre mot de passe est requis',
      passwordMinLength: 'Le mot de passe dont contenir au moins 8 caractères',
      passwordNeedsUpper: 'Une lettre majuscule est requise',
      passwordNeedsLower: 'Une lettre minuscule est requise',
      passwordNeedsNumber: 'Un chiffre est requis',
      passwordNoSpace: 'Les espaces ne sont pas autorisés',
    },
    consent: {
      almostDoneTitle: 'Vous avez presque terminé !',
      almostDoneText:
        'Autorisez-nous à vous envoyer des offres et des messages personnalisés et nous vous offrirons une réduction de bienvenue de 10 % sur votre prochain achat.',
      pleaseAcceptTitle: 'Veuillez accepter nos messages e-mail',
      pleaseAcceptText:
        'Pour obtenir une réduction de bienvenue de 10 % et les avantages et offres réservés aux membres, vous devez accepter de recevoir des offres et messages personnalisés par e-mail.',
      termsLine:
        'En vous inscrivant, vous acceptez nos {terms} et notre {privacy}.',
      termsLink: 'Conditions générales',
      privacyLink: 'Politique de confidentialité',
      checkboxText:
        'En acceptant, vous consentez à recevoir des e-mails personnalisés. Ceux-ci contiendront des recommandations de produits, des rappels personnalisés, des promotions ainsi que des enquêtes qui nous aideront à nous améliorer. Vous pouvez retirer votre consentement à tout moment en cliquant sur le lien Se désinscrire dans les e-mails. Pour en savoir plus sur la façon dont vos données sont utilisées, vous désinscrire et vos droits, consultez la Politique de confidentialité de C&A for you. En donnant votre consentement, vous obtiendrez également votre réduction de bienvenue de 10 % !',
      acceptCta: 'Continuer',
    },
    toasts: {
      facebookEmailMissing:
        'Impossible de récupérer votre adresse e-mail depuis Facebook. Veuillez réessayer.',
      facebookSessionInvalid:
        'Le serveur n’a pas pu vérifier votre session Facebook.',
      facebookFilled:
        'Les données Facebook ont été pré-remplies. Veuillez compléter votre mot de passe pour continuer.',
      facebookSignInFailed: 'La connexion via Facebook a échoué.',
      alreadyRegistered: 'Cette adresse e-mail est déjà enregistrée',
    },
  },

  resetPassword: {
    title: 'Modifier mon mot de passe',
    emailLabel: 'Adresse e-mail',
    newPasswordLabel: 'Saisissez votre nouveau mot de passe',
    confirmPasswordLabel: 'Répétez votre nouveau mot de passe',
    passwordHint:
      '8 caractères, 1 lettre minuscule, 1 lettre majuscule, 1 chiffre',
    submit: 'Continuer',
    otpInstruction:
      'Saisissez le code unique que nous avons envoyé à votre adresse e-mail.',
    confirmOtp: 'Confirmez votre code unique',
    validation: {
      emailRequired: 'Saisissez votre adresse e-mail',
      emailInvalid: 'Saisissez une adresse e-mail valide',
      passwordRequired: 'Votre mot de passe est requis',
      passwordMinLength: 'Le mot de passe dont contenir au moins 8 caractères',
      passwordNeedsUpper: 'Une lettre majuscule est requise',
      passwordNeedsLower: 'Une lettre minuscule est requise',
      passwordNeedsNumber: 'Un chiffre est requis',
      passwordNoSpace: 'Les espaces ne sont pas autorisés',
      passwordsMustMatch: 'Les deux mots de passe doivent correspondre',
    },
    toasts: {
      alreadyRegistered: 'Cette adresse e-mail est déjà enregistrée',
      samePassword:
        'Votre nouveau mot de passe et le mot de passe actuel sont identiques',
    },
  },

  passwordUpdate: {
    successText:
      'Votre mot de passe a bien été réinitialisé. Connectez-vous avec votre nouveau mot de passe.',
    signInCta: 'Connexion',
  },

  errorPage: {
    pswdInvalid:
      'Oups ! Une erreur s’est produite. Veuillez vérifier votre nom d’utilisateur et votre mot de passe et réessayer.',
    registerInvalid:
      'Oups, une erreur s’est produite : cette adresse e-mail n’est pas enregistrée.',
    emailMismatch:
      'Oups, une erreur s’est produite : saisissez une adresse e-mail valide',
    deletePending:
      'Oups, une erreur s’est produite : la suppression de votre compte est en cours de traitement et sera effective dans les 24 heures.',
    tryAgain: 'Veuillez réessayer',
    register: 'Merci de vous inscrire',
  },

  unsubscribe: {
    leftTitle: 'Nous sommes désolés de vous voir partir !',
    leftText1:
      'Vous vous êtes bien désinscrit(e) des e-mails et communications personnalisés C&A for you.',
    leftText2:
      'Pas d’inquiétude, vous aurez toujours accès aux offres et avantages réservés aux membres en vous connectant à votre compte C&A for you.',
    leftText3:
      'Vous pourrez toujours recevoir d’autres e-mails de la part de C&A, mais vous pourrez vous en désinscrire à l’aide du lien Se désinscrire.',
    leftText4:
      'Un délai de 24 heures est requis pour que ces modifications soient effectives.',
    backTitle: 'Nous sommes heureux de vous revoir !',
    backText1:
      'Vous vous êtes bien inscrit(e) aux messages personnalisés par e-mail de C&A for you.',
    backText2:
      'Un délai de 24 heures est requis pour que ces modifications soient effectives.',
    back: 'Retour',
  },

  points: {
    membersGetMore: 'Encore plus d’avantages pour les membres !',
    intro1:
      'À chaque achat, vous collectez des points. Si vous achetez en ligne chez C&A, utilisez la même adresse e-mail que celle utilisée pour C&A {forYou}.',
    intro2:
      'Lorsque vous atteignez 200 points, vous avez accès à l’adhésion Plus et de nombreux autres avantages.',
    intro3:
      'À chaque fois que vous collectez 100 points, nous vous envoyons un bon d’achat de 10 %.',
    intro4: 'Les points sont ajoutés à votre solde 30 jours après votre achat.',
    youHavePoints: 'Vous avez {points} points',
    membershipStarted: 'Date de début de votre adhésion : {date}',
    pointsValidity:
      'Vos points seront valides 12 mois à compter du début de l’année de votre adhésion.',
    historyHeading: 'Historique des points',
    historyEmpty: 'Votre historique des points n’est pas disponible',
    pointsUnit: 'points',
    pending: '(en attente)',
    purchase: 'Achat d’une valeur de',
    return: 'Article retourné',
    plusUpgrade: 'Passage à l’adhésion Plus',
    pointsExpired: 'Points expirés',
    plusRenewal: 'Renouvellement Plus',
    on: 'le',
    showHistory: 'Historique des points',
    goToVouchers: 'Aller à Mes bons d’achat',
    moreInfo: 'Plus d’informations',
    plusBenefitsHeading: 'Avantages de l’adhésion Plus',
    plusBenefitSale: 'Réduction membre supplémentaire pendant les PROMOTIONS',
    plusBenefitBirthday:
      'Avantages supplémentaires à l’occasion de votre anniversaire',
    plusBenefitOffers:
      'Offres spéciales supplémentaires réservées aux membres Plus',
    startShopping: 'Trouvez votre magasin C&A',
    backToPoints: 'Retour à Mes points',
  },

  vouchers: {
    greeting: 'Bonjour {name} !',
    intro:
      'Vous trouverez ici votre identifiant de membre et vos bons d’achat disponibles. Profitez de vos offres et avantages réservés aux membres.',
    membershipIdHeading: 'Votre numéro de membre',
    membershipIdHelp:
      'Veillez toujours à scanner votre numéro de membre lors du passage en caisse en magasin pour bénéficier de tous les avantages et offres réservés aux membres.',
    noCoupons: 'Il n’y a pas de bon d’achat disponible',
    myPointsHeading: 'Mes points',
    myPointsBlurb:
      'Vous souhaitez savoir combien de points vous avez déjà collectés ? Il vous suffit de cliquer sur le bouton ci-dessous pour consulter votre solde.',
    goToPoints: 'Aller à Mes points',
    goToShop: 'Trouvez votre magasin C&A',
    backToVouchers: 'Retour à Mes bons d’achat',
    coupon: {
      offlineInstruction:
        'Scannez ce code-barres et votre identifiant de membre lorsque vous passez en caisse en magasin.',
      onlineInstruction:
        'Utilisez ce code de bon d’achat lors du paiement dans la boutique en ligne C&A.',
      copyCode: 'Copier ce code',
      copiedToast: 'Code du bon d’achat copié',
      onlineCta:
        'Cliquez ici pour obtenir votre code de bon d’achat en ligne',
      validUntil: 'Utiliser avant le {date}',
      tnc: 'Cliquez ici pour consulter les Conditions générales',
      switchToOffline:
        'Cliquez ici pour obtenir votre code-barres de réduction en magasin',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Mes informations',
      dob: 'Ma date de naissance',
      emailPrefs: 'Mes préférences e-mail',
      password: 'Mon mot de passe',
      account: 'Mon compte',
      membershipId: 'Votre numéro de membre',
    },
    edit: 'modifier',
    deleteCta: 'effacer',
    subscribed:
      'Vous êtes inscrit(e) aux messages personnalisés C&A {forYou} par e-mail.',
    unsubscribed:
      'Vous êtes désinscrit(e) des messages personnalisés C&A {forYou} par e-mail.',
    deletePending:
      'La suppression de votre compte est en cours de traitement et sera effective dans les 24 heures.',
    deleteText: 'Supprimer mon compte. Cette action est irréversible.',
    membershipIdHelp:
      'Veillez toujours à scanner votre numéro de membre lors du passage en caisse en magasin pour bénéficier de tous les avantages et offres réservés aux membres.',
    membershipBadge: 'identifiant de membre',
    signOut: 'Déconnexion',
    salutationLabels: {
      mrs: 'Madame',
      mr: 'Monsieur',
      other: 'Autre',
    },
    name: {
      title: 'Mes informations',
      salutation: 'Salutation',
      firstname: 'Prénom',
      surname: 'Nom',
      save: 'Enregistrer',
      validation: {
        salutationRequired: 'Veuillez sélectionner votre salutation',
        firstnameRequired: 'Saisissez votre prénom',
        surnameRequired: 'Saisissez votre nom',
      },
    },
    dob: {
      title: 'Ma date de naissance',
      label: 'Ma date de naissance',
      help:
        'Communiquez-nous votre date de naissance. Si vous vous inscrivez aux messages personnalisés, vous recevrez une petite surprise pour votre anniversaire.',
      save: 'Enregistrer',
    },
    email: {
      title: 'Modifier mon adresse e-mail',
      label: 'Saisissez la nouvelle adresse e-mail',
      unsubscribePrompt:
        'Si vous ne souhaitez plus recevoir nos e-mails marketing, {action}.',
      unsubscribeCta: 'cliquez ici pour vous désinscrire',
      subscribePrompt:
        'Si vous souhaitez recevoir nos messages personnalisés par e-mail, {action}.',
      subscribeCta: 'cliquez ici pour vous inscrire',
      changeCta: 'Modifier mon adresse e-mail',
      otpSubject:
        'Code unique pour modifier votre adresse e-mail chez C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Votre code unique est : {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Saisissez votre adresse e-mail',
        emailInvalid: 'Saisissez une adresse e-mail valide',
      },
    },
    password: {
      title: 'Mon mot de passe',
      currentLabel: 'Saisissez votre mot de passe actuel',
      newLabel: 'Saisissez votre nouveau mot de passe',
      confirmLabel: 'Répétez votre nouveau mot de passe',
      hint: '8 caractères, 1 lettre minuscule, 1 lettre majuscule, 1 chiffre',
      changeCta: 'Modifier mon mot de passe',
      validation: {
        currentRequired: 'Votre mot de passe est requis',
        minLength: 'Le mot de passe dont contenir au moins 8 caractères',
        sameAsCurrent:
          'Votre nouveau mot de passe et le mot de passe actuel sont identiques',
        passwordsMustMatch: 'Les deux mots de passe doivent correspondre',
      },
    },
    popup: {
      otpInstruction:
        'Saisissez le code unique que nous avons envoyé à votre adresse e-mail.',
      confirmOtp: 'Confirmez votre code unique',
      unsubscribe1Q1:
        'Voulez-vous vraiment vous désinscrire de nos e-mails C&A {forYou} ?',
      unsubscribe1Q2:
        'Vous ne recevrez plus de messages personnalisés contenant les offres et avantages réservés aux membres par e-mail.',
      unsubscribeYes: 'Oui, je souhaite me désinscrire',
      reallyQuestion: 'Êtes-vous sûr(e) ?',
      unsubscribeCancel: 'Annuler',
      unsubscribeDone:
        'Nous sommes désolés de vous voir partir !\n\nVous vous êtes bien désinscrit(e) des e-mails et communications personnalisés.',
      subscribeYes: 'Oui, je souhaite m’inscrire',
      subscribeDone: 'Nous sommes heureux de vous revoir !',
      delete1:
        'Êtes-vous sûr(e) ? En supprimant votre compte C&A {forYou}, vous perdrez l’accès aux offres et avantages réservés aux membres, à vos points et à votre adhésion (Plus).',
      deleteYes: 'Oui, supprimer mon compte',
      delete2:
        'Nous sommes désolés de vous voir partir.\n\nVotre compte C&A {forYou} a été supprimé. Vous n’aurez plus accès aux offres et avantages réservés aux membres, à vos points et à votre adhésion (Plus).\n\nVous pouvez fermer cette fenêtre.',
      signoutClose: 'Vous pouvez fermer cette fenêtre.',
    },
    toasts: {
      updateFailed: 'La mise à jour a échoué',
      sendFailed: 'L’envoi a échoué',
      passwordChangeFailed: 'La modification du mot de passe a échoué',
      passwordSame:
        'Votre nouveau mot de passe et le mot de passe actuel sont identiques',
      passwordUpdated: 'Votre mot de passe a été mis à jour avec succès',
      somethingWrong: 'Une erreur s’est produite',
      emailUpdated:
        'Votre adresse e-mail a été mise à jour. Veuillez vous reconnecter avec la nouvelle adresse e-mail.',
      emailUpdateFailed: 'La mise à jour de l’adresse e-mail a échoué',
      otpFailed: 'La vérification a échoué',
    },
  },

  facebookButton: {
    defaultLabel: 'Continuer avec Facebook',
    notConfigured: 'La connexion via Facebook n’est pas encore configurée',
    loading: 'Chargement…',
  },

  facebookAuth: {
    permissionDenied:
      'L’application n’a pas l’autorisation de votre compte Facebook.',
    cancelled: 'La connexion via Facebook a été annulée.',
  },

  validators: {
    passwordNeedsUpper: 'Une lettre majuscule est requise',
    passwordNeedsLower: 'Une lettre minuscule est requise',
    passwordNeedsNumber: 'Un chiffre est requis',
    passwordNoSpace: 'Les espaces ne sont pas autorisés',
    nameInvalid: 'Saisissez un nom valide',
    nameNoSpecialChars: 'Les caractères spéciaux ne sont pas autorisés',
    passwordsMustMatch: 'Les mots de passe ne correspondent pas.',
  },

  cmsKeys: {
    couponHowTo: 'Comment utiliser les bons d’achat',
    pointsHowItWorks: 'Voici comment ça fonctionne',
    pointsDeal: 'Voici l’offre',
  },
};
