import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard) },

      // ===== ASSIDUIDADE =====
      { path: 'attendance/time', loadComponent: () => import('./pages/attendance/time-entry/time-entry').then(m => m.TimeEntry) },
      { path: 'attendance/exit', loadComponent: () => import('./pages/attendance/time-exit/time-exit').then(m => m.TimeExit) },
      { path: 'attendance/intervals', loadComponent: () => import('./pages/attendance/time-intervals/time-intervals').then(m => m.TimeIntervals) },
      { path: 'attendance/time-history', loadComponent: () => import('./pages/attendance/time-history/time-history').then(m => m.TimeHistory) },
      { path: 'attendance/schedules', loadComponent: () => import('./pages/attendance/schedules/schedules').then(m => m.Schedules) },
      { path: 'attendance/time-mirror', loadComponent: () => import('./pages/attendance/time-mirror/time-mirror').then(m => m.TimeMirror) },
      { path: 'attendance/time-correction', loadComponent: () => import('./pages/attendance/time-correction/time-correction').then(m => m.TimeCorrection) },

      { path: 'attendance/my-faults', loadComponent: () => import('./pages/attendance/my-faults/my-faults').then(m => m.MyFaults) },
      { path: 'attendance/justify-fault', loadComponent: () => import('./pages/attendance/justify-fault/justify-fault').then(m => m.JustifyFault) },
      { path: 'attendance/attach-fault-proof', loadComponent: () => import('./pages/attendance/attach-fault-proof/attach-fault-proof').then(m => m.AttachFaultProof) },
      { path: 'attendance/faults-history', loadComponent: () => import('./pages/attendance/faults-history/faults-history').then(m => m.FaultsHistory) },

      { path: 'attendance/request-absence', loadComponent: () => import('./pages/attendance/request-absence/request-absence').then(m => m.RequestAbsence) },
      { path: 'attendance/my-absences', loadComponent: () => import('./pages/attendance/my-absences/my-absences').then(m => m.MyAbsences) },
      { path: 'attendance/attach-absence-proof', loadComponent: () => import('./pages/attendance/attach-absence-proof/attach-absence-proof').then(m => m.AttachAbsenceProof) },
      { path: 'attendance/absences-history', loadComponent: () => import('./pages/attendance/absences-history/absences-history').then(m => m.AbsencesHistory) },

      { path: 'attendance/my-overtime', loadComponent: () => import('./pages/attendance/my-overtime/my-overtime').then(m => m.MyOvertime) },
      { path: 'attendance/request-overtime', loadComponent: () => import('./pages/attendance/request-overtime/request-overtime').then(m => m.RequestOvertime) },
      { path: 'attendance/overtime-history', loadComponent: () => import('./pages/attendance/overtime-history/overtime-history').then(m => m.OvertimeHistory) },

      { path: 'attendance/bank-balance', loadComponent: () => import('./pages/attendance/bank-balance/bank-balance').then(m => m.BankBalance) },
      { path: 'attendance/bank-movements', loadComponent: () => import('./pages/attendance/bank-movements/bank-movements').then(m => m.BankMovements) },
      { path: 'attendance/bank-compensations', loadComponent: () => import('./pages/attendance/bank-compensations/bank-compensations').then(m => m.BankCompensations) },

      { path: 'attendance/calendar', loadComponent: () => import('./pages/attendance/attendance-calendar/attendance-calendar').then(m => m.AttendanceCalendar) },
      { path: 'attendance/history', loadComponent: () => import('./pages/attendance/attendance-history/attendance-history').then(m => m.AttendanceHistory) },

      // ===== PERFIL =====
      { path: 'profile', loadComponent: () => import('./pages/my-profile/my-profile').then(m => m.MyProfile) },
      { path: 'profile/personal', loadComponent: () => import('./pages/profile/personal/personal').then(m => m.ProfilePersonal) },
      { path: 'profile/professional', loadComponent: () => import('./pages/profile/professional/professional').then(m => m.ProfileProfessional) },
      { path: 'profile/bank', loadComponent: () => import('./pages/profile/bank/bank').then(m => m.ProfileBank) },
      { path: 'profile/dependents', loadComponent: () => import('./pages/profile/dependents/dependents').then(m => m.ProfileDependents) },
      { path: 'profile/contacts', loadComponent: () => import('./pages/profile/contacts/contacts').then(m => m.ProfileContacts) },
      { path: 'profile/emergency', loadComponent: () => import('./pages/profile/emergency/emergency').then(m => m.ProfileEmergency) },
      { path: 'profile/history', loadComponent: () => import('./pages/profile/history/history').then(m => m.ProfileHistory) },
      { path: 'profile/edit', loadComponent: () => import('./pages/profile/edit/edit').then(m => m.ProfileEdit) },

      // ===== FÉRIAS =====
      { path: 'vacation/request', loadComponent: () => import('./pages/vacation-request/vacation-request').then(m => m.VacationRequest) },
      { path: 'vacation/calendar', loadComponent: () => import('./pages/vacation-calendar/vacation-calendar').then(m => m.VacationCalendar) },
      { path: 'vacation/team', loadComponent: () => import('./pages/team-vacations/team-vacations').then(m => m.TeamVacations) },
      { path: 'vacation/approvals', loadComponent: () => import('./pages/vacation-approvals/vacation-approvals').then(m => m.VacationApprovals) },
      { path: 'vacation/absence', loadComponent: () => import('./pages/vacation-absence/vacation-absence').then(m => m.VacationAbsence) },
      { path: 'vacation/mine', loadComponent: () => import('./pages/vacation/mine/mine').then(m => m.VacationMine) },
      { path: 'vacation/balance', loadComponent: () => import('./pages/vacation/balance/balance').then(m => m.VacationBalance) },
      { path: 'vacation/cancel', loadComponent: () => import('./pages/vacation/cancel/cancel').then(m => m.VacationCancel) },
      { path: 'vacation/edit', loadComponent: () => import('./pages/vacation/edit/edit').then(m => m.VacationEdit) },
      { path: 'vacation/holidays', loadComponent: () => import('./pages/vacation/holidays/holidays').then(m => m.VacationHolidays) },

      // ===== FORMAÇÃO =====
      { path: 'training/catalog', loadComponent: () => import('./pages/training-catalog/training-catalog').then(m => m.TrainingCatalog) },
      { path: 'training/completed', loadComponent: () => import('./pages/training-completed/training-completed').then(m => m.TrainingCompleted) },
      { path: 'training/in-progress', loadComponent: () => import('./pages/training-in-progress/training-in-progress').then(m => m.TrainingInProgress) },
      { path: 'training/mine', loadComponent: () => import('./pages/training/mine/mine').then(m => m.TrainingMine) },
      { path: 'training/development-plan', loadComponent: () => import('./pages/training/development-plan/development-plan').then(m => m.TrainingDevelopmentPlan) },
      { path: 'training/enroll/:courseId', loadComponent: () => import('./pages/training/enroll/enroll').then(m => m.TrainingEnroll) },
      { path: 'training/goal/new', loadComponent: () => import('./pages/training/goal-form/goal-form').then(m => m.TrainingGoalForm) },
      { path: 'training/goal/:id/edit', loadComponent: () => import('./pages/training/goal-form/goal-form').then(m => m.TrainingGoalForm) },
      { path: 'training/current', loadComponent: () => import('./pages/training/current/current').then(m => m.TrainingCurrent) },

      // ===== AVALIAÇÕES =====
      { path: 'evaluations', loadComponent: () => import('./pages/performance-evaluations/performance-evaluations').then(m => m.PerformanceEvaluations) },
      { path: 'evaluations/objectives', loadComponent: () => import('./pages/evaluations/objectives/objectives').then(m => m.EvaluationsObjectives) },
      { path: 'evaluations/performance', loadComponent: () => import('./pages/evaluations/performance/performance').then(m => m.EvaluationsPerformance) },
      { path: 'evaluations/self', loadComponent: () => import('./pages/evaluations/self/self').then(m => m.EvaluationsSelf) },
      { path: 'evaluations/manager', loadComponent: () => import('./pages/evaluations/manager/manager').then(m => m.EvaluationsManager) },
      { path: 'evaluations/feedback', loadComponent: () => import('./pages/evaluations/feedback/feedback').then(m => m.EvaluationsFeedback) },
      { path: 'evaluations/history', loadComponent: () => import('./pages/evaluations/history/history').then(m => m.EvaluationsHistory) },
      { path: 'evaluations/competences', loadComponent: () => import('./pages/evaluations/competences/competences').then(m => m.EvaluationsCompetences) },
      { path: 'evaluations/goals', loadComponent: () => import('./pages/evaluations/goals/goals').then(m => m.EvaluationsGoals) },
      { path: 'evaluations/development-plan', loadComponent: () => import('./pages/evaluations/development-plan/development-plan').then(m => m.EvaluationsDevelopmentPlan) },

      // ===== CARREIRA =====
      { path: 'career', loadComponent: () => import('./pages/career-progressions/career-progressions').then(m => m.CareerProgressions) },
      { path: 'career/promotions', loadComponent: () => import('./pages/career/promotions/promotions').then(m => m.CareerPromotions) },
      { path: 'career/progressions', loadComponent: () => import('./pages/career/progressions/progressions').then(m => m.CareerProgressions) },
      { path: 'career/current-role', loadComponent: () => import('./pages/career/current-role/current-role').then(m => m.CareerCurrentRole) },
      { path: 'career/role-history', loadComponent: () => import('./pages/career/role-history/role-history').then(m => m.CareerRoleHistory) },
      { path: 'career/salary-evolution', loadComponent: () => import('./pages/career/salary-evolution/salary-evolution').then(m => m.CareerSalaryEvolution) },
      { path: 'career/level-changes', loadComponent: () => import('./pages/career/level-changes/level-changes').then(m => m.CareerLevelChanges) },
      { path: 'career/required-competences', loadComponent: () => import('./pages/career/required-competences/required-competences').then(m => m.CareerRequiredCompetences) },
      { path: 'career/plan', loadComponent: () => import('./pages/career/plan/plan').then(m => m.CareerPlan) },
      { path: 'career/internal-vacancies', loadComponent: () => import('./pages/career/internal-vacancies/internal-vacancies').then(m => m.CareerInternalVacancies) },

      // ===== PAGAMENTOS =====
      { path: 'payments/salary', loadComponent: () => import('./pages/salary-payroll/salary-payroll').then(m => m.SalaryPayroll) },
      { path: 'payments/advances', loadComponent: () => import('./pages/salary-advances/salary-advances').then(m => m.SalaryAdvances) },
      { path: 'payments/bonuses', loadComponent: () => import('./pages/bonuses/bonuses').then(m => m.Bonuses) },
      { path: 'payments/receipts', loadComponent: () => import('./pages/payments/receipts/receipts').then(m => m.PaymentsReceipts) },
      { path: 'payments/reimbursements', loadComponent: () => import('./pages/payments/reimbursements/reimbursements').then(m => m.PaymentsReimbursements) },
      { path: 'payments/history', loadComponent: () => import('./pages/payments/history/history').then(m => m.PaymentsHistory) },
      { path: 'payments/advances/request', loadComponent: () => import('./pages/payments/advances/request/request').then(m => m.PaymentsAdvancesRequest) },
      { path: 'payments/advances/history', loadComponent: () => import('./pages/payments/advances/history/history').then(m => m.PaymentsAdvancesHistory) },
      { path: 'payments/advances/pending', loadComponent: () => import('./pages/payments/advances/pending/pending').then(m => m.PaymentsAdvancesPending) },
      { path: 'payments/advances/approved', loadComponent: () => import('./pages/payments/advances/approved/approved').then(m => m.PaymentsAdvancesApproved) },
      { path: 'payments/advances/rejected', loadComponent: () => import('./pages/payments/advances/rejected/rejected').then(m => m.PaymentsAdvancesRejected) },
      { path: 'payments/bonuses/bonus', loadComponent: () => import('./pages/payments/bonuses/bonus/bonus').then(m => m.PaymentsBonusesBonus) },
      { path: 'payments/bonuses/awards', loadComponent: () => import('./pages/payments/bonuses/awards/awards').then(m => m.PaymentsBonusesAwards) },
      { path: 'payments/bonuses/commissions', loadComponent: () => import('./pages/payments/bonuses/commissions/commissions').then(m => m.PaymentsBonusesCommissions) },
      { path: 'payments/bonuses/history', loadComponent: () => import('./pages/payments/bonuses/history/history').then(m => m.PaymentsBonusesHistory) },
      { path: 'payments/receipts/monthly', loadComponent: () => import('./pages/payments/receipts/monthly/monthly').then(m => m.PaymentsReceiptsMonthly) },
      { path: 'payments/receipts/history', loadComponent: () => import('./pages/payments/receipts/history/history').then(m => m.PaymentsReceiptsHistory) },
      { path: 'payments/current-salary', loadComponent: () => import('./pages/payments/current-salary/current-salary').then(m => m.PaymentsCurrentSalary) },
      { path: 'payments/gross-salary', loadComponent: () => import('./pages/payments/gross-salary/gross-salary').then(m => m.PaymentsGrossSalary) },
      { path: 'payments/net-salary', loadComponent: () => import('./pages/payments/net-salary/net-salary').then(m => m.PaymentsNetSalary) },
      { path: 'payments/deductions', loadComponent: () => import('./pages/payments/deductions/deductions').then(m => m.PaymentsDeductions) },
      { path: 'payments/taxes', loadComponent: () => import('./pages/payments/taxes/taxes').then(m => m.PaymentsTaxes) },
      { path: 'payments/subsidies', loadComponent: () => import('./pages/payments/subsidies/subsidies').then(m => m.PaymentsSubsidies) },
      { path: 'payments/salary-history', loadComponent: () => import('./pages/payments/salary-history/salary-history').then(m => m.PaymentsSalaryHistory) },

      // ===== BENEFÍCIOS =====
      { path: 'benefits', loadComponent: () => import('./pages/benefits/benefits').then(m => m.Benefits) },
      { path: 'benefits/mine', loadComponent: () => import('./pages/benefits/mine/mine').then(m => m.BenefitsMine) },
      { path: 'benefits/available', loadComponent: () => import('./pages/benefits/available/available').then(m => m.BenefitsAvailable) },
      { path: 'benefits/history', loadComponent: () => import('./pages/benefits/history/history').then(m => m.BenefitsHistory) },
      { path: 'benefits/health-insurance', loadComponent: () => import('./pages/benefits/health-insurance/health-insurance').then(m => m.BenefitsHealthInsurance) },
      { path: 'benefits/life-insurance', loadComponent: () => import('./pages/benefits/life-insurance/life-insurance').then(m => m.BenefitsLifeInsurance) },
      { path: 'benefits/meal-allowance', loadComponent: () => import('./pages/benefits/meal-allowance/meal-allowance').then(m => m.BenefitsMealAllowance) },
      { path: 'benefits/transport-allowance', loadComponent: () => import('./pages/benefits/transport-allowance/transport-allowance').then(m => m.BenefitsTransportAllowance) },

      // ===== PEDIDOS =====
      { path: 'requests', loadComponent: () => import('./pages/hr-requests/hr-requests').then(m => m.HrRequests) },
      { path: 'requests/new', loadComponent: () => import('./pages/requests/new/new').then(m => m.RequestsNew) },
      { path: 'requests/ongoing', loadComponent: () => import('./pages/requests/ongoing/ongoing').then(m => m.RequestsOngoing) },
      { path: 'requests/pending', loadComponent: () => import('./pages/requests/pending/pending').then(m => m.RequestsPending) },
      { path: 'requests/history', loadComponent: () => import('./pages/requests/history/history').then(m => m.RequestsHistory) },
      { path: 'requests/completed', loadComponent: () => import('./pages/requests/completed/completed').then(m => m.RequestsCompleted) },
      { path: 'requests/rh', loadComponent: () => import('./pages/requests/rh/rh').then(m => m.RequestsRH) },
      { path: 'requests/documents', loadComponent: () => import('./pages/requests/documents/documents').then(m => m.RequestsDocuments) },
      { path: 'requests/administrative', loadComponent: () => import('./pages/requests/administrative/administrative').then(m => m.RequestsAdministrative) },

      // ===== DOCUMENTOS =====
      { path: 'documents', loadComponent: () => import('./pages/documents/documents').then(m => m.Documents) },
      { path: 'documents/personal', loadComponent: () => import('./pages/documents/personal/personal').then(m => m.DocumentsPersonal) },
      { path: 'documents/declarations', loadComponent: () => import('./pages/documents/declarations/declarations').then(m => m.DocumentsDeclarations) },
      { path: 'documents/certificates', loadComponent: () => import('./pages/documents/certificates/certificates').then(m => m.DocumentsCertificates) },
      { path: 'documents/contracts', loadComponent: () => import('./pages/documents/contracts/contracts').then(m => m.DocumentsContracts) },
      { path: 'documents/policies', loadComponent: () => import('./pages/documents/policies/policies').then(m => m.DocumentsPolicies) },
      { path: 'documents/regulations', loadComponent: () => import('./pages/documents/regulations/regulations').then(m => m.DocumentsRegulations) },
      { path: 'documents/signature', loadComponent: () => import('./pages/documents/signature/signature').then(m => m.DocumentsSignature) },
      { path: 'documents/upload', loadComponent: () => import('./pages/documents/upload/upload').then(m => m.DocumentsUpload) },
      { path: 'documents/pending', loadComponent: () => import('./pages/documents/pending/pending').then(m => m.DocumentsPending) },
      { path: 'documents/expired', loadComponent: () => import('./pages/documents/expired/expired').then(m => m.DocumentsExpired) },

      // ===== ATENDIMENTO =====
      { path: 'helpdesk', loadComponent: () => import('./pages/helpdesk/helpdesk').then(m => m.Helpdesk) },
      { path: 'helpdesk/new', loadComponent: () => import('./pages/helpdesk/new/new').then(m => m.HelpdeskNew) },
      { path: 'helpdesk/mine', loadComponent: () => import('./pages/helpdesk/mine/mine').then(m => m.HelpdeskMine) },
      { path: 'helpdesk/history', loadComponent: () => import('./pages/helpdesk/history/history').then(m => m.HelpdeskHistory) },

      // ===== JURÍDICO =====
      { path: 'legal/disciplinary', loadComponent: () => import('./pages/disciplinary-proceedings/disciplinary-proceedings').then(m => m.DisciplinaryProceedings) },
      { path: 'legal/disciplinary-active', loadComponent: () => import('./pages/legal/disciplinary-active/disciplinary-active').then(m => m.LegalDisciplinaryActive) },
      { path: 'legal/disciplinary-history', loadComponent: () => import('./pages/legal/disciplinary-history/disciplinary-history').then(m => m.LegalDisciplinaryHistory) },
      { path: 'legal/disciplinary-notifications', loadComponent: () => import('./pages/legal/disciplinary-notifications/disciplinary-notifications').then(m => m.LegalDisciplinaryNotifications) },

      // ===== COMUNICAÇÃO =====
      { path: 'communication', loadComponent: () => import('./pages/communication/communication').then(m => m.Communication) },
      { path: 'communication/announcements', loadComponent: () => import('./pages/communication/announcements/announcements').then(m => m.CommunicationAnnouncements) },
      { path: 'communication/news-list', loadComponent: () => import('./pages/communication/news-list/news-list').then(m => m.CommunicationNewsList) },
      { path: 'communication/events', loadComponent: () => import('./pages/communication/events/events').then(m => m.CommunicationEvents) },
      { path: 'communication/ads', loadComponent: () => import('./pages/communication/ads/ads').then(m => m.CommunicationAds) },

      // ===== EQUIPA E ORGANIZAÇÃO =====
      { path: 'my-team', loadComponent: () => import('./pages/my-team/my-team').then(m => m.MyTeam) },
      { path: 'organogram', loadComponent: () => import('./pages/organogram/organogram').then(m => m.Organogram) },

      // ===== OUTROS =====
      { path: 'notifications', loadComponent: () => import('./pages/notifications/notifications').then(m => m.Notifications) },
      { path: 'employee-directory', loadComponent: () => import('./pages/employee-directory/employee-directory').then(m => m.EmployeeDirectory) },
      { path: 'employee-directory', loadComponent: () => import('./pages/employee-directory/employee-directory').then(m => m.EmployeeDirectory) },
    ],
  },
];




