import type { Translation } from './sk';

/**
 * Portuguese (PT) translations.
 *
 * Mirrors the shape of `sk.ts` (the canonical source). Strings come from the
 * legacy `angular-app-PT` Portuguese application's templates where available;
 * the rest are direct Portuguese renderings of the Slovak/English source.
 */
export const pt: Translation = {
  meta: {
    documentTitleHome: 'C&A | Início',
    documentTitleLogin: 'C&A | Iniciar sessão',
    documentTitleRegister: 'C&A | Registo',
    documentTitlePasswordUpdate: 'C&A | Palavra-passe atualizada',
    documentTitleResetPassword: 'C&A | Repor palavra-passe',
    documentTitleUnsubscribe: 'C&A | Anular subscrição',
    documentTitleErrorPage: 'C&A | Erro',
    documentTitleDashboard: 'C&A | A minha conta',
    documentTitlePoints: 'C&A | Os meus pontos',
    documentTitleVouchers: 'C&A | Os meus vouchers',
  },

  common: {
    continue: 'Continuar',
    cancel: 'Cancelar',
    cancelAlt: 'Cancelar',
    back: 'Voltar',
    submit: 'Enviar',
    save: 'Salvar',
    or: 'ou',
    yes: 'Sim',
    notNow: 'Agora não',
    close: 'Fechar',
    change: 'alterar',
    delete: 'eliminar',
    confirmOtp: 'Confirme o código de utilização única',
    signIn: 'Iniciar sessão',
    signOut: 'Terminar sessão',
    loading: 'A carregar…',
    genericError: 'Ocorreu um erro',
    updateFailed: 'A atualização falhou',
    sendFailed: 'O envio falhou',
    somethingWrong: 'Algo correu mal',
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
    myVouchers: 'Os meus vouchers',
    myPoints: 'Os meus pontos',
    myAccount: 'A minha conta',
    shopOnline: 'Comprar online',
    moreInfo: 'Mais informações',
  },

  footer: {
    faq: 'Perguntas frequentes',
    terms: 'Termos e condições',
    privacy: 'Política de privacidade',
  },

  home: {
    welcome: 'Chegaste à C&A',
    subtitle: 'Estás a dois passos de te juntares ao nosso programa de fidelização.',
    benefitsHeading: 'Adere agora para receberes:',
    joinNow: 'Adere já',
    signIn: 'Iniciar sessão',
    benefits: {
      welcomeDiscount: 'Um bónus de boas-vindas de 10%',
      memberOffers: 'Ofertas especiais para membros e outros benefícios ao juntares pontos',
      saleDiscount: 'Descontos extra para membros durante os SALDOS',
      birthdayGift: 'Um presente de aniversário especial',
      personalEmails:
        'Emails e comunicações personalizadas com as tuas ofertas especiais e benefícios',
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
    title: 'Iniciar sessão',
    emailLabel: 'Endereço de email',
    passwordLabel: 'Palavra-passe',
    forgotPassword: 'Esqueci-me da palavra-passe',
    notMember: 'Ainda não sou membro',
    submit: 'Continuar',
    benefitsHeading: 'C&A',
    validation: {
      emailRequired: 'Introduz o teu endereço de e-mail',
      emailInvalid: 'Introduz um endereço de e-mail válido',
      passwordRequired: 'A palavra-passe é obrigatória',
    },
    errors: {
      emailNotRegistered: 'Email ID is not registered',
      passwordInvalid: 'Password entered is invalid',
      unauthorized: 'Unauthorized',
      facebookEmailMissing:
        'Não foi possível obter o teu email do Facebook. Por favor, tenta novamente.',
      facebookSessionInvalid: 'O servidor não conseguiu verificar a sessão do Facebook.',
      facebookSignInFailed: 'O início de sessão através do Facebook falhou.',
      facebookAccountMissing:
        'Não existe nenhuma conta para este email. Por favor, continua com o registo.',
    },
    benefits: {
      welcomeDiscount: 'Bónus de boas-vindas',
      collectPoints: 'Junta pontos',
      specialOffers: 'Ofertas especiais',
      birthdayGift: 'Presente de aniversário',
    },
  },

  register: {
    title: 'Bem-vindos à C&A',
    description:
      'Cria uma conta C&A {forYou}, introduzindo os teus dados pessoais abaixo.',
    salutation: 'Saudação',
    salutationOptions: {
      mrs: 'Sra.',
      mr: 'Sr.',
      other: 'Outra',
    },
    emailLabel: 'Endereço de email',
    firstnameLabel: 'Nome próprio',
    surnameLabel: 'Apelido',
    dobLabel: 'Data de nascimento',
    passwordLabel: 'Palavra-passe',
    passwordHint: '8 caracteres; 1 minúscula, 1 maiúscula, 1 número',
    submit: 'Continuar',
    signInInstead: 'Iniciar sessão',
    validation: {
      emailRequired: 'Introduz o teu endereço de e-mail',
      emailInvalid: 'Introduz um endereço de e-mail válido',
      firstnameRequired: 'Introduz o teu nome próprio',
      surnameRequired: 'Introduz o teu apelido',
      dobRequired: 'Por favor, seleciona a tua data de nascimento',
      passwordRequired: 'A palavra-passe é obrigatória',
      passwordMinLength: 'A palavra-passe deve ter, pelo menos, 8 carateres',
      passwordNeedsUpper: 'É necessária uma letra maiúscula',
      passwordNeedsLower: 'É necessária uma letra minúscula',
      passwordNeedsNumber: 'É necessário um número',
      passwordNoSpace: 'Não são permitidos espaços',
    },
    consent: {
      almostDoneTitle: 'Está quase!',
      almostDoneText:
        'Dá-nos permissão para te enviarmos ofertas e mensagens personalizadas. Em contrapartida, irás receber um bónus de boas-vindas de 10% na tua próxima compra.',
      pleaseAcceptTitle: 'Aceita as nossas mensagens de email',
      pleaseAcceptText:
        'Para receberes o bónus de boas-vindas de 10% e aproveitares os benefícios e ofertas especiais para membros, tens de aceitar receber ofertas personalizadas e mensagens por email.',
      termsLine: 'Ao fazeres o registo, estás a aceitar os nossos {terms} e a nossa {privacy}',
      termsLink: 'Termos e Condições',
      privacyLink: 'Política de Privacidade',
      checkboxText:
        'Ao concordares, estás a aceitar receber e-mails personalizados. Contêm recomendações de produtos e lembretes adaptados a ti, para além de promoções e inquéritos que nos ajudam a melhorar. Podes anular o teu consentimento a qualquer altura, clicando no link de anular subscrição nos e-mails. Para mais informações sobre utilização de dados, anulação de subscrições e os teus direitos, consulta a Política de Privacidade da Newsletter da C&A. O teu consentimento também garante um voucher de 10%!',
      acceptCta: 'Continuar',
    },
    toasts: {
      facebookEmailMissing:
        'Não foi possível obter o teu email do Facebook. Por favor, tenta novamente.',
      facebookSessionInvalid: 'O servidor não conseguiu verificar a sessão do Facebook.',
      facebookFilled:
        'Os dados do Facebook foram preenchidos. Por favor, adiciona a tua palavra-passe para continuar.',
      facebookSignInFailed: 'O início de sessão através do Facebook falhou.',
      alreadyRegistered: 'Este endereço de email já está registado',
    },
  },

  resetPassword: {
    title: 'Resetar minha senha',
    emailLabel: 'Endereço de email',
    newPasswordLabel: 'Por favor, insere a tua nova senha',
    confirmPasswordLabel: 'Por favor, repete a tua nova senha',
    passwordHint: '8 caracteres; 1 minúscula, 1 maiúscula, 1 número',
    submit: 'Continuar',
    otpInstruction:
      'Por favor, insere o código de utilização única que enviamos para o teu endereço de email registado.',
    confirmOtp: 'Confirme o código de utilização única',
    validation: {
      emailRequired: 'Introduz o teu endereço de e-mail',
      emailInvalid: 'Introduz um endereço de e-mail válido',
      passwordRequired: 'A palavra-passe é obrigatória',
      passwordMinLength: 'A palavra-passe deve ter, pelo menos, 8 carateres',
      passwordNeedsUpper: 'É necessária uma letra maiúscula',
      passwordNeedsLower: 'É necessária uma letra minúscula',
      passwordNeedsNumber: 'É necessário um número',
      passwordNoSpace: 'Não são permitidos espaços',
      passwordsMustMatch: 'As palavras-passe têm de ser iguais',
    },
    toasts: {
      alreadyRegistered: 'Este endereço de email já está registado',
      samePassword: 'A tua nova palavra-passe é igual à atual',
    },
  },

  passwordUpdate: {
    successText:
      'A tua palavra-passe foi atualizada. Inicia sessão com a nova palavra-passe.',
    signInCta: 'Iniciar sessão',
  },

  errorPage: {
    pswdInvalid:
      'Ups! Alguma coisa não está bem. Verifica o teu nome de utilizador, a palavra-passe e tenta novamente.',
    registerInvalid:
      'Ups, parece que houve um problema: este endereço de e-mail não está registado.',
    emailMismatch:
      'Ups, parece que houve um problema: introduz um endereço de e-mail válido',
    deletePending:
      'Ups, parece que houve um problema: a exclusão da conta está a ser processada e será concluída em 24 horas.',
    tryAgain: 'Por favor tenta novamente',
    register: 'Por favor, regista-te',
  },

  unsubscribe: {
    leftTitle: 'Que pena teres decidido anular a subscrição!',
    leftText1:
      'Anulaste com sucesso a subscrição das mensagens de email personalizadas da C&A for you.',
    leftText2:
      'Não te preocupes. Podes continuar a aceder às nossas ofertas especiais para membros e a outros benefícios, iniciando sessão na tua conta C&A for you.',
    leftText3:
      'Irás continuar a receber outras comunicações por email da C&A, sendo sempre possível anular a subscrição através do respetivo link nesses emails.',
    leftText4: 'Estas alterações podem demorar até 24 horas.',
    backTitle: 'É bom ver-te de volta!',
    backText1:
      'Acabaste de subscrever a receção de mensagens personalizadas por email da C&A for you.',
    backText2: 'Estas alterações podem demorar até 24 horas.',
    back: 'Voltar',
  },

  points: {
    membersGetMore: 'Os membros C&A {forYou} recebem mais!',
    intro1:
      'Juntas pontos por cada compra. Se comprares online na C&A, usa o mesmo endereço de email que usas em C&A {forYou}.',
    intro2:
      'Quando chegares aos 150 pontos, desbloqueias o programa de fidelização Plus para receberes ainda mais.',
    intro3: 'De tempos a tempos, vamos surpreender-te com um voucher de recompensa.',
    intro4: 'Os pontos refletem-se no saldo 30 dias após a compra.',
    youHavePoints: 'Tens {points} pontos',
    membershipStarted: 'Data de início do programa de fidelização: {date}',
    pointsValidity:
      'Os pontos são válidos durante 12 meses a partir do início do ano do programa de fidelização.',
    historyHeading: 'Histórico de pontos',
    historyEmpty: 'O teu histórico de pontos não está disponível',
    pointsUnit: 'pontos',
    pending: '(pendente)',
    purchase: 'Compra de',
    return: 'Artigo devolvido',
    plusUpgrade: 'Atualização para Plus',
    pointsExpired: 'Pontos expirados',
    plusRenewal: 'Renovação Plus',
    on: 'em',
    showHistory: 'Histórico de pontos',
    goToVouchers: 'Os meus vouchers',
    moreInfo: 'Mais informações',
    plusBenefitsHeading: 'Benefícios da filiação Plus',
    plusBenefitSale: 'Mais descontos durante os SALDOS',
    plusBenefitBirthday: 'Mais para o teu aniversário',
    plusBenefitOffers: 'Ofertas especiais para membros',
    startShopping: 'Começar a comprar na C&A',
    backToPoints: 'Regressar a Os meus pontos',
  },

  vouchers: {
    greeting: 'Olá, {name}!',
    intro:
      '​Enviamos o teu ID de membro e vouchers de desconto. Aproveita as ofertas especiais e benefícios para membros! ​',
    membershipIdHeading: 'O meu ID de membro',
    membershipIdHelp:
      'Apresenta sempre o teu ID de membro na loja durante o check-out para aproveitares todos os benefícios e ofertas para membros.',
    noCoupons: 'Nenhum voucher disponível',
    myPointsHeading: 'Os meus pontos',
    myPointsBlurb:
      'Queres saber quantos pontos já tens? É só clicares no botão abaixo para veres o teu saldo de pontos.',
    goToPoints: 'Ver todos os meus pontos',
    goToShop: 'Ir para a loja online da C&A',
    backToVouchers: 'Voltar para Os meus vouchers',
    coupon: {
      offlineInstruction:
        'Digitaliza este código de barras e o teu ID de membro quando fizeres o check-out na loja.',
      onlineInstruction:
        'Usa este código de voucher durante o check-out numa loja online da C&A.',
      copyCode: 'Copia este código',
      copiedToast: 'Código do voucher copiado',
      onlineCta: 'Clica aqui para receberes o teu código de voucher online',
      validUntil: 'Usa antes de {date}',
      tnc: 'Clica aqui para veres os termos e condições da oferta',
      switchToOffline:
        'Clica aqui para obteres o seu código de barras de desconto na loja',
    },
  },

  dashboard: {
    section: {
      myDetails: 'Os teus dados',
      dob: 'Data de nascimento',
      emailPrefs: 'As tuas preferências de e-mail',
      password: 'A tua palavra-passe',
      account: 'A tua conta',
      membershipId: 'O meu ID de membro',
    },
    edit: 'alterar',
    deleteCta: 'eliminar',
    subscribed:
      'Subscreveste a receção de mensagens personalizadas da C&A {forYou} por e-mail.',
    unsubscribed:
      'Anulaste a subscrição das mensagens personalizadas da C&A {forYou} por email.',
    deletePending:
      'A exclusão da conta está a ser processada e será concluída em 24 horas.',
    deleteText: 'Eliminar a minha conta. Não é possível reverter esta ação.',
    membershipIdHelp:
      'Apresenta sempre o teu ID de membro na loja durante o check-out para aproveitares todos os benefícios e ofertas para membros.',
    membershipBadge: 'ID de membro',
    signOut: 'Terminar sessão',
    salutationLabels: {
      mrs: 'Sra.',
      mr: 'Sr.',
      other: 'Outra',
    },
    name: {
      title: 'Alterar os meus detalhes',
      salutation: 'Saudação',
      firstname: 'Nome próprio',
      surname: 'Apelido',
      save: 'Salvar',
      validation: {
        salutationRequired: 'Por favor, seleciona a tua Saudação',
        firstnameRequired: 'Introduz o teu nome próprio',
        surnameRequired: 'Introduz o teu apelido',
      },
    },
    dob: {
      title: 'Data de nascimento',
      label: 'Data de nascimento',
      help:
        'Diz-nos a tua data de nascimento e, se estiveres inscrito para receber mensagens personalizadas de nós, podes esperar uma pequena surpresa de aniversário da nossa parte.',
      save: 'Salvar',
    },
    email: {
      title: 'Alterar o meu endereço de e-mail',
      label: 'Por favor, insere a tua nova de email',
      unsubscribePrompt:
        'Se já não quiseres receber os nossos e-mails de marketing, {action}.',
      unsubscribeCta: 'clica para anular a subscrição',
      subscribePrompt:
        'Se quiseres receber mensagens personalizadas por email, {action}.',
      subscribeCta: 'clica para subscrever',
      changeCta: 'Alterar o meu endereço de e-mail',
      otpSubject:
        'Código de utilização única para alterar o teu endereço de email na C&A for you',
      otpBody:
        '<!DOCTYPE html><html><body><p>O teu código de utilização única é: {{ validation_code }}</p></body></html>',
      validation: {
        emailRequired: 'Introduz o teu endereço de e-mail',
        emailInvalid: 'Introduz um endereço de e-mail válido',
      },
    },
    password: {
      title: 'Alterar a minha senha',
      currentLabel: 'Por favor, insere a tua senha atual',
      newLabel: 'Por favor, insere a tua nova senha',
      confirmLabel: 'Por favor, repete a tua nova senha',
      hint: '8 caracteres; 1 minúscula, 1 maiúscula, 1 número',
      changeCta: 'Alterar a minha senha',
      validation: {
        currentRequired: 'A palavra-passe é obrigatória',
        minLength: 'A palavra-passe deve ter, pelo menos, 8 carateres',
        sameAsCurrent: 'Já utilizaste esta palavra-passe, cria uma nova.',
        passwordsMustMatch: 'As palavras-passe têm de ser iguais',
      },
    },
    popup: {
      otpInstruction:
        'Por favor, insere o código de utilização única que enviamos para o teu endereço de email registado.',
      confirmOtp: 'Confirme o código de utilização única',
      unsubscribe1Q1:
        'Tens a certeza de que pretendes anular a subscrição dos emails da C&A {forYou}?',
      unsubscribe1Q2:
        'Vais deixar de receber mensagens personalizadas com ofertas e outros benefícios especiais para membros por email.',
      unsubscribeYes: 'Sim, anular subscrição',
      reallyQuestion: 'Tem a certeza?',
      unsubscribeCancel: 'Cancelar',
      unsubscribeDone:
        'Que pena teres decidido anular a subscrição!\n\nAnulaste com sucesso a subscrição dos emails e das comunicações personalizadas.',
      subscribeYes: 'Sim, subscrever',
      subscribeDone: 'É bom ver-te de volta!',
      delete1:
        'Tem a certeza? Se eliminares a tua conta C&A {forYou}, irás perder o acesso a ofertas especiais para membros e outros benefícios, pontos e o teu programa de fidelização (Plus).',
      deleteYes: 'Sim, eliminar a minha conta',
      delete2:
        'Que pena teres decidido anular a subscrição.\n\nA tua conta C&A {forYou} foi eliminada. Assim, vais deixar de ter acesso a ofertas especiais para membros e outros benefícios, pontos ou o teu programa de fidelização (Plus).\n\nJá podes fechar esta janela.',
      signoutClose: 'Já podes fechar esta janela.',
    },
    toasts: {
      updateFailed: 'A atualização falhou',
      sendFailed: 'O envio falhou',
      passwordChangeFailed: 'A alteração da palavra-passe falhou',
      passwordSame: 'A tua nova palavra-passe é igual à atual',
      passwordUpdated: 'A tua palavra-passe foi atualizada com sucesso',
      somethingWrong: 'Algo correu mal',
      emailUpdated:
        'O teu endereço de email foi atualizado. Por favor, inicia sessão com o novo endereço de email.',
      emailUpdateFailed: 'A atualização do email falhou',
      otpFailed: 'A verificação falhou',
    },
  },

  facebookButton: {
    defaultLabel: 'Continuar com o Facebook',
    notConfigured: 'O início de sessão pelo Facebook ainda não está configurado',
    loading: 'A carregar…',
  },

  facebookAuth: {
    permissionDenied: 'A aplicação não tem permissão da tua conta do Facebook.',
    cancelled: 'O início de sessão pelo Facebook foi cancelado.',
  },

  validators: {
    passwordNeedsUpper: 'É necessária uma letra maiúscula',
    passwordNeedsLower: 'É necessária uma letra minúscula',
    passwordNeedsNumber: 'É necessário um número',
    passwordNoSpace: 'Não são permitidos espaços',
    nameInvalid: 'Introduz um nome válido',
    nameNoSpecialChars: 'Não são permitidos caracteres especiais',
    passwordsMustMatch: 'As palavras-passe não coincidem.',
  },

  cmsKeys: {
    couponHowTo: 'Como utilizar vouchers de recompensa',
    pointsHowItWorks: 'Como funciona',
    pointsDeal: 'A oferta é esta',
  },
};
