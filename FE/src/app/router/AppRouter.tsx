import { createBrowserRouter, Navigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { LoginPage } from '../../features/auth/pages/LoginPage';
import { RegisterPage } from '../../features/auth/pages/RegisterPage';
import { AccessSelectorPage } from '../../features/auth/pages/AccessSelectorPage';
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage';
import { TenantManagementPage } from '../../features/tenants/pages/TenantManagementPage';
import { LicensePlaceholderPage } from '../../features/licenses/pages/LicensePlaceholderPage';
import { RegionManagementPage } from '../../features/regions/pages/RegionManagementPage';
import { OrganizationDecreePage, OrganizationMemberPage, OrganizationStructurePage, OperationalOfficerPage } from '../../features/organization/pages/OrganizationPages';
import { CitizenCreateEditPage, CitizenDetailPage, CitizenImportPage, CitizenListPage, CitizenVerificationPage } from '../../features/citizens/pages/CitizenPages';
import { HouseholdCreateEditPage, HouseholdDetailPage, HouseholdListPage } from '../../features/households/pages/HouseholdPages';
import { HouseCreateEditPage, HouseListPage } from '../../features/houses/pages/HousePages';
import { DuePaymentPage, DueTypePage, MonthlyDueBillPage, PaidUnpaidMonitoringPage } from '../../features/dues/pages/DuePages';
import { CashExpensePage, CashFlowReportPage, CashIncomePage } from '../../features/cash-flow/pages/CashFlowPages';
import { ReportCreatePage, ReportDetailPage, ReportListPage, ReportStatusUpdatePage } from '../../features/reports/pages/ReportPages';
import { AnnouncementCreateEditPage, AnnouncementDetailPage, AnnouncementListPage } from '../../features/announcements/pages/AnnouncementPages';
import { LetterApprovalPage, LetterHistoryPage, LetterRequestDetailPage, LetterRequestPage, LetterTypePage, LetterVerificationPage, SignatureVerificationPage } from '../../features/letters/pages/LetterPages';
import { UserManagementPage, RoleAccessPage, AppSettingsPage } from '../../features/settings/pages/SettingsPages';
import { ProfilePage } from '../../features/profile/pages/ProfilePage';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/select-access', element: <AccessSelectorPage /> },
  { path: '/verify/letters/:token', element: <LetterVerificationPage /> },
  { path: '/verify/signatures/:token', element: <SignatureVerificationPage /> },
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'tenants', element: <TenantManagementPage /> },
      { path: 'licenses', element: <LicensePlaceholderPage /> },
      { path: 'regions', element: <RegionManagementPage /> },
      { path: 'organization/decrees', element: <OrganizationDecreePage /> },
      { path: 'organization/structures', element: <OrganizationStructurePage /> },
      { path: 'organization/members', element: <OrganizationMemberPage /> },
      { path: 'organization/officers', element: <OperationalOfficerPage /> },
      { path: 'citizens', element: <CitizenListPage /> },
      { path: 'citizens/new', element: <CitizenCreateEditPage /> },
      { path: 'citizens/import', element: <CitizenImportPage /> },
      { path: 'citizens/verification', element: <CitizenVerificationPage /> },
      { path: 'citizens/:id', element: <CitizenDetailPage /> },
      { path: 'households', element: <HouseholdListPage /> },
      { path: 'households/new', element: <HouseholdCreateEditPage /> },
      { path: 'households/:id', element: <HouseholdDetailPage /> },
      { path: 'houses', element: <HouseListPage /> },
      { path: 'houses/new', element: <HouseCreateEditPage /> },
      { path: 'dues/types', element: <DueTypePage /> },
      { path: 'dues/bills', element: <MonthlyDueBillPage /> },
      { path: 'dues/payments', element: <DuePaymentPage /> },
      { path: 'dues/monitoring', element: <PaidUnpaidMonitoringPage /> },
      { path: 'cash-flow/income', element: <CashIncomePage /> },
      { path: 'cash-flow/expenses', element: <CashExpensePage /> },
      { path: 'cash-flow/report', element: <CashFlowReportPage /> },
      { path: 'reports', element: <ReportListPage /> },
      { path: 'reports/new', element: <ReportCreatePage /> },
      { path: 'reports/status', element: <ReportStatusUpdatePage /> },
      { path: 'reports/:id', element: <ReportDetailPage /> },
      { path: 'announcements', element: <AnnouncementListPage /> },
      { path: 'announcements/new', element: <AnnouncementCreateEditPage /> },
      { path: 'announcements/:id', element: <AnnouncementDetailPage /> },
      { path: 'letters/types', element: <LetterTypePage /> },
      { path: 'letters/requests', element: <LetterRequestPage /> },
      { path: 'letters/requests/:id', element: <LetterRequestDetailPage /> },
      { path: 'letters/approval', element: <LetterApprovalPage /> },
      { path: 'letters/history', element: <LetterHistoryPage /> },
      { path: 'users', element: <UserManagementPage /> },
      { path: 'roles-access', element: <RoleAccessPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'settings', element: <AppSettingsPage /> }
    ]
  }
]);
