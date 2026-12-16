import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const money = (value) =>
    new Intl.NumberFormat('en-MY', { style: 'currency', currency: 'MYR' }).format(Number(value || 0));

const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);

const OPEN_STAGES = ['Prospecting', 'Qualification', 'Needs Analysis', 'Proposal', 'Negotiation'];
const OPEN_LEAD = ['New', 'Working', 'Nurturing'];

const stageSeverity = (stage) => {
    if (stage === 'Closed Won') return 'success';
    if (stage === 'Closed Lost') return 'danger';
    if (stage === 'Negotiation' || stage === 'Proposal') return 'warning';
    return 'info';
};

const CrmOverviewPage = () => {
    const navigate = useNavigate();
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const [leads, opportunities, activities, cases, campaigns] = await Promise.all([
                    client.service('leads').find({ query: { $limit: 200, $sort: { createdAt: -1 } } }),
                    client.service('opportunities').find({
                        query: {
                            $limit: 200,
                            $sort: { closeDate: 1 },
                            $populate: [{ path: 'account', service: 'crmAccounts', select: ['name'] }]
                        }
                    }),
                    client.service('activities').find({ query: { status: 'Open', $limit: 200, $sort: { dueDate: 1 } } }),
                    client.service('cases').find({ query: { $limit: 100, $sort: { createdAt: -1 } } }),
                    client.service('campaigns').find({ query: { status: 'In Progress', $limit: 20 } })
                ]);
                if (cancelled) return;

                const leadRows = rowsOf(leads);
                const oppRows = rowsOf(opportunities);
                const activityRows = rowsOf(activities);
                const caseRows = rowsOf(cases);
                const openOpps = oppRows.filter((row) => OPEN_STAGES.includes(row.stage));
                const pipeline = openOpps.reduce((sum, row) => sum + Number(row.amount || 0), 0);
                const weighted = openOpps.reduce((sum, row) => sum + Number(row.amount || 0) * (Number(row.probability || 0) / 100), 0);
                const commit = openOpps
                    .filter((row) => row.forecastCategory === 'Commit' || Number(row.probability || 0) >= 60)
                    .reduce((sum, row) => sum + Number(row.amount || 0), 0);
                const today = new Date().toISOString().slice(0, 10);
                const month = today.slice(0, 7);
                const dueToday = activityRows.filter((row) => String(row.dueDate || '').slice(0, 10) <= today);
                const closingSoon = openOpps.filter((row) => String(row.closeDate || '').startsWith(month)).slice(0, 6);
                const openCases = caseRows.filter((row) => row.status !== 'Closed');

                setSummary({
                    pipeline,
                    weighted,
                    commit,
                    openLeads: leadRows.filter((row) => OPEN_LEAD.includes(row.status)),
                    hotLeads: leadRows.filter((row) => OPEN_LEAD.includes(row.status) && row.rating === 'Hot').slice(0, 5),
                    topLeads: leadRows.filter((row) => OPEN_LEAD.includes(row.status)).slice(0, 6),
                    closingSoon,
                    dueToday: dueToday.slice(0, 6),
                    openActivities: activityRows.length,
                    openCases: openCases.slice(0, 5),
                    openCaseCount: openCases.length,
                    activeCampaigns: rowsOf(campaigns).length,
                    wonThisMonth: oppRows.filter((row) => row.stage === 'Closed Won' && String(row.closeDate || '').startsWith(month)).length
                });
            } catch (err) {
                if (!cancelled) setError(err.message || 'Could not load CRM home.');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        load();
        return () => {
            cancelled = true;
        };
    }, []);

    const cards = [
        { label: 'Open pipeline', value: summary ? money(summary.pipeline) : '—', hint: summary ? `Weighted ${money(summary.weighted)}` : '', icon: 'pi-chart-line', to: '/app/crm/pipeline' },
        { label: 'Commit forecast', value: summary ? money(summary.commit) : '—', hint: 'High-probability deals', icon: 'pi-verified', to: '/app/crm/pipeline' },
        { label: 'Open leads', value: summary?.openLeads.length ?? '—', hint: `${summary?.hotLeads?.length || 0} hot`, icon: 'pi-user-plus', to: '/app/crm/leads-console' },
        { label: 'My day', value: summary?.dueToday.length ?? '—', hint: `${summary?.openActivities || 0} open activities`, icon: 'pi-calendar', to: '/app/crm/my-day' },
        { label: 'Open cases', value: summary?.openCaseCount ?? '—', hint: 'Support needing attention', icon: 'pi-ticket', to: '/app/cases' },
        { label: 'Won this month', value: summary?.wonThisMonth ?? '—', hint: `${summary?.activeCampaigns || 0} active campaigns`, icon: 'pi-trophy', to: '/app/opportunities' }
    ];

    return (
        <ProjectLayout>
            <div className="mp-page mp-crm">
                <span className="mp-kicker mp-kicker-crm">SALES CLOUD</span>
                <div className="flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                    <div>
                        <h1 className="mp-title">CRM home</h1>
                        <p className="mp-lead">Your sales day at a glance — pipeline, leads, activities, and cases.</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <Button label="New lead" icon="pi pi-user-plus" className="p-button-outlined" onClick={() => navigate('/app/leads')} />
                        <Button label="New opportunity" icon="pi pi-plus" className="p-button-outlined" onClick={() => navigate('/app/opportunities')} />
                        <Button label="Log activity" icon="pi pi-check-square" onClick={() => navigate('/app/activities')} />
                    </div>
                </div>

                {error ? <p className="text-red-600">{error}</p> : null}

                <div className="mp-stat-grid mp-stat-grid-6 mb-3">
                    {cards.map((card) => (
                        <button type="button" className="mp-ac-stat" key={card.label} onClick={() => navigate(card.to)}>
                            <span className="mp-ac-stat-top">
                                <span>{card.label}</span>
                                <i className={`pi ${card.icon}`} />
                            </span>
                            <strong>{loading ? '…' : card.value}</strong>
                            <small>{card.hint}</small>
                        </button>
                    ))}
                </div>

                <div className="grid">
                    <div className="col-12 lg:col-4">
                        <div className="mp-panel">
                            <div className="flex justify-content-between align-items-center mb-2">
                                <h3 className="m-0">Hot leads</h3>
                                <Button label="Console" className="p-button-text p-button-sm" onClick={() => navigate('/app/crm/leads-console')} />
                            </div>
                            {(summary?.hotLeads?.length ? summary.hotLeads : summary?.topLeads || []).map((row) => (
                                <div className="mp-row" key={row._id}>
                                    <span>
                                        <strong>{row.fullName}</strong>
                                        <div className="text-500 text-sm">
                                            {row.company || '—'} · {row.status} · {row.ownerName || 'Unassigned'}
                                        </div>
                                    </span>
                                    <Tag value={row.rating || '—'} severity={row.rating === 'Hot' ? 'danger' : row.rating === 'Warm' ? 'warning' : 'info'} />
                                </div>
                            ))}
                            {!loading && !(summary?.hotLeads?.length || summary?.topLeads?.length) ? <p className="text-600">No open leads yet.</p> : null}
                        </div>
                    </div>

                    <div className="col-12 lg:col-4">
                        <div className="mp-panel">
                            <div className="flex justify-content-between align-items-center mb-2">
                                <h3 className="m-0">Closing this month</h3>
                                <Button label="Pipeline" className="p-button-text p-button-sm" onClick={() => navigate('/app/crm/pipeline')} />
                            </div>
                            {(summary?.closingSoon || []).map((row) => (
                                <div className="mp-row" key={row._id}>
                                    <span>
                                        <strong>{row.name}</strong>
                                        <div className="text-500 text-sm">
                                            {row.account?.name || 'No account'} · {money(row.amount)} · {row.probability || 0}%
                                        </div>
                                    </span>
                                    <Tag value={row.stage} severity={stageSeverity(row.stage)} />
                                </div>
                            ))}
                            {!loading && !summary?.closingSoon?.length ? <p className="text-600">Nothing closing this month.</p> : null}
                        </div>
                    </div>

                    <div className="col-12 lg:col-4">
                        <div className="mp-panel mb-3">
                            <div className="flex justify-content-between align-items-center mb-2">
                                <h3 className="m-0">Due today / overdue</h3>
                                <Button label="My day" className="p-button-text p-button-sm" onClick={() => navigate('/app/crm/my-day')} />
                            </div>
                            {(summary?.dueToday || []).map((row) => (
                                <div className="mp-row" key={row._id}>
                                    <span>
                                        <strong>{row.subject}</strong>
                                        <div className="text-500 text-sm">
                                            {row.activityType} · {row.priority} · {row.ownerName || 'Unassigned'}
                                        </div>
                                    </span>
                                </div>
                            ))}
                            {!loading && !summary?.dueToday?.length ? <p className="text-600">You are clear for today.</p> : null}
                        </div>
                        <div className="mp-panel">
                            <div className="flex justify-content-between align-items-center mb-2">
                                <h3 className="m-0">Open cases</h3>
                                <Button label="Cases" className="p-button-text p-button-sm" onClick={() => navigate('/app/cases')} />
                            </div>
                            {(summary?.openCases || []).map((row) => (
                                <div className="mp-row" key={row._id}>
                                    <span>
                                        <strong>{row.subject}</strong>
                                        <div className="text-500 text-sm">
                                            {row.caseNumber || 'Case'} · {row.status} · {row.priority}
                                        </div>
                                    </span>
                                </div>
                            ))}
                            {!loading && !summary?.openCases?.length ? <p className="text-600">No open cases.</p> : null}
                        </div>
                    </div>
                </div>
            </div>
        </ProjectLayout>
    );
};

export default CrmOverviewPage;
