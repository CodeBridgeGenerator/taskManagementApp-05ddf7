import React, { useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';
import { Tag } from 'primereact/tag';
import { Dropdown } from 'primereact/dropdown';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);
const OPEN_STATUSES = ['New', 'Working', 'Nurturing'];

const CrmLeadsConsolePage = (props) => {
    const navigate = useNavigate();
    const [leads, setLeads] = useState([]);
    const [selected, setSelected] = useState(null);
    const [busy, setBusy] = useState(false);
    const [filter, setFilter] = useState('Open');
    const [query, setQuery] = useState('');
    const [form, setForm] = useState({
        createAccount: true,
        createContact: true,
        createOpportunity: true,
        accountName: '',
        opportunityName: '',
        amount: 0
    });

    const load = async () => {
        const result = await client.service('leads').find({
            query: { $limit: 200, $sort: { createdAt: -1 } }
        });
        const rows = rowsOf(result);
        setLeads(rows);
        const stillOpen = rows.filter((row) => OPEN_STATUSES.includes(row.status));
        if (selected) {
            const refreshed = rows.find((row) => row._id === selected._id);
            if (refreshed && OPEN_STATUSES.includes(refreshed.status)) selectLead(refreshed);
            else if (stillOpen[0]) selectLead(stillOpen[0]);
            else setSelected(null);
        } else if (stillOpen[0]) {
            selectLead(stillOpen[0]);
        }
    };

    const selectLead = (lead) => {
        setSelected(lead);
        setForm({
            createAccount: true,
            createContact: true,
            createOpportunity: true,
            accountName: lead.company || `${lead.fullName} Account`,
            opportunityName: `${lead.company || lead.fullName} — Opportunity`,
            amount: Number(lead.annualRevenue || 0) > 0 ? Math.round(Number(lead.annualRevenue) * 0.05) : 0
        });
    };

    useEffect(() => {
        load().catch((err) => props.alert({ title: 'Lead console', type: 'error', message: err.message || 'Failed to load leads' }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const visibleLeads = useMemo(() => {
        const q = query.trim().toLowerCase();
        return leads.filter((lead) => {
            if (filter === 'Open' && !OPEN_STATUSES.includes(lead.status)) return false;
            if (filter === 'Hot' && lead.rating !== 'Hot') return false;
            if (!q) return true;
            return [lead.fullName, lead.company, lead.email, lead.status, lead.ownerName].filter(Boolean).some((value) => String(value).toLowerCase().includes(q));
        });
    }, [leads, filter, query]);

    const patchStatus = async (status) => {
        if (!selected) return;
        setBusy(true);
        try {
            await client.service('leads').patch(selected._id, { status, updatedBy: props.user?._id });
            props.alert({ title: 'Lead updated', type: 'success', message: `Status set to ${status}.` });
            await load();
        } catch (err) {
            props.alert({ title: 'Lead', type: 'error', message: err.message || 'Failed to update lead' });
        } finally {
            setBusy(false);
        }
    };

    const convert = async () => {
        if (!selected) return;
        setBusy(true);
        try {
            let accountId = null;
            let opportunityId = null;

            if (form.createAccount) {
                const account = await client.service('crmAccounts').create({
                    name: form.accountName || selected.company || selected.fullName,
                    accountType: 'Prospect',
                    industry: selected.industry,
                    phone: selected.phone,
                    website: '',
                    annualRevenue: selected.annualRevenue,
                    employees: selected.numberOfEmployees,
                    billingCity: selected.city,
                    billingCountry: selected.country,
                    billingStreet: selected.street,
                    ownerName: selected.ownerName,
                    createdBy: props.user?._id,
                    updatedBy: props.user?._id
                });
                accountId = account._id;
            }

            if (form.createContact) {
                await client.service('contacts').create({
                    fullName: selected.fullName,
                    email: selected.email,
                    phone: selected.phone,
                    mobile: selected.mobile,
                    title: selected.title,
                    account: accountId,
                    isPrimary: true,
                    ownerName: selected.ownerName,
                    mailingCity: selected.city,
                    createdBy: props.user?._id,
                    updatedBy: props.user?._id
                });
            }

            if (form.createOpportunity) {
                const opportunity = await client.service('opportunities').create({
                    name: form.opportunityName || `${selected.fullName} opportunity`,
                    account: accountId,
                    amount: Number(form.amount || 0),
                    stage: 'Prospecting',
                    forecastCategory: 'Pipeline',
                    probability: 10,
                    closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                    opportunityType: 'New Business',
                    leadSource: selected.source,
                    ownerName: selected.ownerName,
                    nextStep: 'Discovery call',
                    createdBy: props.user?._id,
                    updatedBy: props.user?._id
                });
                opportunityId = opportunity._id;
            }

            await client.service('leads').patch(selected._id, { status: 'Qualified', updatedBy: props.user?._id });
            props.alert({ title: 'Lead converted', type: 'success', message: 'Account, contact, and opportunity were created where selected.' });
            await load();
            if (opportunityId) navigate('/app/crm/pipeline');
            else if (accountId) navigate('/app/crmAccounts');
        } catch (err) {
            props.alert({ title: 'Convert lead', type: 'error', message: err.message || 'Conversion failed' });
        } finally {
            setBusy(false);
        }
    };

    return (
        <ProjectLayout>
            <div className="mp-page mp-crm">
                <span className="mp-kicker mp-kicker-crm">LEADS</span>
                <div className="flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                    <div>
                        <h1 className="mp-title">Lead console</h1>
                        <p className="mp-lead">Work the inbox, update status, or convert into account, contact, and opportunity.</p>
                    </div>
                    <Button label="All leads" className="p-button-outlined" onClick={() => navigate('/app/leads')} />
                </div>

                <div className="flex gap-2 flex-wrap align-items-center mb-3">
                    <span className="p-input-icon-left">
                        <i className="pi pi-search" />
                        <InputText value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search leads" />
                    </span>
                    <Dropdown
                        value={filter}
                        options={[
                            { label: 'Open leads', value: 'Open' },
                            { label: 'Hot only', value: 'Hot' },
                            { label: 'All leads', value: 'All' }
                        ]}
                        onChange={(e) => setFilter(e.value)}
                    />
                </div>

                <div className="grid">
                    <div className="col-12 md:col-5">
                        <div className="mp-panel">
                            <h3 className="mt-0">Inbox ({visibleLeads.length})</h3>
                            {visibleLeads.map((lead) => (
                                <button
                                    type="button"
                                    key={lead._id}
                                    className="mp-row mp-step-btn"
                                    style={{ background: selected?._id === lead._id ? '#eef2ff' : 'transparent', borderRadius: 8, padding: '0.65rem' }}
                                    onClick={() => selectLead(lead)}
                                >
                                    <span>
                                        <strong>{lead.fullName}</strong>
                                        <div className="text-500 text-sm">
                                            {lead.company || 'No company'} · {lead.ownerName || 'Unassigned'}
                                        </div>
                                    </span>
                                    <span className="flex flex-column align-items-end gap-1">
                                        <Tag value={lead.status} />
                                        <Tag value={lead.rating || '—'} severity={lead.rating === 'Hot' ? 'danger' : lead.rating === 'Warm' ? 'warning' : 'info'} />
                                    </span>
                                </button>
                            ))}
                            {visibleLeads.length === 0 ? <p className="text-600">No leads match this filter.</p> : null}
                        </div>
                    </div>
                    <div className="col-12 md:col-7">
                        <div className="mp-panel">
                            <h3 className="mt-0">Lead detail</h3>
                            {!selected ? (
                                <p className="text-600">Select a lead from the inbox.</p>
                            ) : (
                                <>
                                    <div className="mb-3">
                                        <div className="text-xl font-semibold">{selected.fullName}</div>
                                        <div className="text-500">
                                            {selected.title ? `${selected.title} · ` : ''}
                                            {selected.company || 'No company'} · {selected.email || 'No email'} · {selected.phone || 'No phone'}
                                        </div>
                                        <div className="text-500 text-sm mt-1">
                                            Source {selected.source || '—'} · {selected.city || '—'} · Owner {selected.ownerName || 'Unassigned'}
                                        </div>
                                        {selected.notes ? <p className="mt-2 mb-0">{selected.notes}</p> : null}
                                    </div>

                                    <div className="flex gap-2 flex-wrap mb-3">
                                        <Button label="Mark working" className="p-button-outlined p-button-sm" loading={busy} onClick={() => patchStatus('Working')} />
                                        <Button label="Nurture" className="p-button-outlined p-button-sm" loading={busy} onClick={() => patchStatus('Nurturing')} />
                                        <Button label="Unqualify" className="p-button-outlined p-button-danger p-button-sm" loading={busy} onClick={() => patchStatus('Unqualified')} />
                                    </div>

                                    <h4 className="mt-0">Convert</h4>
                                    <div className="flex align-items-center gap-2 mb-2">
                                        <Checkbox inputId="createAccount" checked={form.createAccount} onChange={(e) => setForm((f) => ({ ...f, createAccount: e.checked }))} />
                                        <label htmlFor="createAccount">Create account</label>
                                    </div>
                                    {form.createAccount ? <InputText className="w-full mb-3" value={form.accountName} onChange={(e) => setForm((f) => ({ ...f, accountName: e.target.value }))} /> : null}
                                    <div className="flex align-items-center gap-2 mb-2">
                                        <Checkbox inputId="createContact" checked={form.createContact} onChange={(e) => setForm((f) => ({ ...f, createContact: e.checked }))} />
                                        <label htmlFor="createContact">Create contact</label>
                                    </div>
                                    <div className="flex align-items-center gap-2 mb-2">
                                        <Checkbox inputId="createOpportunity" checked={form.createOpportunity} onChange={(e) => setForm((f) => ({ ...f, createOpportunity: e.checked }))} />
                                        <label htmlFor="createOpportunity">Create opportunity</label>
                                    </div>
                                    {form.createOpportunity ? (
                                        <>
                                            <InputText className="w-full mb-2" value={form.opportunityName} onChange={(e) => setForm((f) => ({ ...f, opportunityName: e.target.value }))} placeholder="Opportunity name" />
                                            <InputText className="w-full mb-3" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} placeholder="Amount" />
                                        </>
                                    ) : null}
                                    <Button label="Convert lead" icon="pi pi-arrow-right" loading={busy} disabled={!OPEN_STATUSES.includes(selected.status)} onClick={convert} />
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </ProjectLayout>
    );
};

const mapState = (state) => ({ user: state.auth.user });
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(CrmLeadsConsolePage);
