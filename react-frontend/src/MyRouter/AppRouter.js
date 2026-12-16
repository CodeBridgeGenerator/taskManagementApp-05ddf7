import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';
import config from '../resources/config.json';
import HrOverviewPage from '../components/marketplace/Hr/HrOverviewPage';
import SprintBoardPage from '../components/marketplace/Hr/SprintBoardPage';
import AccountsOverviewPage from '../components/marketplace/Accounts/AccountsOverviewPage';
import CrmOverviewPage from '../components/marketplace/Crm/CrmOverviewPage';
import CrmPipelinePage from '../components/marketplace/Crm/CrmPipelinePage';
import CrmLeadsConsolePage from '../components/marketplace/Crm/CrmLeadsConsolePage';
import CrmMyDayPage from '../components/marketplace/Crm/CrmMyDayPage';

import SingleTasksPage from "../components/app_components/TasksPage/SingleTasksPage";
import TaskProjectLayoutPage from "../components/app_components/TasksPage/TaskProjectLayoutPage";
import SingleCollaboratorsPage from "../components/app_components/CollaboratorsPage/SingleCollaboratorsPage";
import CollaboratorProjectLayoutPage from "../components/app_components/CollaboratorsPage/CollaboratorProjectLayoutPage";
import SingleProgressNotesPage from "../components/app_components/ProgressNotesPage/SingleProgressNotesPage";
import ProgressNoteProjectLayoutPage from "../components/app_components/ProgressNotesPage/ProgressNoteProjectLayoutPage";
import SingleLeaveApplicationsPage from "../components/app_components/LeaveApplicationsPage/SingleLeaveApplicationsPage";
import LeaveApplicationProjectLayoutPage from "../components/app_components/LeaveApplicationsPage/LeaveApplicationProjectLayoutPage";
import SingleWorkdaysPage from "../components/app_components/WorkdaysPage/SingleWorkdaysPage";
import WorkdayProjectLayoutPage from "../components/app_components/WorkdaysPage/WorkdayProjectLayoutPage";
import SingleSprintsPage from "../components/app_components/SprintsPage/SingleSprintsPage";
import SprintProjectLayoutPage from "../components/app_components/SprintsPage/SprintProjectLayoutPage";
import SingleLeaveTypesPage from "../components/app_components/LeaveTypesPage/SingleLeaveTypesPage";
import LeaveTypeProjectLayoutPage from "../components/app_components/LeaveTypesPage/LeaveTypeProjectLayoutPage";
import SingleCustomersPage from "../components/app_components/CustomersPage/SingleCustomersPage";
import CustomerProjectLayoutPage from "../components/app_components/CustomersPage/CustomerProjectLayoutPage";
import SingleProductsPage from "../components/app_components/ProductsPage/SingleProductsPage";
import ProductProjectLayoutPage from "../components/app_components/ProductsPage/ProductProjectLayoutPage";
import SingleQuotationsPage from "../components/app_components/QuotationsPage/SingleQuotationsPage";
import QuotationProjectLayoutPage from "../components/app_components/QuotationsPage/QuotationProjectLayoutPage";
import SingleInvoicesPage from "../components/app_components/InvoicesPage/SingleInvoicesPage";
import InvoiceProjectLayoutPage from "../components/app_components/InvoicesPage/InvoiceProjectLayoutPage";
import SinglePaymentsPage from "../components/app_components/PaymentsPage/SinglePaymentsPage";
import PaymentProjectLayoutPage from "../components/app_components/PaymentsPage/PaymentProjectLayoutPage";
import SingleChartAccountsPage from "../components/app_components/ChartAccountsPage/SingleChartAccountsPage";
import ChartAccountProjectLayoutPage from "../components/app_components/ChartAccountsPage/ChartAccountProjectLayoutPage";
import SingleLeadsPage from "../components/app_components/LeadsPage/SingleLeadsPage";
import LeadProjectLayoutPage from "../components/app_components/LeadsPage/LeadProjectLayoutPage";
import SingleCrmAccountsPage from "../components/app_components/CrmAccountsPage/SingleCrmAccountsPage";
import CrmAccountProjectLayoutPage from "../components/app_components/CrmAccountsPage/CrmAccountProjectLayoutPage";
import SingleContactsPage from "../components/app_components/ContactsPage/SingleContactsPage";
import ContactProjectLayoutPage from "../components/app_components/ContactsPage/ContactProjectLayoutPage";
import SingleOpportunitiesPage from "../components/app_components/OpportunitiesPage/SingleOpportunitiesPage";
import OpportunityProjectLayoutPage from "../components/app_components/OpportunitiesPage/OpportunityProjectLayoutPage";
import SingleActivitiesPage from "../components/app_components/ActivitiesPage/SingleActivitiesPage";
import ActivityProjectLayoutPage from "../components/app_components/ActivitiesPage/ActivityProjectLayoutPage";
import SingleCasesPage from "../components/app_components/CasesPage/SingleCasesPage";
import CaseProjectLayoutPage from "../components/app_components/CasesPage/CaseProjectLayoutPage";
import SingleCampaignsPage from "../components/app_components/CampaignsPage/SingleCampaignsPage";
import CampaignProjectLayoutPage from "../components/app_components/CampaignsPage/CampaignProjectLayoutPage";
//  ~cb-add-import~

const installed = new Set((config?.installedMarketplaceApps || []).map(String));

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>
                {installed.has('hr') ? (
                    <>
                        <Route path="/hr" element={<HrOverviewPage />} />
                        <Route path="/sprint-board" element={<SprintBoardPage />} />
                    </>
                ) : null}
                {installed.has('accounts') ? <Route path="/accounts" element={<AccountsOverviewPage />} /> : null}
                {installed.has('crm') ? (
                    <>
                        <Route path="/crm" element={<CrmOverviewPage />} />
                        <Route path="/crm/pipeline" element={<CrmPipelinePage />} />
                        <Route path="/crm/leads-console" element={<CrmLeadsConsolePage />} />
                        <Route path="/crm/my-day" element={<CrmMyDayPage />} />
                    </>
                ) : null}
<Route path="/tasks/:singleTasksId" exact element={<SingleTasksPage />} />
<Route path="/tasks" exact element={<TaskProjectLayoutPage />} />
<Route path="/collaborators/:singleCollaboratorsId" exact element={<SingleCollaboratorsPage />} />
<Route path="/collaborators" exact element={<CollaboratorProjectLayoutPage />} />
<Route path="/progressNotes/:singleProgressNotesId" exact element={<SingleProgressNotesPage />} />
<Route path="/progressNotes" exact element={<ProgressNoteProjectLayoutPage />} />
<Route path="/leaveApplications/:singleLeaveApplicationsId" exact element={<SingleLeaveApplicationsPage />} />
<Route path="/leaveApplications" exact element={<LeaveApplicationProjectLayoutPage />} />
<Route path="/workdays/:singleWorkdaysId" exact element={<SingleWorkdaysPage />} />
<Route path="/workdays" exact element={<WorkdayProjectLayoutPage />} />
<Route path="/sprints/:singleSprintsId" exact element={<SingleSprintsPage />} />
<Route path="/sprints" exact element={<SprintProjectLayoutPage />} />
<Route path="/leaveTypes/:singleLeaveTypesId" exact element={<SingleLeaveTypesPage />} />
<Route path="/leaveTypes" exact element={<LeaveTypeProjectLayoutPage />} />
<Route path="/customers/:singleCustomersId" exact element={<SingleCustomersPage />} />
<Route path="/customers" exact element={<CustomerProjectLayoutPage />} />
<Route path="/products/:singleProductsId" exact element={<SingleProductsPage />} />
<Route path="/products" exact element={<ProductProjectLayoutPage />} />
<Route path="/quotations/:singleQuotationsId" exact element={<SingleQuotationsPage />} />
<Route path="/quotations" exact element={<QuotationProjectLayoutPage />} />
<Route path="/invoices/:singleInvoicesId" exact element={<SingleInvoicesPage />} />
<Route path="/invoices" exact element={<InvoiceProjectLayoutPage />} />
<Route path="/payments/:singlePaymentsId" exact element={<SinglePaymentsPage />} />
<Route path="/payments" exact element={<PaymentProjectLayoutPage />} />
<Route path="/chartAccounts/:singleChartAccountsId" exact element={<SingleChartAccountsPage />} />
<Route path="/chartAccounts" exact element={<ChartAccountProjectLayoutPage />} />
<Route path="/leads/:singleLeadsId" exact element={<SingleLeadsPage />} />
<Route path="/leads" exact element={<LeadProjectLayoutPage />} />
<Route path="/crmAccounts/:singleCrmAccountsId" exact element={<SingleCrmAccountsPage />} />
<Route path="/crmAccounts" exact element={<CrmAccountProjectLayoutPage />} />
<Route path="/contacts/:singleContactsId" exact element={<SingleContactsPage />} />
<Route path="/contacts" exact element={<ContactProjectLayoutPage />} />
<Route path="/opportunities/:singleOpportunitiesId" exact element={<SingleOpportunitiesPage />} />
<Route path="/opportunities" exact element={<OpportunityProjectLayoutPage />} />
<Route path="/activities/:singleActivitiesId" exact element={<SingleActivitiesPage />} />
<Route path="/activities" exact element={<ActivityProjectLayoutPage />} />
<Route path="/cases/:singleCasesId" exact element={<SingleCasesPage />} />
<Route path="/cases" exact element={<CaseProjectLayoutPage />} />
<Route path="/campaigns/:singleCampaignsId" exact element={<SingleCampaignsPage />} />
<Route path="/campaigns" exact element={<CampaignProjectLayoutPage />} />
                {/* ~cb-add-protected-route~ */}
            </Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
