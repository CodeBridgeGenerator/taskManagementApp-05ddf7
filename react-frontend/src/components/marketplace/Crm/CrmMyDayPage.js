import React, { useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);
const today = () => new Date().toISOString().slice(0, 10);

const CrmMyDayPage = (props) => {
    const navigate = useNavigate();
    const [rows, setRows] = useState([]);
    const [busyId, setBusyId] = useState(null);
    const [error, setError] = useState('');

    const load = async () => {
        const result = await client.service('activities').find({
            query: {
                status: 'Open',
                $limit: 200,
                $sort: { dueDate: 1 },
                $populate: [
                    { path: 'relatedAccount', service: 'crmAccounts', select: ['name'] },
                    { path: 'relatedOpportunity', service: 'opportunities', select: ['name'] }
                ]
            }
        });
        setRows(rowsOf(result));
    };

    useEffect(() => {
        load().catch((err) => setError(err.message || 'Failed to load activities'));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const groups = useMemo(() => {
        const day = today();
        const overdue = [];
        const dueToday = [];
        const upcoming = [];
        rows.forEach((row) => {
            const due = String(row.dueDate || '').slice(0, 10);
            if (!due) upcoming.push(row);
            else if (due < day) overdue.push(row);
            else if (due === day) dueToday.push(row);
            else upcoming.push(row);
        });
        return { overdue, dueToday, upcoming: upcoming.slice(0, 10) };
    }, [rows]);

    const complete = async (row) => {
        setBusyId(row._id);
        try {
            await client.service('activities').patch(row._id, { status: 'Completed', updatedBy: props.user?._id });
            setRows((current) => current.filter((item) => item._id !== row._id));
            props.alert({ title: 'Activity', type: 'success', message: 'Marked completed.' });
        } catch (err) {
            props.alert({ title: 'Activity', type: 'error', message: err.message || 'Failed to complete activity' });
        } finally {
            setBusyId(null);
        }
    };

    const renderList = (title, list, empty) => (
        <div className="mp-panel mb-3">
            <h3 className="mt-0">
                {title} <Tag value={String(list.length)} />
            </h3>
            {list.map((row) => (
                <div className="mp-row" key={row._id}>
                    <span>
                        <strong>{row.subject}</strong>
                        <div className="text-500 text-sm">
                            {row.activityType} · {row.priority} · {row.ownerName || 'Unassigned'}
                            {row.relatedAccount?.name ? ` · ${row.relatedAccount.name}` : ''}
                            {row.relatedOpportunity?.name ? ` · ${row.relatedOpportunity.name}` : ''}
                        </div>
                        {row.dueDate ? <div className="text-500 text-sm">Due {String(row.dueDate).slice(0, 10)}</div> : null}
                    </span>
                    <Button label="Complete" icon="pi pi-check" className="p-button-sm" loading={busyId === row._id} onClick={() => complete(row)} />
                </div>
            ))}
            {list.length === 0 ? <p className="text-600">{empty}</p> : null}
        </div>
    );

    return (
        <ProjectLayout>
            <div className="mp-page mp-crm">
                <span className="mp-kicker mp-kicker-crm">ACTIVITIES</span>
                <div className="flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                    <div>
                        <h1 className="mp-title">My day</h1>
                        <p className="mp-lead">Overdue and today&apos;s calls, meetings, and tasks — clear your list like Salesforce.</p>
                    </div>
                    <div className="flex gap-2">
                        <Button label="Log activity" icon="pi pi-plus" onClick={() => navigate('/app/activities')} />
                        <Button label="All activities" className="p-button-outlined" onClick={() => navigate('/app/activities')} />
                    </div>
                </div>
                {error ? <p className="text-red-600">{error}</p> : null}
                {renderList('Overdue', groups.overdue, 'Nothing overdue.')}
                {renderList('Due today', groups.dueToday, 'No activities due today.')}
                {renderList('Upcoming', groups.upcoming, 'No upcoming open activities.')}
            </div>
        </ProjectLayout>
    );
};

const mapState = (state) => ({ user: state.auth.user });
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(CrmMyDayPage);
