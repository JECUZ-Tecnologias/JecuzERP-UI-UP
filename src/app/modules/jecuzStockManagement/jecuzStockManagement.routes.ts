import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';
import { StockLayout } from './components/layout/stock-layout/stock-layout';
import { Dashboard } from './components/layout/dashboard/dashboard';
import { Warehouses } from './components/warehouses/warehouses';
import { Products } from './components/products/products';
import { Purchases } from './components/purchases/purchases';
import { Movements } from './components/movements/movements';
import { StockEntry } from './components/stock-entry/stock-entry';
import { StockExit } from './components/stock-exit/stock-exit';
import { Transfer } from './components/transfer/transfer';
import { History } from './components/history/history';
import { Stock } from './components/stock/stock';
import { Clients } from './components/clients/clients';
import { Sales } from './components/sales/sales';
import { Invoices } from './components/invoices/invoices';
import { CreditNotes } from './components/credit-notes/credit-notes';
import { DeliveryNotes } from './components/delivery-notes/delivery-notes';
import { Payments } from './components/payments/payments';
import { Reports } from './components/reports/reports';
import { Users } from './components/users/users';
import { Settings } from './components/settings/settings';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';
import { Support } from './components/support/support';
import { Help } from './components/help/help';
import { FAQ } from './components/faq/faq';
import { TechnicalSupport } from './components/technical-support/technical-support';
import { Terms } from './components/terms/terms';
import { Privacy } from './components/privacy/privacy';
import { Cookies } from './components/cookies/cookies';
import { Contact } from './components/contact/contact';

export const stockRoutes: Routes = [
  {
    path: '',
    component: StockLayout,
    canActivate: [authGuard],
    children: [
      // 🔹 Redirect padrão
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // 🔹 Dashboard
      { path: 'dashboard', component: Dashboard },

      // 🔹 Armazéns e Produtos
      { path: 'warehouses', component: Warehouses },
      { path: 'location-bins', component: Warehouses },
      { path: 'products', component: Products },
      { path: 'categories', component: Products },
      { path: 'brands', component: Products },
      { path: 'units-of-measure', component: Products },
      { path: 'lots', component: Products },
      { path: 'variations', component: Products },
      { path: 'serials', component: Products },
      { path: 'images', component: Products },

      // 🔹 Compras & Suprimentos (Procurement)
      { path: 'purchases', component: Purchases },
      { path: 'purchase-requisitions', component: Purchases },
      { path: 'purchase-orders', component: Purchases },
      { path: 'supplier-quotations', component: Purchases },
      { path: 'supplier-invoices', component: Purchases },
      { path: 'payment-schedules', component: Purchases },

      // 🔹 Movimentos
      { path: 'movements', component: Movements },
      { path: 'stock-entry', component: StockEntry },
      { path: 'stock-exit', component: StockExit },
      { path: 'transfer', component: Transfer },
      { path: 'history', component: History },

      // 🔹 Stock & Localizações
      { path: 'stock', component: Stock },
      { path: 'stock-locations', component: Stock },

      // 🔹 Clientes e Vendas
      { path: 'clients', component: Clients },
      { path: 'sales', component: Sales },

      // 🔹 Faturação
      { path: 'invoices', component: Invoices },
      { path: 'credit-notes', component: CreditNotes },
      { path: 'delivery-notes', component: DeliveryNotes },
      { path: 'payments', component: Payments },

      // 🔹 Relatórios e Gestão
      { path: 'reports', component: Reports },
      { path: 'users', component: Users },
      { path: 'settings', component: Settings },
      { path: 'branches', component: Settings },
      { path: 'taxes', component: Settings },
      { path: 'cost-centers', component: Settings },
      { path: 'notifications', component: Notifications },
      { path: 'profile', component: Profile },

      // 🔹 Suporte
      { path: 'support', component: Support },
      { path: 'help', component: Help },
      { path: 'faq', component: FAQ },
      { path: 'technical-support', component: TechnicalSupport },
      { path: 'contact', component: Contact },

      // 🔹 Legal
      { path: 'terms', component: Terms },
      { path: 'privacy', component: Privacy },
      { path: 'cookies', component: Cookies },
    ]
  }
];
