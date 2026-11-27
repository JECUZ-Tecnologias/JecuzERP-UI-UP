import { Routes } from '@angular/router';
import { Layout } from './admin/layout/layout';
import { Dashboard } from './admin/dashboard/dashboard';
import { authGuard } from '../../core/guards/auth.guard';
import { ManagementEmployees } from './admin/management-employees/management-employees';
import { employeeResolver } from './admin/management-employees/employee-profile/resolvers/employee.resolver';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'gestao/colaboradores', component: ManagementEmployees },
      {
        path: 'colaboradores/criar',
        loadComponent: () =>
          import('./admin/management-employees/employee/employee-wizard/employee-wizard').then(
            (c) => c.EmployeeWizard,
          ),
      },
      {
        path: 'colaboradores/perfil/:id',
        loadComponent: () =>
          import('./admin/management-employees/employee-profile/employee-profile').then(
            (c) => c.EmployeeProfile,
          ),
        resolve: { employeeData: employeeResolver },
      },
      {
        path: 'processamento',
        loadComponent: () =>
          import('./admin/processing-management/processing-management').then(
            (c) => c.ProcessingManagement,
          ),
      },
      {
        path: 'processamento/agendar',
        loadComponent: () =>
          import('./admin/processing-management/schedule-processing/schedule-processing').then(
            (c) => c.ScheduleProcessing,
          ),
      },
      {
        path: 'assiduidade',
        loadComponent: () =>
          import('./admin/payroll-attendance/payroll-attendance').then(
            (m) => m.PayrollAttendance,
          ),
      },
      {
        path: 'assiduidade/criar',
        loadComponent: () =>
          import('./admin/payroll-attendance/create-payroll-attendance/create-payroll-attendance').then(
            (m) => m.CreatePayrollAttendance,
          ),
      },
      {
        path: 'folha/pagamento',
        loadChildren: () =>
          import('./admin/payroll/payroll.routes').then((m) => m.routes),
      },
      {
        path: 'ferias',
        loadComponent: () =>
          import('./admin/vacation/vacation').then((c) => c.Vacation),
      },
      {
        path: 'ferias/criar',
        loadComponent: () =>
          import('./admin/vacation/create-vacation/create-vacation').then(
            (c) => c.CreateVacation,
          ),
      },
      {
        path: 'ferias/editar/:id',
        loadComponent: () =>
          import('./admin/vacation/create-vacation/create-vacation').then(
            (c) => c.CreateVacation,
          ),
      },
      {
        path: 'horas-extraordinarias',
        loadComponent: () =>
          import('./admin/overtime/overtime').then((c) => c.Overtime),
      },
      {
        path: 'horas-extraordinarias/criar',
        loadComponent: () =>
          import('./admin/overtime/create-overtime/create-overtime').then(
            (c) => c.CreateOvertime,
          ),
      },
      {
        path: 'horas-extraordinarias/editar/:id',
        loadComponent: () =>
          import('./admin/overtime/create-overtime/create-overtime').then(
            (c) => c.CreateOvertime,
          ),
      },
      {
        path: 'bonus',
        loadComponent: () => import('./admin/bonus/bonus').then((c) => c.Bonus),
      },
      {
        path: 'bonus/criar',
        loadComponent: () =>
          import('./admin/bonus/create-bonus/create-bonus').then(
            (c) => c.CreateBonus,
          ),
      },
      {
        path: 'bonus/editar/:id',
        loadComponent: () =>
          import('./admin/bonus/create-bonus/create-bonus').then(
            (c) => c.CreateBonus,
          ),
      },
      {
        path: 'incentivos',
        loadComponent: () =>
          import('./admin/incentive/incentive').then((c) => c.Incentive),
      },
      {
        path: 'incentivos/criar',
        loadComponent: () =>
          import('./admin/incentive/create-incentive/create-incentive').then(
            (c) => c.CreateIncentive,
          ),
      },
      {
        path: 'incentivos/editar/:id',
        loadComponent: () =>
          import('./admin/incentive/create-incentive/create-incentive').then(
            (c) => c.CreateIncentive,
          ),
      },
      {
        path: 'justificacoes-ausencia',
        loadComponent: () =>
          import('./admin/absence-justification/absence-justification').then(
            (c) => c.AbsenceJustification,
          ),
      },
      {
        path: 'justificacoes-ausencia/criar',
        loadComponent: () =>
          import('./admin/absence-justification/create-absence-justification/create-absence-justification').then(
            (c) => c.CreateAbsenceJustification,
          ),
      },
      {
        path: 'justificacoes-ausencia/editar/:id',
        loadComponent: () =>
          import('./admin/absence-justification/create-absence-justification/create-absence-justification').then(
            (c) => c.CreateAbsenceJustification,
          ),
      },
      {
        path: 'configuracoes',
        loadComponent: () =>
          import('./admin/settings/settings').then((c) => c.Settings),
        children: [
          { path: '', redirectTo: 'estrutura-organica', pathMatch: 'full' },

          {
            path: 'estrutura-organica',
            loadComponent: () =>
              import('./admin/settings/organic-structure-list/organic-structure-list').then(
                (c) => c.OrganicStructureList,
              ),
          },
          {
            path: 'estrutura-organica/criar',
            loadComponent: () =>
              import('./admin/settings/organic-structure-form/organic-structure-form').then(
                (c) => c.OrganicStructureForm,
              ),
          },
          {
            path: 'estrutura-organica/editar/:id',
            loadComponent: () =>
              import('./admin/settings/organic-structure-form/organic-structure-form').then(
                (c) => c.OrganicStructureForm,
              ),
          },
          {
            path: 'categorias',
            loadComponent: () =>
              import('./admin/settings/support-tables/categories/categories').then(
                (c) => c.Categories,
              ),
          },
          {
            path: 'categorias/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/categories/create-category/create-category').then(
                (c) => c.CreateCategory,
              ),
          },
          {
            path: 'categorias/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/categories/create-category/create-category').then(
                (c) => c.CreateCategory,
              ),
          },
          {
            path: 'tipos-estrutura-organica',
            loadComponent: () =>
              import('./admin/settings/organic-structure-types/organic-structure-types').then(
                (c) => c.OrganicStructureTypes,
              ),
          },
          {
            path: 'tipos-estrutura-organica/editar/:id',
            loadComponent: () =>
              import('./admin/settings/organic-structure-types/create-organic-structure-types/create-organic-structure-types').then(
                (c) => c.CreateOrganicStructureTypes,
              ),
          },
          {
            path: 'tipos-estrutura-organica/criar',
            loadComponent: () =>
              import('./admin/settings/organic-structure-types/create-organic-structure-types/create-organic-structure-types').then(
                (c) => c.CreateOrganicStructureTypes,
              ),
          },
          {
            path: 'funcoes',
            loadComponent: () =>
              import('./admin/settings/jobs/jobs').then((c) => c.Jobs),
          },
          {
            path: 'funcoes/editar/:id',
            loadComponent: () =>
              import('./admin/settings/jobs/create-jobs/create-jobs').then(
                (c) => c.CreateJobs,
              ),
          },
          {
            path: 'funcoes/criar',
            loadComponent: () =>
              import('./admin/settings/jobs/create-jobs/create-jobs').then(
                (c) => c.CreateJobs,
              ),
          },
          {
            path: 'tipos-contratos',
            loadComponent: () =>
              import('./admin/settings/contract-types/contract-types').then(
                (c) => c.ContractTypes,
              ),
          },
          {
            path: 'tipos-contratos/editar/:id',
            loadComponent: () =>
              import('./admin/settings/contract-types/create-contract-type/create-contract-type').then(
                (c) => c.CreateContractType,
              ),
          },
          {
            path: 'tipos-contratos/criar',
            loadComponent: () =>
              import('./admin/settings/contract-types/create-contract-type/create-contract-type').then(
                (c) => c.CreateContractType,
              ),
          },
          {
            path: 'tipos-colaboradores',
            loadComponent: () =>
              import('./admin/settings/employee-types/employee-types').then(
                (c) => c.EmployeeTypes,
              ),
          },
          {
            path: 'tipos-colaboradores/editar/:id',
            loadComponent: () =>
              import('./admin/settings/employee-types/create-employee-type/create-employee-type').then(
                (c) => c.CreateEmployeeType,
              ),
          },
          {
            path: 'tipos-colaboradores/criar',
            loadComponent: () =>
              import('./admin/settings/employee-types/create-employee-type/create-employee-type').then(
                (c) => c.CreateEmployeeType,
              ),
          },
          {
            path: 'estado-civil',
            loadComponent: () =>
              import('./admin/settings/support-tables/marital-status/marital-status').then(
                (c) => c.MaritalStatus,
              ),
          },
          {
            path: 'estados-civis/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/marital-status/create-marital-status/create-marital-status').then(
                (c) => c.CreateMaritalStatus,
              ),
          },
          {
            path: 'estados-civis/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/marital-status/create-marital-status/create-marital-status').then(
                (c) => c.CreateMaritalStatus,
              ),
          },
          {
            path: 'instituicao-academicas',
            loadComponent: () =>
              import('./admin/settings/support-tables/academic-institution/academic-institution').then(
                (c) => c.AcademicInstitution,
              ),
          },
          {
            path: 'instituicoes-academicas/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/academic-institution/create-academic-institution/create-academic-institution').then(
                (c) => c.CreateAcademicInstitution,
              ),
          },
          {
            path: 'instituicoes-academicas/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/academic-institution/create-academic-institution/create-academic-institution').then(
                (c) => c.CreateAcademicInstitution,
              ),
          },
          {
            path: 'niveis-academicos',
            loadComponent: () =>
              import('./admin/settings/support-tables/academic-level/academic-level').then(
                (c) => c.AcademicLevel,
              ),
          },
          {
            path: 'niveis-academicos/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/academic-level/create-academic-level/create-academic-level').then(
                (c) => c.CreateAcademicLevel,
              ),
          },
          {
            path: 'niveis-academicos/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/academic-level/create-academic-level/create-academic-level').then(
                (c) => c.CreateAcademicLevel,
              ),
          },
          {
            path: 'categorias-pagamento',
            loadComponent: () =>
              import('./admin/settings/support-tables/category-levels/category-levels').then(
                (c) => c.CategoryLevels,
              ),
          },
          {
            path: 'categorias-pagamento/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/category-levels/create-category-level/create-category-level').then(
                (c) => c.CreateCategoryLevel,
              ),
          },
          {
            path: 'categorias-pagamento/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/category-levels/create-category-level/create-category-level').then(
                (c) => c.CreateCategoryLevel,
              ),
          },
          {
            path: 'parametros-niveis',
            loadComponent: () =>
              import('./admin/settings/support-tables/category-level-params/category-level-params').then(
                (c) => c.CategoryLevelParams,
              ),
          },
          {
            path: 'parametros-niveis/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/category-level-params/create-category-level-param/create-category-level-param').then(
                (c) => c.CreateCategoryLevelParam,
              ),
          },
          {
            path: 'parametros-niveis/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/category-level-params/create-category-level-param/create-category-level-param').then(
                (c) => c.CreateCategoryLevelParam,
              ),
          },
          {
            path: 'tipos-parametros-folha',
            loadComponent: () =>
              import('./admin/settings/support-tables/payroll-param-types/payroll-param-types').then(
                (c) => c.PayrollParamTypes,
              ),
          },
          {
            path: 'tipos-parametros-folha/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/payroll-param-types/create-payroll-param-type/create-payroll-param-type').then(
                (c) => c.CreatePayrollParamType,
              ),
          },
          {
            path: 'tipos-parametros-folha/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/payroll-param-types/create-payroll-param-type/create-payroll-param-type').then(
                (c) => c.CreatePayrollParamType,
              ),
          },
          {
            path: 'parametros-folha',
            loadComponent: () =>
              import('./admin/settings/payroll-params/payroll-params').then(
                (c) => c.PayrollParams,
              ),
          },
          {
            path: 'parametros-folha/criar',
            loadComponent: () =>
              import('./admin/settings/payroll-params/create-payroll-param/create-payroll-param').then(
                (c) => c.CreatePayrollParam,
              ),
          },
          {
            path: 'parametros-folha/editar/:id',
            loadComponent: () =>
              import('./admin/settings/payroll-params/create-payroll-param/create-payroll-param').then(
                (c) => c.CreatePayrollParam,
              ),
          },
          {
            path: 'tipos-documentos',
            loadComponent: () =>
              import('./admin/settings/support-tables/document-type/document-type').then(
                (c) => c.DocumentType,
              ),
          },
          {
            path: 'tipos-documentos/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/document-type/create-document-type/create-document-type').then(
                (c) => c.CreateDocumentType,
              ),
          },
          {
            path: 'tipos-documentos/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/document-type/create-document-type/create-document-type').then(
                (c) => c.CreateDocumentType,
              ),
          },
          {
            path: 'tipos-status',
            loadComponent: () =>
              import('./admin/settings/support-tables/status-type/status-type').then(
                (c) => c.StatusType,
              ),
          },
          {
            path: 'tipos-status/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/status-type/create-status-type/create-status-type').then(
                (c) => c.CreateStatusType,
              ),
          },
          {
            path: 'tipos-status/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/status-type/create-status-type/create-status-type').then(
                (c) => c.CreateStatusType,
              ),
          },
          {
            path: 'status',
            loadComponent: () =>
              import('./admin/settings/status/status').then((c) => c.Status),
          },
          {
            path: 'status/criar',
            loadComponent: () =>
              import('./admin/settings/status/create-status/create-status').then(
                (c) => c.CreateStatus,
              ),
          },
          {
            path: 'status/editar/:id',
            loadComponent: () =>
              import('./admin/settings/status/create-status/create-status').then(
                (c) => c.CreateStatus,
              ),
          },
          {
            path: 'tipos-renovacao',
            loadComponent: () =>
              import('./admin/settings/renewal-type/renewal-type').then(
                (c) => c.RenewalType,
              ),
          },
          {
            path: 'tipos-renovacao/criar',
            loadComponent: () =>
              import('./admin/settings/renewal-type/create-renewal-type/create-renewal-type').then(
                (c) => c.CreateRenewalType,
              ),
          },
          {
            path: 'tipos-renovacao/editar/:id',
            loadComponent: () =>
              import('./admin/settings/renewal-type/create-renewal-type/create-renewal-type').then(
                (c) => c.CreateRenewalType,
              ),
          },
          {
            path: 'tipo-dependente',
            loadComponent: () =>
              import('./admin/settings/support-tables/dependent-type/dependent-type').then(
                (c) => c.DependentType,
              ),
          },
          {
            path: 'tipo-dependente/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/dependent-type/create-dependent-type/create-dependent-type').then(
                (c) => c.CreateDependentType,
              ),
          },
          {
            path: 'tipo-dependente/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/dependent-type/create-dependent-type/create-dependent-type').then(
                (c) => c.CreateDependentType,
              ),
          },
          {
            path: 'centros-custo',
            loadComponent: () =>
              import('./admin/settings/branch-cost-center/branch-cost-center').then(
                (c) => c.BranchCostCenter,
              ),
          },
          {
            path: 'centros-custo/criar',
            loadComponent: () =>
              import('./admin/settings/branch-cost-center/create-branch-cost-center/create-branch-cost-center').then(
                (c) => c.CreateBranchCostCenter,
              ),
          },
          {
            path: 'centros-custo/editar/:id',
            loadComponent: () =>
              import('./admin/settings/branch-cost-center/create-branch-cost-center/create-branch-cost-center').then(
                (c) => c.CreateBranchCostCenter,
              ),
          },
          {
            path: 'tipos-assiduidade',
            loadComponent: () =>
              import('./admin/settings/support-tables/payroll-attendance-type/payroll-attendance-type').then(
                (c) => c.PayrollAttendanceType,
              ),
          },
          {
            path: 'tipos-assiduidade/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/payroll-attendance-type/create-payroll-attendance-type/create-payroll-attendance-type').then(
                (c) => c.CreatePayrollAttendanceType,
              ),
          },
          {
            path: 'tipos-assiduidade/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/payroll-attendance-type/create-payroll-attendance-type/create-payroll-attendance-type').then(
                (c) => c.CreatePayrollAttendanceType,
              ),
          },
          {
            path: 'moedas',
            loadComponent: () =>
              import('./admin/settings/support-tables/currency/currency').then(
                (c) => c.Currency,
              ),
          },
          {
            path: 'moedas/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/currency/create-currency/create-currency').then(
                (c) => c.CreateCurrency,
              ),
          },
          {
            path: 'moedas/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/currency/create-currency/create-currency').then(
                (c) => c.CreateCurrency,
              ),
          },
          {
            path: 'tipos-horas-extras',
            loadComponent: () =>
              import('./admin/settings/support-tables/overtime-type/overtime-type').then(
                (c) => c.OvertimeType,
              ),
          },
          {
            path: 'tipos-horas-extras/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/overtime-type/create-overtime-type/create-overtime-type').then(
                (c) => c.CreateOvertimeType,
              ),
          },
          {
            path: 'tipos-horas-extras/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/overtime-type/create-overtime-type/create-overtime-type').then(
                (c) => c.CreateOvertimeType,
              ),
          },
          {
            path: 'tipos-encargos-fiscais',
            loadComponent: () =>
              import('./admin/settings/support-tables/tax-charge-type/tax-charge-type').then(
                (c) => c.TaxChargeType,
              ),
          },
          {
            path: 'tipos-encargos-fiscais/criar',
            loadComponent: () =>
              import('./admin/settings/support-tables/tax-charge-type/create-tax-charge-type/create-tax-charge-type').then(
                (c) => c.CreateTaxChargeType,
              ),
          },
          {
            path: 'tipos-encargos-fiscais/editar/:id',
            loadComponent: () =>
              import('./admin/settings/support-tables/tax-charge-type/create-tax-charge-type/create-tax-charge-type').then(
                (c) => c.CreateTaxChargeType,
              ),
          },
          {
            path: 'status-ferias',
            loadComponent: () =>
              import('./admin/settings/vacation-status/vacation-status').then(
                (c) => c.VacationStatus,
              ),
          },
          {
            path: 'status-ferias/criar',
            loadComponent: () =>
              import('./admin/settings/vacation-status/create-vacation-status/create-vacation-status').then(
                (c) => c.CreateVacationStatus,
              ),
          },
          {
            path: 'status-ferias/editar/:id',
            loadComponent: () =>
              import('./admin/settings/vacation-status/create-vacation-status/create-vacation-status').then(
                (c) => c.CreateVacationStatus,
              ),
          },
          {
            path: 'tabela-irt',
            loadComponent: () =>
              import('./admin/settings/irt-tax/irt-tax').then((c) => c.IrtTax),
          },
          {
            path: 'tabela-irt/criar',
            loadComponent: () =>
              import('./admin/settings/irt-tax/create-irt-tax/create-irt-tax').then(
                (c) => c.CreateIrtTax,
              ),
          },
          {
            path: 'tabela-irt/editar/:id',
            loadComponent: () =>
              import('./admin/settings/irt-tax/create-irt-tax/create-irt-tax').then(
                (c) => c.CreateIrtTax,
              ),
          },
          {
            path: 'taxas-encargos',
            loadComponent: () =>
              import('./admin/settings/tax-charge/tax-charge').then(
                (c) => c.TaxCharge,
              ),
          },
          {
            path: 'taxas-encargos/criar',
            loadComponent: () =>
              import('./admin/settings/tax-charge/create-tax-charge/create-tax-charge').then(
                (c) => c.CreateTaxCharge,
              ),
          },
          {
            path: 'taxas-encargos/editar/:id',
            loadComponent: () =>
              import('./admin/settings/tax-charge/create-tax-charge/create-tax-charge').then(
                (c) => c.CreateTaxCharge,
              ),
          },
          {
            path: 'itens-parametros-folha',
            loadComponent: () =>
              import('./admin/settings/payroll-param-item/payroll-param-item').then(
                (c) => c.PayrollParamItem,
              ),
          },
          {
            path: 'itens-parametros-folha/criar',
            loadComponent: () =>
              import('./admin/settings/payroll-param-item/create-payroll-param-item/create-payroll-param-item').then(
                (c) => c.CreatePayrollParamItem,
              ),
          },
          {
            path: 'itens-parametros-folha/editar/:id',
            loadComponent: () =>
              import('./admin/settings/payroll-param-item/create-payroll-param-item/create-payroll-param-item').then(
                (c) => c.CreatePayrollParamItem,
              ),
          },
        ],
      },
    ],
  },
];
