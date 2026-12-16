import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const cardStyle = {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '16px',
    background: '#fff',
    minHeight: '96px'
};

const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);

const HrOverviewPage = (props) => {
    const navigate = useNavigate();
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;
        const today = new Date().toISOString().slice(0, 10);
        const next = new Date(`${today}T00:00:00Z`);
        next.setUTCDate(next.getUTCDate() + 1);

        const load = async () => {
            const [leave, attendance, sprints, tasks, employees] = await Promise.all([
                client.service('leaveApplications').find({
                    query: {
                        $limit: 200,
                        $sort: { createdAt: -1 },
                        $populate: [
                            { path: 'employee', service: 'employees', select: ['fullname'] },
                            { path: 'leaveType', service: 'leaveTypes', select: ['name'] }
                        ]
                    }
                }),
                client.service('workdays').find({
                    query: {
                        $limit: 200,
                        workDate: { $gte: `${today}T00:00:00.000Z`, $lt: next.toISOString() },
                        $populate: [{ path: 'employee', service: 'employees', select: ['fullname'] }]
                    }
                }),
                client.service('sprints').find({ query: { status: 'Active', $limit: 1, $sort: { startDate: -1 } } }),
                client.service('tasks').find({
                    query: {
                        $limit: 300,
                        $populate: [{ path: 'assignee', service: 'employees', select: ['fullname'] }]
                    }
                }),
                client.service('employees').find({ query: { $limit: 0 } })
            ]);

            if (cancelled) return;
            const leaveRows = rowsOf(leave);
            const taskRows = rowsOf(tasks);
            const activeSprint = rowsOf(sprints)[0] || null;
            const sprintTasks = activeSprint
                ? taskRows.filter((task) => String(task.sprint) === String(activeSprint._id) || String(task.sprint?._id) === String(activeSprint._id))
                : [];

            setSummary({
                employees: employees.total || rowsOf(employees).length,
                pending: leaveRows.filter((row) => row.status === 'Pending'),
                onLeave: rowsOf(attendance).filter((row) => row.status === 'On leave'),
                present: rowsOf(attendance).filter((row) => row.status === 'Present' || row.status === 'Remote'),
                activeSprint,
                openTasks: sprintTasks.filter((task) => task.status !== 'Done').length,
                doneTasks: sprintTasks.filter((task) => task.status === 'Done').length
            });
        };

        load().catch((loadError) => {
            if (!cancelled) setError(loadError.message || 'The HR summary could not be loaded.');
        });

        return () => {
            cancelled = true;
        };
    }, []);

    const cards = summary
        ? [
              { label: 'Employees', value: summary.employees, to: '/cbAdmin/employees' },
              { label: 'Leave waiting', value: summary.pending.length, to: '/app/leaveApplications' },
              { label: 'Present or remote today', value: summary.present.length, to: '/app/workdays' },
              { label: 'On leave today', value: summary.onLeave.length, to: '/app/workdays' }
          ]
        : [];

    return (
        <ProjectLayout>
            <div className="mp-page">
                <span className="mp-kicker mp-kicker-hr">HR</span>
                <div className="flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                    <div>
                        <h1 className="mp-title">HR workspace</h1>
                        <p className="mp-lead">Decide leave, see who is in today, and run the active sprint.</p>
                    </div>
                    <Button label="Leave inbox" icon="pi pi-inbox" onClick={() => navigate('/app/leaveApplications')} />
                </div>

                {error ? <p className="text-red-600">{error}</p> : null}

                <div className="grid">
                    {cards.map((card) => (
                        <div className="col-12 md:col-3" key={card.label}>
                            <button type="button" onClick={() => navigate(card.to)} style={{ ...cardStyle, width: '100%', textAlign: 'left', cursor: 'pointer' }}>
                                <div className="text-500 text-sm">{card.label}</div>
                                <div className="text-3xl font-semibold mt-2">{card.value}</div>
                            </button>
                        </div>
                    ))}
                </div>

                <div className="grid mt-2">
                    <div className="col-12 md:col-7">
                        <div style={cardStyle}>
                            <h3 className="mt-0">Leave to decide</h3>
                            {summary && summary.pending.length === 0 ? <p className="text-600">No leave is waiting for a decision.</p> : null}
                            {(summary?.pending || []).slice(0, 6).map((row) => (
                                <div key={row._id} className="flex justify-content-between py-2" style={{ borderTop: '1px solid #f3f4f6' }}>
                                    <span>
                                        {row.employee?.fullname || 'Employee'} · {row.leaveType?.name || 'Leave'} · {row.days} weekdays
                                    </span>
                                    <Button label="Open" className="p-button-text p-button-sm" onClick={() => navigate('/app/leaveApplications')} />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="col-12 md:col-5">
                        <div style={cardStyle}>
                            <h3 className="mt-0">Active sprint</h3>
                            {summary?.activeSprint ? (
                                <>
                                    <p className="text-xl font-semibold mb-1">{summary.activeSprint.name}</p>
                                    <p className="text-600 mt-0">{summary.activeSprint.goal || 'No goal yet.'}</p>
                                    <p>
                                        {summary.doneTasks} done · {summary.openTasks} still open
                                    </p>
                                    <Button label="Open board" onClick={() => navigate('/app/sprint-board')} />
                                </>
                            ) : (
                                <>
                                    <p className="text-600">No sprint is active.</p>
                                    <Button label="Sprints" className="p-button-outlined" onClick={() => navigate('/app/sprints')} />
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

export default connect(mapState, mapDispatch)(HrOverviewPage);
