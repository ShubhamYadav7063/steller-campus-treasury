import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Header
    'header.title': 'Stellar Campus Treasury DAO',
    'header.connectWallet': 'Connect Wallet',
    'header.language': 'Language',
    
    // Dashboard
    'dashboard.title': 'Treasury Dashboard',
    'dashboard.overview': 'Overview',
    'dashboard.totalFunds': 'Total Treasury Funds',
    'dashboard.activeProposals': 'Active Proposals',
    'dashboard.totalVotes': 'Total Votes Cast',
    'dashboard.participationRate': 'Participation Rate',
    
    // Proposals
    'proposals.title': 'Active Proposals',
    'proposals.createNew': 'Create Proposal',
    'proposals.vote': 'Vote',
    'proposals.viewDetails': 'View Details',
    'proposals.votingEnds': 'Voting ends',
    'proposals.requestedAmount': 'Requested',
    'proposals.status.active': 'Active',
    'proposals.status.passed': 'Passed',
    'proposals.status.rejected': 'Rejected',
    'proposals.status.pending': 'Pending',
    
    // Voting
    'vote.for': 'Vote For',
    'vote.against': 'Vote Against',
    'vote.abstain': 'Abstain',
    'vote.totalVotes': 'Total Votes',
    'vote.quorum': 'Quorum',
    
    // Roles
    'role.committee': 'Committee',
    'role.student': 'Student',
    'role.observer': 'Observer',
    
    // Actions
    'action.submit': 'Submit',
    'action.cancel': 'Cancel',
    'action.confirm': 'Confirm',
    'action.viewAll': 'View All',
    
    // Wallet
    'wallet.connect': 'Connect Wallet',
    'wallet.connected': 'Wallet Connected',
    'wallet.disconnect': 'Disconnect',
    
    // Roles
    'roles.committee': 'Committee Member',
    'roles.committeeDescription': 'Create and manage proposals',
    'roles.student': 'Student',
    'roles.studentDescription': 'Vote on proposals',
    'roles.observer': 'Observer',
    'roles.observerDescription': 'View proposals and analytics',
    
    // Dashboard
    'dashboard.switchRole': 'Switch Role',
    'dashboard.connectPrompt': 'Connect Your Wallet',
    'dashboard.switchRoleDescription': 'Choose a different role to access different features',
    'dashboard.connectDescription': 'Connect your Stellar wallet and select your role',
    'dashboard.votedProposals': 'Voted Proposals',
    'dashboard.fundsAllocated': 'Funds Allocated',
    'dashboard.yourVotes': 'Your Votes',
    'dashboard.totalPassed': 'Total Passed',
    'dashboard.currentlyOpen': 'Currently Open',
    'dashboard.acrossAllProposals': 'Across All Proposals',
    'dashboard.yourImpact': 'Your Impact on Fund Allocation',
    'dashboard.fundsYouHelpedAllocate': 'Funds You Helped Allocate',
    'dashboard.youVotedOn': 'You voted on',
    'dashboard.proposalsThatPassed': 'proposals that passed and received funding',
    'dashboard.voteOnProposals': 'Vote on proposals to help decide how campus funds are allocated',
    'dashboard.yourVotesWillBeTracked': 'Your votes will be tracked here once proposals pass',
    'dashboard.noFundAllocationsYet': 'No Fund Allocations Yet',
    'dashboard.voteOnProposalsToHelp': 'Vote on proposals to help decide how campus funds are allocated',
    'dashboard.yourVotesWillBeTrackedHere': 'Your votes will be tracked here once proposals pass',
    'dashboard.yourVotingHistory': 'Your Voting History',
    'dashboard.youHaventVotedYet': "You haven't voted on any proposals yet",
    'dashboard.yourVoteContributed': 'Your vote contributed to this successful allocation',
    'dashboard.support': 'Support',
    'dashboard.allocated': 'allocated',
    
    // Store
    'store.title': 'Campus Store',
    'store.subtitle': 'Redeem your voting coins for rewards',
    'store.stellarCoins': 'Stellar Coins',
    'store.allItems': 'All Items',
    'store.merchandise': 'Merchandise',
    'store.coupons': 'Coupons',
    'store.digital': 'Digital',
    'store.howToEarnCoins': 'How to Earn Coins',
    'store.voteOnProposals': 'Vote on Proposals',
    'store.earn10CoinsPerVote': 'Earn 10 Stellar Coins per vote',
    'store.commentAndDiscuss': 'Comment & Discuss',
    'store.earn5CoinsPerComment': 'Earn 5 Stellar Coins per comment',
    'store.achievements': 'Achievements',
    'store.bonusCoinsForMilestones': 'Bonus Stellar Coins for milestones',
    'store.insufficientCoins': 'Insufficient Coins',
    'store.youNeedMoreCoins': 'You need more coins to purchase this item',
    'store.purchaseSuccessful': 'Purchase Successful!',
    'store.youvePurchased': "You've purchased",
    'store.forCoins': 'for coins',
    'store.purchaseFailed': 'Purchase Failed',
    'store.unableToCompletePurchase': 'Unable to complete the purchase',
    'store.outOfStock': 'Out of Stock',
    'store.buy': 'Buy',
    'store.discount': 'discount',
    
    // Analytics
    'analytics.title': 'Real-Time Analytics',
    'analytics.lastUpdated': 'Last Updated',
    'analytics.refreshData': 'Refresh Data',
    'analytics.liveData': 'Live Data',
    'analytics.totalProposals': 'Total Proposals',
    'analytics.activeProposals': 'Active Proposals',
    'analytics.passedProposals': 'Passed Proposals',
    'analytics.rejectedProposals': 'Rejected Proposals',
    'analytics.totalVotes': 'Total Votes',
    'analytics.participationRate': 'Participation Rate',
    'analytics.totalFunds': 'Total Funds',
    'analytics.allocatedFunds': 'Allocated Funds',
    'analytics.remainingFunds': 'Remaining Funds',
    'analytics.proposalsByCategory': 'Proposals by Category',
    'analytics.votingTrends': 'Voting Trends',
    'analytics.fundAllocation': 'Fund Allocation',
    'analytics.topCategories': 'Top Categories',
    'analytics.votesOverTime': 'Votes Over Time',
    'analytics.fundsOverTime': 'Funds Over Time',
    
    // Community
    'community.title': 'Community',
    'community.leaderboard': 'Leaderboard',
    'community.topVoters': 'Top Voters',
    'community.topProposers': 'Top Proposers',
    'community.howToVote': 'How to Vote',
    'community.connectWalletAsStudent': "Connect your Stellar wallet as a 'Student'",
    'community.browseActiveProposals': 'Browse active proposals in the "All Proposals" section',
    'community.clickVoteForAgainst': "Click 'Vote For' or 'Vote Against' to cast your vote (one vote per proposal)",
    'community.monitorVotingHistory': 'Monitor your voting history and impact on fund allocation',
    
    // Proposals
    'proposals.allProposals': 'All Proposals',
    'proposals.discussion': 'Discussion',
    'proposals.noProposalsFound': 'No proposals found',
    'proposals.tryAdjustingFilters': 'Try adjusting your filters or check back later for new proposals',
    'proposals.noCommentsYet': 'No comments yet. Be the first to comment!',
    'proposals.addComment': 'Add a comment...',
    'proposals.post': 'Post',
    'proposals.voteFor': 'Vote For',
    'proposals.voteAgainst': 'Vote Against',
    'proposals.alreadyVoted': 'Already Voted',
    'proposals.youHaveAlreadyVoted': 'You have already voted on this proposal',
    'proposals.walletNotConnected': 'Wallet Not Connected',
    'proposals.pleaseConnectWallet': 'Please connect your wallet to vote',
    'proposals.accessDenied': 'Access Denied',
    'proposals.observersCannotVote': 'Observers cannot vote on proposals',
    'proposals.voteRecorded': 'Vote Recorded!',
    'proposals.votedFor': 'Voted FOR',
    'proposals.votedAgainst': 'Voted AGAINST',
    'proposals.youEarned10Coins': 'You earned 10 Stellar Coins!',
    'proposals.voteFailed': 'Vote Failed',
    'proposals.unableToRecordVote': 'Unable to record your vote',
    'proposals.commentAdded': 'Comment Added!',
    'proposals.yourCommentPosted': 'Your comment has been posted. You earned 5 Stellar Coins!',
    'proposals.linkCopied': 'Link Copied!',
    'proposals.proposalLinkCopied': 'Proposal link has been copied to clipboard',
    'proposals.pleaseConnectWalletToComment': 'Please connect your wallet to comment',
    
    // User Switcher
    'userSwitcher.currentSession': 'Current Session',
    'userSwitcher.current': 'Current',
    
    // Notifications
    'notifications.title': 'Notifications',
    'notifications.noNotifications': 'No notifications',
    'notifications.markAllRead': 'Mark All Read',
    
    // General
    'general.loading': 'Loading...',
    'general.error': 'Error',
    'general.success': 'Success',
    'general.cancel': 'Cancel',
    'general.confirm': 'Confirm',
    'general.save': 'Save',
    'general.edit': 'Edit',
    'general.delete': 'Delete',
    'general.close': 'Close',
    'general.open': 'Open',
    'general.yes': 'Yes',
    'general.no': 'No',
    
    // Committee Dashboard
    'committee.proposalRejected': 'Proposal Rejected',
    'committee.rejectionFailed': 'Rejection Failed',
    'committee.unableToRejectProposal': 'Unable to reject proposal at this time',
    'committee.proposalExecuted': 'Proposal Executed',
    'committee.executionFailed': 'Execution Failed',
    'committee.unableToExecuteProposal': 'Unable to execute proposal at this time',
    
    // Create Proposal Dialog
    'createProposal.missingInformation': 'Missing Information',
    'createProposal.fillAllFields': 'Please fill in all required fields',
    'createProposal.proposalCreated': 'Proposal Created',
    'createProposal.describeProposal': 'Describe your proposal in detail...',
    'createProposal.endDatePlaceholder': 'Mar 30, 2025',
    'createProposal.proposerPlaceholder': 'Tech Committee',
    'createProposal.selectCategory': 'Select a category',
    
    // Proposal Filters
    'filters.searchProposals': 'Search proposals...',
    'filters.category': 'Category',
    'filters.status': 'Status',
    'filters.sortBy': 'Sort by',
    
    // Student Dashboard
    'student.voteForIfSupport': 'Vote "For" if you support the proposal, or "Against" if you don\'t.',
    'student.noProposalsFound': 'No proposals found',
    'student.tryAdjustingFilters': 'Try adjusting your filters or check back later for new proposals',
    'student.howToVote': 'How to Vote',
    'student.overview': 'Overview',
    'student.proposals': 'Proposals',
    'student.analytics': 'Analytics',
    'student.store': 'Store',
    'student.community': 'Community',
    
    // Committee Dashboard
    'committee.proposalManagement': 'Proposal Management',
    'committee.analytics': 'Analytics',
    'committee.comments': 'Comments',
    'committee.replyToComment': 'Reply to Comment',
    'committee.addReply': 'Add Reply',
    'committee.replyPlaceholder': 'Write a reply...',
    'committee.replyAdded': 'Reply Added!',
    'committee.replyPosted': 'Your reply has been posted',
    'committee.realTimeUpdates': 'Real-time Updates',
    'committee.votingActivity': 'Voting Activity',
    'committee.commentActivity': 'Comment Activity',
    'committee.recentActivity': 'Recent Activity',
    'committee.liveUpdates': 'Live Updates',
    
    // Connect Wallet Dialog
    'connectWallet.connectionFailed': 'Connection Failed',
    'connectWallet.pleaseTryAgain': 'Please try again',
    
    // Hero Component
    'hero.walletNotConnected': 'Wallet Not Connected',
    'hero.pleaseConnectWalletFirst': 'Please connect your wallet first',
    'hero.accessDenied': 'Access Denied',
    'hero.onlyCommitteeCanCreate': 'Only committee members can create proposals',
  },
  es: {
    // Header
    'header.title': 'DAO de Tesorería Campus Stellar',
    'header.connectWallet': 'Conectar Billetera',
    'header.language': 'Idioma',
    
    // Dashboard
    'dashboard.title': 'Panel de Tesorería',
    'dashboard.overview': 'Resumen',
    'dashboard.totalFunds': 'Fondos Totales de Tesorería',
    'dashboard.activeProposals': 'Propuestas Activas',
    'dashboard.totalVotes': 'Votos Totales Emitidos',
    'dashboard.participationRate': 'Tasa de Participación',
    
    // Proposals
    'proposals.title': 'Propuestas Activas',
    'proposals.createNew': 'Crear Propuesta',
    'proposals.vote': 'Votar',
    'proposals.viewDetails': 'Ver Detalles',
    'proposals.votingEnds': 'La votación termina',
    'proposals.requestedAmount': 'Solicitado',
    'proposals.status.active': 'Activa',
    'proposals.status.passed': 'Aprobada',
    'proposals.status.rejected': 'Rechazada',
    'proposals.status.pending': 'Pendiente',
    
    // Voting
    'vote.for': 'Votar a Favor',
    'vote.against': 'Votar en Contra',
    'vote.abstain': 'Abstenerse',
    'vote.totalVotes': 'Votos Totales',
    'vote.quorum': 'Quórum',
    
    // Roles
    'role.committee': 'Comité',
    'role.student': 'Estudiante',
    'role.observer': 'Observador',
    
    // Actions
    'action.submit': 'Enviar',
    'action.cancel': 'Cancelar',
    'action.confirm': 'Confirmar',
    'action.viewAll': 'Ver Todo',
    
    // Wallet
    'wallet.connect': 'Conectar Billetera',
    'wallet.connected': 'Billetera Conectada',
    'wallet.disconnect': 'Desconectar',
    
    // Roles
    'roles.committee': 'Miembro del Comité',
    'roles.committeeDescription': 'Crear y gestionar propuestas',
    'roles.student': 'Estudiante',
    'roles.studentDescription': 'Votar en propuestas',
    'roles.observer': 'Observador',
    'roles.observerDescription': 'Ver propuestas y análisis',
    
    // Dashboard
    'dashboard.switchRole': 'Cambiar Rol',
    'dashboard.connectPrompt': 'Conectar tu Billetera',
    'dashboard.switchRoleDescription': 'Elige un rol diferente para acceder a diferentes funciones',
    'dashboard.connectDescription': 'Conecta tu billetera Stellar y selecciona tu rol',
    'dashboard.votedProposals': 'Propuestas Votadas',
    'dashboard.fundsAllocated': 'Fondos Asignados',
    'dashboard.yourVotes': 'Tus Votos',
    'dashboard.totalPassed': 'Total Aprobadas',
    'dashboard.currentlyOpen': 'Actualmente Abiertas',
    'dashboard.acrossAllProposals': 'En Todas las Propuestas',
    'dashboard.yourImpact': 'Tu Impacto en la Asignación de Fondos',
    'dashboard.fundsYouHelpedAllocate': 'Fondos que Ayudaste a Asignar',
    'dashboard.youVotedOn': 'Votaste en',
    'dashboard.proposalsThatPassed': 'propuestas que pasaron y recibieron financiación',
    'dashboard.voteOnProposals': 'Vota en propuestas para ayudar a decidir cómo se asignan los fondos del campus',
    'dashboard.yourVotesWillBeTracked': 'Tus votos serán rastreados aquí una vez que las propuestas pasen',
    'dashboard.noFundAllocationsYet': 'Aún No Hay Asignaciones de Fondos',
    'dashboard.voteOnProposalsToHelp': 'Vota en propuestas para ayudar a decidir cómo se asignan los fondos del campus',
    'dashboard.yourVotesWillBeTrackedHere': 'Tus votos serán rastreados aquí una vez que las propuestas pasen',
    'dashboard.yourVotingHistory': 'Tu Historial de Votación',
    'dashboard.youHaventVotedYet': 'Aún no has votado en ninguna propuesta',
    'dashboard.yourVoteContributed': 'Tu voto contribuyó a esta asignación exitosa',
    'dashboard.support': 'Apoyo',
    'dashboard.allocated': 'asignado',
    
    // Store
    'store.title': 'Tienda del Campus',
    'store.subtitle': 'Canjea tus monedas de votación por recompensas',
    'store.stellarCoins': 'Monedas Stellar',
    'store.allItems': 'Todos los Artículos',
    'store.merchandise': 'Mercancía',
    'store.coupons': 'Cupones',
    'store.digital': 'Digital',
    'store.howToEarnCoins': 'Cómo Ganar Monedas',
    'store.voteOnProposals': 'Votar en Propuestas',
    'store.earn10CoinsPerVote': 'Gana 10 Monedas Stellar por voto',
    'store.commentAndDiscuss': 'Comentar y Discutir',
    'store.earn5CoinsPerComment': 'Gana 5 Monedas Stellar por comentario',
    'store.achievements': 'Logros',
    'store.bonusCoinsForMilestones': 'Monedas Stellar extra por hitos',
    'store.insufficientCoins': 'Monedas Insuficientes',
    'store.youNeedMoreCoins': 'Necesitas más monedas para comprar este artículo',
    'store.purchaseSuccessful': '¡Compra Exitosa!',
    'store.youvePurchased': 'Has comprado',
    'store.forCoins': 'por monedas',
    'store.purchaseFailed': 'Compra Fallida',
    'store.unableToCompletePurchase': 'No se pudo completar la compra',
    'store.outOfStock': 'Agotado',
    'store.buy': 'Comprar',
    'store.discount': 'descuento',
    
    // Analytics
    'analytics.title': 'Análisis en Tiempo Real',
    'analytics.lastUpdated': 'Última Actualización',
    'analytics.refreshData': 'Actualizar Datos',
    'analytics.liveData': 'Datos en Vivo',
    'analytics.totalProposals': 'Total de Propuestas',
    'analytics.activeProposals': 'Propuestas Activas',
    'analytics.passedProposals': 'Propuestas Aprobadas',
    'analytics.rejectedProposals': 'Propuestas Rechazadas',
    'analytics.totalVotes': 'Total de Votos',
    'analytics.participationRate': 'Tasa de Participación',
    'analytics.totalFunds': 'Fondos Totales',
    'analytics.allocatedFunds': 'Fondos Asignados',
    'analytics.remainingFunds': 'Fondos Restantes',
    'analytics.proposalsByCategory': 'Propuestas por Categoría',
    'analytics.votingTrends': 'Tendencias de Votación',
    'analytics.fundAllocation': 'Asignación de Fondos',
    'analytics.topCategories': 'Categorías Principales',
    'analytics.votesOverTime': 'Votos a lo Largo del Tiempo',
    'analytics.fundsOverTime': 'Fondos a lo Largo del Tiempo',
    
    // Community
    'community.title': 'Comunidad',
    'community.leaderboard': 'Tabla de Clasificación',
    'community.topVoters': 'Mejores Votantes',
    'community.topProposers': 'Mejores Proponentes',
    'community.howToVote': 'Cómo Votar',
    'community.connectWalletAsStudent': "Conecta tu billetera Stellar como 'Estudiante'",
    'community.browseActiveProposals': 'Navega por las propuestas activas en la sección "Todas las Propuestas"',
    'community.clickVoteForAgainst': "Haz clic en 'Votar a Favor' o 'Votar en Contra' para emitir tu voto (un voto por propuesta)",
    'community.monitorVotingHistory': 'Monitorea tu historial de votación e impacto en la asignación de fondos',
    
    // Proposals
    'proposals.allProposals': 'Todas las Propuestas',
    'proposals.discussion': 'Discusión',
    'proposals.noProposalsFound': 'No se encontraron propuestas',
    'proposals.tryAdjustingFilters': 'Intenta ajustar tus filtros o vuelve más tarde para nuevas propuestas',
    'proposals.noCommentsYet': 'Aún no hay comentarios. ¡Sé el primero en comentar!',
    'proposals.addComment': 'Agregar un comentario...',
    'proposals.post': 'Publicar',
    'proposals.voteFor': 'Votar a Favor',
    'proposals.voteAgainst': 'Votar en Contra',
    'proposals.alreadyVoted': 'Ya Votado',
    'proposals.youHaveAlreadyVoted': 'Ya has votado en esta propuesta',
    'proposals.walletNotConnected': 'Billetera No Conectada',
    'proposals.pleaseConnectWallet': 'Por favor conecta tu billetera para votar',
    'proposals.accessDenied': 'Acceso Denegado',
    'proposals.observersCannotVote': 'Los observadores no pueden votar en propuestas',
    'proposals.voteRecorded': '¡Voto Registrado!',
    'proposals.votedFor': 'Votado A FAVOR',
    'proposals.votedAgainst': 'Votado EN CONTRA',
    'proposals.youEarned10Coins': '¡Ganaste 10 Monedas Stellar!',
    'proposals.voteFailed': 'Voto Fallido',
    'proposals.unableToRecordVote': 'No se pudo registrar tu voto',
    'proposals.commentAdded': '¡Comentario Agregado!',
    'proposals.yourCommentPosted': 'Tu comentario ha sido publicado. ¡Ganaste 5 Monedas Stellar!',
    'proposals.linkCopied': '¡Enlace Copiado!',
    'proposals.proposalLinkCopied': 'El enlace de la propuesta ha sido copiado al portapapeles',
    'proposals.pleaseConnectWalletToComment': 'Por favor conecta tu billetera para comentar',
    
    // User Switcher
    'userSwitcher.currentSession': 'Sesión Actual',
    'userSwitcher.current': 'Actual',
    
    // Notifications
    'notifications.title': 'Notificaciones',
    'notifications.noNotifications': 'Sin notificaciones',
    'notifications.markAllRead': 'Marcar Todo como Leído',
    
    // General
    'general.loading': 'Cargando...',
    'general.error': 'Error',
    'general.success': 'Éxito',
    'general.cancel': 'Cancelar',
    'general.confirm': 'Confirmar',
    'general.save': 'Guardar',
    'general.edit': 'Editar',
    'general.delete': 'Eliminar',
    'general.close': 'Cerrar',
    'general.open': 'Abrir',
    'general.yes': 'Sí',
    'general.no': 'No',
    
    // Committee Dashboard
    'committee.proposalRejected': 'Propuesta Rechazada',
    'committee.rejectionFailed': 'Rechazo Fallido',
    'committee.unableToRejectProposal': 'No se pudo rechazar la propuesta en este momento',
    'committee.proposalExecuted': 'Propuesta Ejecutada',
    'committee.executionFailed': 'Ejecución Fallida',
    'committee.unableToExecuteProposal': 'No se pudo ejecutar la propuesta en este momento',
    
    // Create Proposal Dialog
    'createProposal.missingInformation': 'Información Faltante',
    'createProposal.fillAllFields': 'Por favor completa todos los campos requeridos',
    'createProposal.proposalCreated': 'Propuesta Creada',
    'createProposal.describeProposal': 'Describe tu propuesta en detalle...',
    'createProposal.endDatePlaceholder': '30 Mar, 2025',
    'createProposal.proposerPlaceholder': 'Comité Técnico',
    'createProposal.selectCategory': 'Selecciona una categoría',
    
    // Proposal Filters
    'filters.searchProposals': 'Buscar propuestas...',
    'filters.category': 'Categoría',
    'filters.status': 'Estado',
    'filters.sortBy': 'Ordenar por',
    
    // Student Dashboard
    'student.voteForIfSupport': 'Vota "A Favor" si apoyas la propuesta, o "En Contra" si no.',
    'student.noProposalsFound': 'No se encontraron propuestas',
    'student.tryAdjustingFilters': 'Intenta ajustar tus filtros o vuelve más tarde para nuevas propuestas',
    'student.howToVote': 'Cómo Votar',
    'student.overview': 'Resumen',
    'student.proposals': 'Propuestas',
    'student.analytics': 'Análisis',
    'student.store': 'Tienda',
    'student.community': 'Comunidad',
    
    // Committee Dashboard
    'committee.proposalManagement': 'Gestión de Propuestas',
    'committee.analytics': 'Análisis',
    'committee.comments': 'Comentarios',
    'committee.replyToComment': 'Responder al Comentario',
    'committee.addReply': 'Agregar Respuesta',
    'committee.replyPlaceholder': 'Escribe una respuesta...',
    'committee.replyAdded': '¡Respuesta Agregada!',
    'committee.replyPosted': 'Tu respuesta ha sido publicada',
    'committee.realTimeUpdates': 'Actualizaciones en Tiempo Real',
    'committee.votingActivity': 'Actividad de Votación',
    'committee.commentActivity': 'Actividad de Comentarios',
    'committee.recentActivity': 'Actividad Reciente',
    'committee.liveUpdates': 'Actualizaciones en Vivo',
    
    // Connect Wallet Dialog
    'connectWallet.connectionFailed': 'Conexión Fallida',
    'connectWallet.pleaseTryAgain': 'Por favor intenta de nuevo',
    
    // Hero Component
    'hero.walletNotConnected': 'Billetera No Conectada',
    'hero.pleaseConnectWalletFirst': 'Por favor conecta tu billetera primero',
    'hero.accessDenied': 'Acceso Denegado',
    'hero.onlyCommitteeCanCreate': 'Solo los miembros del comité pueden crear propuestas',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'es')) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Save language to localStorage
    localStorage.setItem('language', language);
  }, [language]);

  const t = useCallback((key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
