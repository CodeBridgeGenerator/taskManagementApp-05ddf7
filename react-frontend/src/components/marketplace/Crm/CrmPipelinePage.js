import React, { useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';
import { Tag } from 'primereact/tag';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const STAGES = ['Prospecting', 'Qualification', 'Needs Analysis', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
const OPEN_STAGES = STAGES.slice(0, 5);
const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);
const money = (value) =>
    new Intl.NumberFormat('en-MY', { style: 'currency', currency: 'MYR' }).format(Number(value || 0));

const probabilityForStage = (stage, index) => {
    if (stage === 'Closed Won') return 100;
    if (stage === 'Closed Lost') return 0;
    return Math.min(90, Math.max(10, (index + 1) * 15));
};

const forecastForStage = (stage) => {
    if (stage === 'Closed Won' || stage === 'Closed Lost') return 'Closed';
    if (stage === 'Negotiation') return 'Commit';
    if (stage === 'Proposal') return 'Best Case';
    return 'Pipeline';
};

const CrmPipelinePage = (props) => {
    const navigate = useNavigate();
    const [rows, setRows] = useState([]);
    const [movingId, setMovingId] = useState(null);
    const [error, setError] = useState('');
    const [query, setQuery] = useState('');
    const [hideClosed, setHideClosed] = useState(true);

    const load = async () => {
        const result = await client.service('opportunities').find({
            query: {
                $limit: 300,
                $sort: { amount: -1 },
                $populate: [{ path: 'account', service: 'crmAccounts', select: ['name'] }]
            }
        });
        setRows(rowsOf(result));
    };

    useEffect(() => {
        load().catch((err) => setError(err.message || 'Failed to load pipeline'));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return rows.filter((row) => {
            if (hideClosed && (row.stage === 'Closed Won' || row.stage === 'Closed Lost')) return false;
            if (!q) return true;
            return [row.name, row.account?.name, row.ownerName, row.stage, row.forecastCategory]
                .filter(Boolean)
                .some((value) => String(value).toLowerCase().includes(q));
        });
    }, [rows, query, hideClosed]);

    const totals = useMemo(() => {
        const open = filtered.filter((row) => OPEN_STAGES.includes(row.stage));
        return {
            amount: open.reduce((sum, row) => sum + Number(row.amount || 0), 0),
            weighted: open.reduce((sum, row) => sum + Number(row.amount || 0) * (Number(row.probability || 0) / 100), 0),
            count: open.length
        };
    }, [filtered]);

    const move = async (row, direction) => {
        const index = STAGES.indexOf(row.stage);
        const next = STAGES[index + direction];
        if (!next) return;
        setMovingId(row._id);
        try {
            const patch = {
                stage: next,
                probability: probabilityForStage(next, index + direction),
                forecastCategory: forecastForStage(next),
                updatedBy: props.user?._id
            };
            await client.service('opportunities').patch(row._id, patch);
            setRows((current) => current.map((item) => (item._id === row._id ? { ...item, ...patch } : item)));
        } catch (err) {
            props.alert({ title: 'Pipeline', type: 'error', message: err.message || 'Failed to move opportunity' });
        }
        setMovingId(null);
    };

    const visibleStages = hideClosed ? OPEN_STAGES : STAGES;

    return (
        <ProjectLayout>
            <div className="mp-page mp-crm">
                <span className="mp-kicker mp-kicker-crm">OPPORTUNITIES</span>
                <div className="flex justify-content-between align-items-start flex-wrap gap-3 mb-3">
                    <div>
                        <h1 className="mp-title">Pipeline board</h1>
                        <p className="mp-lead">
                            {totals.count} open deals · {money(totals.amount)} pipeline · {money(totals.weighted)} weighted
                        </p>
                    </div>
                    <div className="flex gap-2 flex-wrap align-items-center">
                        <span className="p-input-icon-left">
                            <i className="pi pi-search" />
                            <InputText value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search deals" />
                        </span>
                        <div className="flex align-items-center gap-2">
                            <Checkbox inputId="hideClosed" checked={hideClosed} onChange={(e) => setHideClosed(e.checked)} />
                            <label htmlFor="hideClosed">Hide closed</label>
                        </div>
                        <Button label="All opportunities" className="p-button-outlined" onClick={() => navigate('/app/opportunities')} />
                    </div>
                </div>
                {error ? <p className="text-red-600">{error}</p> : null}
                <div className="grid">
                    {visibleStages.map((stage) => {
                        const stageRows = filtered.filter((row) => row.stage === stage);
                        const stageTotal = stageRows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
                        return (
                            <div className="col" key={stage}>
                                <div className="mp-board-col">
                                    <div className="flex justify-content-between align-items-start mb-2 gap-1">
                                        <strong>{stage}</strong>
                                        <Tag value={`${stageRows.length}`} />
                                    </div>
                                    <div className="text-500 text-sm mb-2">{money(stageTotal)}</div>
                                    {stageRows.map((row) => (
                                        <div key={row._id} className="mp-board-card">
                                            <div className="font-semibold">{row.name}</div>
                                            <small className="text-500 block">
                                                {row.account?.name || 'No account'} · {money(row.amount)}
                                            </small>
                                            <small className="text-500 block">
                                                {row.probability || 0}% · {row.forecastCategory || 'Pipeline'} · {row.ownerName || 'Unassigned'}
                                            </small>
                                            {row.nextStep ? <small className="block mt-1">Next: {row.nextStep}</small> : null}
                                            <div className="flex gap-1 mt-2">
                                                <Button
                                                    icon="pi pi-arrow-left"
                                                    className="p-button-text p-button-sm"
                                                    disabled={movingId === row._id || STAGES.indexOf(stage) === 0}
                                                    onClick={() => move(row, -1)}
                                                />
                                                <Button
                                                    icon="pi pi-arrow-right"
                                                    className="p-button-text p-button-sm"
                                                    disabled={movingId === row._id || STAGES.indexOf(stage) === STAGES.length - 1}
                                                    onClick={() => move(row, 1)}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </ProjectLayout>
    );
};

const mapState = (state) => ({ user: state.auth.user });
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(CrmPipelinePage);
