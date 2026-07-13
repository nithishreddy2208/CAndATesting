import type { Translation } from './sk';

/**
 * English (EN) translations.
 *
 * NOTE: This file mirrors the shape of `sk.ts`. Keys are typed via the
 * `Translation` type so any divergence from the canonical shape becomes a
 * compile-time error. Translate values when onboarding the EN market.
 */
export const en: Translation = {
  meta: {
    documentTitleHome: 'C&A | Home',
    documentTitleLogin: 'C&A | Sign in',
    documentTitleRegister: 'C&A | Register',
    documentTitlePasswordUpdate: 'C&A | Password updated',
    documentTitleResetPassword: 'C&A | Reset password',
    documentTitleUnsubscribe: 'C&A | Unsubscribe',
    documentTitleErrorPage: 'C&A | Error',
    documentTitleDashboard: 'C&A | My account',
    documentTitlePoints: 'C&A | My points',
    documentTitleVouchers: 'C&A | My vouchers',
  },

  common: {
    continue: 'Continue',
    cancel: 'Cancel',
    cancelAlt: 'Cancel',
    back: 'Back',
    submit: 'Submit',
    save: 'Save',
    or: 'or',
    yes: 'Yes',
    notNow: 'Not now',
    close: 'Close',
    change: 'change',
    delete: 'delete',
    confirmOtp: 'Confirm one-time code',
    signIn: 'Sign in',
    signOut: 'Sign out',
    loading: 'Loading…',
    genericError: 'An error occurred',
    updateFailed: 'Update failed',
    sendFailed: 'Send failed',
    somethingWrong: 'Something went wrong',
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
    myVouchers: 'My vouchers',
    myPoints: 'My points',
    myAccount: 'My account',
    shopOnline: 'Shop online',
    moreInfo: 'More info',
  },

  footer: {
    faq: 'FAQ',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
  },

  home: {
    welcome: 'Welcome to C&A',
    subtitle: 'You are just two steps away from membership.',
    benefitsHeading: 'Join now and get:',
    joinNow: 'Join now',
    signIn: 'Sign in',
    benefits: {
      welcomeDiscount: '10% welcome discount',
      memberOffers: 'Exclusive member offers and rewards by collecting points',
      saleDiscount: 'Extra member discount during SALE',
      birthdayGift: 'A special birthday gift',
      personalEmails: 'Personalised emails and communication',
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
    title: 'Sign in',
    emailLabel: 'Email address',
    passwordLabel: 'Password',
    forgotPassword: 'I forgot my password',
    notMember: "I'm not a member yet",
    submit: 'Continue',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Please enter your email address',
      emailInvalid: 'Please enter a valid email address',
      passwordRequired: 'Your password is required',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'Could not obtain your email from Facebook. Please try again.',
      facebookSessionInvalid: 'The server could not verify the Facebook session.',
      facebookSignInFailed: 'Sign-in via Facebook failed.',
      facebookAccountMissing:
        'No account exists for this email. Please continue with registration.',
    },
    benefits: {
      welcomeDiscount: 'Welcome discount',
      collectPoints: 'Collect points',
      specialOffers: 'Special offers',
      birthdayGift: 'Birthday gift',
    },
  },

  register: {
    title: 'Welcome to C&A',
    description: 'Create your C&A {forYou} account by entering your details below.',
    salutation: 'Salutation',
    salutationOptions: {
      mrs: 'Mrs',
      mr: 'Mr',
      other: 'Other',
    },
    emailLabel: 'Email address',
    firstnameLabel: 'First name',
    surnameLabel: 'Surname',
    dobLabel: 'My date of birth',
    passwordLabel: 'Password',
    passwordHint: '8 characters; 1 lowercase, 1 uppercase, 1 number',
    submit: 'Continue',
    signInInstead: 'Sign in',
    validation: {
      emailRequired: 'Please enter your email address',
      emailInvalid: 'Please enter a valid email address',
      firstnameRequired: 'Please enter your first name',
      surnameRequired: 'Please enter your surname',
      dobRequired: 'Please choose your date of birth',
      passwordRequired: 'Your password is required',
      passwordMinLength: 'Password must be at least 8 characters',
      passwordNeedsUpper: 'An uppercase letter is required',
      passwordNeedsLower: 'A lowercase letter is required',
      passwordNeedsNumber: 'A number is required',
      passwordNoSpace: 'Spaces are not allowed',
    },
    consent: {
      almostDoneTitle: "You're almost done!",
      almostDoneText:
        'Let us contact you with personalised offers and messages and we will give you a 10% welcome discount on your next purchase.',
      pleaseAcceptTitle: 'Please accept our email messages',
      pleaseAcceptText:
        'To get a 10% welcome discount and special member benefits and offers, you must agree to receive personalised offers and messages by email.',
      termsLine: 'By registering you agree to our {terms} and our {privacy}',
      termsLink: 'Terms & Conditions',
      privacyLink: 'Privacy Policy',
      checkboxText:
        'By consenting you allow us to send personalised emails. They contain product recommendations and reminders tailored for you, promotions and surveys that help us improve. You can withdraw your consent at any time using the unsubscribe link in the emails. For more information about data use, unsubscribing and your rights, see the privacy policy of the C&A newsletter. By giving consent you also secure your 10% welcome discount!',
      acceptCta: 'Continue',
    },
    toasts: {
      facebookEmailMissing:
        'Could not obtain your email from Facebook. Please try again.',
      facebookSessionInvalid: 'The server could not verify the Facebook session.',
      facebookFilled: 'Facebook details have been filled in. Please add your password to continue.',
      facebookSignInFailed: 'Sign-in via Facebook failed.',
      alreadyRegistered: 'This email address is already registered',
    },
  },

  resetPassword: {
    title: 'Reset password',
    emailLabel: 'Email address',
    newPasswordLabel: 'Enter your new password',
    confirmPasswordLabel: 'Repeat your new password',
    passwordHint: '8 characters; 1 lowercase, 1 uppercase, 1 number',
    submit: 'Continue',
    otpInstruction: 'Enter the one-time code we sent to your registered email address',
    confirmOtp: 'Confirm one-time code',
    validation: {
      emailRequired: 'Please enter your email address',
      emailInvalid: 'Please enter a valid email address',
      passwordRequired: 'Your password is required',
      passwordMinLength: 'Password must be at least 8 characters',
      passwordNeedsUpper: 'An uppercase letter is required',
      passwordNeedsLower: 'A lowercase letter is required',
      passwordNeedsNumber: 'A number is required',
      passwordNoSpace: 'Spaces are not allowed',
      passwordsMustMatch: 'Both passwords must match',
    },
    toasts: {
      alreadyRegistered: 'This email address is already registered',
      samePassword: 'Your new password is the same as the current one',
    },
  },

  passwordUpdate: {
    successText: 'Your password has been updated. Sign in with your new password.',
    signInCta: 'Sign in',
  },

  errorPage: {
    pswdInvalid:
      "Oh no, something doesn't match. Please check your username and password and try again.",
    registerInvalid: 'Oh no, something is off: this email address is not registered.',
    emailMismatch: 'Oh no, something is off: please enter a valid email address',
    deletePending:
      'Oh no, something is off: account deletion is in progress and will complete within 24 hours.',
    tryAgain: 'Try again',
    register: 'Register',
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
    membersGetMore: 'Members get more!',
    intro1:
      'You collect points for every purchase. If you shop online at C&A, please use the same email address you use in C&A {forYou}.',
    intro2: 'Reach 150 points to unlock our Plus membership and get even more.',
    intro3: 'From time to time we will surprise you with a reward voucher.',
    intro4: 'Points are credited 30 days after your purchase.',
    youHavePoints: 'You have {points} points',
    membershipStarted: 'Membership started: {date}',
    pointsValidity: 'Your points are valid for 12 months from the start of your membership year.',
    historyHeading: 'Points history',
    historyEmpty: 'Your points history is not available',
    pointsUnit: 'pts',
    pending: '(pending)',
    purchase: 'Purchase',
    return: 'Return',
    plusUpgrade: 'Plus upgrade unlocked',
    pointsExpired: 'Points expired',
    plusRenewal: 'Plus renewal unlocked',
    on: 'on',
    showHistory: 'Points history',
    goToVouchers: 'Go to My vouchers',
    moreInfo: 'More info',
    plusBenefitsHeading: 'Plus member benefits',
    plusBenefitSale: 'Extra discounts during SALE',
    plusBenefitBirthday: 'More for your birthday',
    plusBenefitOffers: 'More special offers for Plus members',
    startShopping: 'Start shopping at C&A',
    backToPoints: 'Back to My points',
  },

  vouchers: {
    greeting: 'Hello {name}!',
    intro:
      "you'll always find your membership ID and your reward vouchers here. Take advantage of your special member benefits and offers.",
    membershipIdHeading: 'My membership ID',
    membershipIdHelp:
      'When paying in stores, always scan your membership ID to enjoy all member benefits and offers.',
    noCoupons: 'No vouchers available',
    myPointsHeading: 'My points',
    myPointsBlurb:
      'Want to know how many points you have collected? Just click the button below to see your balance.',
    goToPoints: 'Go to My points',
    goToShop: 'Go to the C&A online shop',
    backToVouchers: 'Back to My vouchers',
    coupon: {
      offlineInstruction: 'Scan this barcode and your membership ID at the till in stores.',
      onlineInstruction: 'Use this voucher code when paying at the C&A online shop',
      copyCode: 'Copy this code',
      copiedToast: 'Voucher code copied',
      onlineCta: 'Click here to get your online discount code',
      validUntil: 'Use by {date}',
      tnc: 'Click here to view the offer terms & conditions',
      switchToOffline: 'Click here to view the in-store discount barcode',
    },
  },

  dashboard: {
    section: {
      myDetails: 'My details',
      dob: 'My date of birth',
      emailPrefs: 'My email preferences',
      password: 'My password',
      account: 'My account',
      membershipId: 'My membership ID',
    },
    edit: 'change',
    deleteCta: 'delete',
    subscribed:
      'You are subscribed to personalised messages from C&A {forYou} via email.',
    unsubscribed: 'You have unsubscribed from personalised emails from C&A {forYou}.',
    deletePending: 'Account deletion is being processed and will complete within 24 hours.',
    deleteText: 'Delete my account. This action cannot be undone.',
    membershipIdHelp:
      'When paying in stores, always scan your membership ID to enjoy all member benefits and offers.',
    membershipBadge: 'membership ID',
    signOut: 'Sign out',
    salutationLabels: {
      mrs: 'Mrs',
      mr: 'Mr',
      other: 'Other',
    },
    name: {
      title: 'Edit my details',
      salutation: 'Salutation',
      firstname: 'First name',
      surname: 'Surname',
      save: 'Save',
      validation: {
        salutationRequired: 'Please select a salutation',
        firstnameRequired: 'Please enter your first name',
        surnameRequired: 'Please enter your surname',
      },
    },
    dob: {
      title: 'My date of birth',
      label: 'My date of birth',
      help:
        'Provide your date of birth — if you have subscribed to personalised messages, we will send you a small birthday surprise.',
      save: 'Save',
    },
    email: {
      title: 'Change my email address',
      label: 'Enter the new email address',
      unsubscribePrompt: 'If you no longer want our marketing emails, {action}.',
      unsubscribeCta: 'click here to unsubscribe',
      subscribePrompt: 'If you want to receive our personalised emails, {action}.',
      subscribeCta: 'click here to subscribe',
      changeCta: 'Change my email address',
      otpSubject: 'One-time code to change your email address in C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>Your one-time code is: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Please enter your email address',
        emailInvalid: 'Please enter a valid email address',
      },
    },
    password: {
      title: 'My password',
      currentLabel: 'Enter your current password',
      newLabel: 'Enter your new password',
      confirmLabel: 'Repeat your new password',
      hint: '8 characters; 1 lowercase, 1 uppercase, 1 number',
      changeCta: 'Change password',
      validation: {
        currentRequired: 'Your password is required',
        minLength: 'Password must be at least 8 characters',
        sameAsCurrent: 'You have already used this password, please create a new one',
        passwordsMustMatch: 'Both passwords must match',
      },
    },
    popup: {
      otpInstruction: 'Enter the one-time code we sent to your registered email address',
      confirmOtp: 'Confirm one-time code',
      unsubscribe1Q1: 'Are you sure you want to unsubscribe from C&A {forYou} emails?',
      unsubscribe1Q2:
        'You will no longer receive personalised messages with special member offers and other benefits via email.',
      unsubscribeYes: 'Yes, unsubscribe',
      reallyQuestion: 'Really?',
      unsubscribeCancel: 'Cancel',
      unsubscribeDone:
        "We're sorry to see you go!\n\nYou've successfully unsubscribed from personalised emails and communication.",
      subscribeYes: 'Yes, subscribe',
      subscribeDone: 'Glad to see you back!',
      delete1:
        'Really? Deleting your C&A {forYou} account will result in losing access to special member offers and benefits, points and your (Plus) membership.',
      deleteYes: 'Yes, delete my account',
      delete2:
        "We're sorry to see you go.\n\nYour C&A {forYou} account has been deleted; you will no longer have access to special member offers and benefits, points or your (Plus) membership.\n\nYou can close this screen.",
      signoutClose: 'You can close this screen.',
    },
    toasts: {
      updateFailed: 'Update failed',
      sendFailed: 'Send failed',
      passwordChangeFailed: 'Password change failed',
      passwordSame: 'Your new password is the same as the current one',
      passwordUpdated: 'Your password has been updated successfully',
      somethingWrong: 'Something went wrong',
      emailUpdated:
        'Your email address has been updated. Please sign in with the new email address.',
      emailUpdateFailed: 'Email update failed',
      otpFailed: 'Verification failed',
    },
  },

  facebookButton: {
    defaultLabel: 'Continue with Facebook',
    notConfigured: 'Facebook sign-in is not configured yet',
    loading: 'Loading…',
  },

  facebookAuth: {
    permissionDenied: 'The application does not have permission from your Facebook account.',
    cancelled: 'Facebook sign-in was cancelled.',
  },

  validators: {
    passwordNeedsUpper: 'An uppercase letter is required',
    passwordNeedsLower: 'A lowercase letter is required',
    passwordNeedsNumber: 'A number is required',
    passwordNoSpace: 'Spaces are not allowed',
    nameInvalid: 'Please enter a valid name',
    nameNoSpecialChars: 'Special characters are not allowed',
    passwordsMustMatch: 'Passwords do not match.',
  },

  cmsKeys: {
    couponHowTo: 'How to use reward vouchers',
    pointsHowItWorks: 'How it works',
    pointsDeal: "Here's the deal",
  },
};
