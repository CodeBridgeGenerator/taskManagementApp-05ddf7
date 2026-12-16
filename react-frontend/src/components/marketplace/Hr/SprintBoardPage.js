import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const COLUMNS = ['Backlog', 'To do', 'In progress', 'In review', 'Done'];
const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);

const SprintBoardPage = (props) => {
    const [sprints, setSprints] = useState([]);
    const [sprintId, setSprintId] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [movingId, setMovingId] = useState(null);

    const load = async (selectedId) => {
        const sprintResult = await client.service('sprints').find({
            query: { $limit: 100, $sort: { startDate: -1 } }
        });
        const sprintRows = rowsOf(sprintResult);
        const active = sprintRows.find((sprint) => sprint.status === 'Active');
        const currentId = selectedId || sprintId || active?._id || sprintRows[0]?._id || null;
        setSprints(sprintRows);
        setSprintId(currentId);

        if (!currentId) {
            setTasks([]);
            return;
        }

        const taskResult = await client.service('tasks').find({
            query: {
                sprint: currentId,
                $limit: 300,
                $sort: { priority: 1 },
                $populate: [{ path: 'assignee', service: 'employees', select: ['fullname'] }]
            }
        });
        setTasks(rowsOf(taskResult));
    };

    useEffect(() => {
        load().catch((error) => {
            props.alert({ title: 'Sprint board', type: 'error', message: error.message || 'Failed to load the board' });
        });
    }, []);

    const move = async (task, direction) => {
        const index = COLUMNS.indexOf(task.status);
        const next = COLUMNS[index + direction];
        if (!next) return;
        setMovingId(task._id);
        try {
            await client.service('tasks').patch(task._id, { status: next, updatedBy: props.user?._id });
            setTasks((current) => current.map((row) => (row._id === task._id ? { ...row, status: next } : row)));
        } catch (error) {
            props.alert({ title: 'Task', type: 'error', message: error.message || 'Failed to move the task' });
        }
        setMovingId(null);
    };

    return (
        <ProjectLayout>
            <div className="mp-page">
                <div className="flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <h1 className="mp-title m-0">Sprint board</h1>
                    <Dropdown
                        value={sprintId}
                        options={sprints.map((sprint) => ({ label: `${sprint.name} · ${sprint.status}`, value: sprint._id }))}
                        onChange={(event) => {
                            setSprintId(event.value);
                            load(event.value).catch((error) => {
                                props.alert({ title: 'Sprint board', type: 'error', message: error.message || 'Failed to load tasks' });
                            });
                        }}
                        placeholder="Choose a sprint"
                        style={{ minWidth: '16rem' }}
                    />
                </div>
                {sprints.length === 0 ? <p>Create a sprint before adding tasks to the board.</p> : null}
                <div className="grid">
                    {COLUMNS.map((column) => (
                        <div className="col" key={column}>
                            <div className="mp-board-col">
                                <strong>{column}</strong>
                                {tasks
                                    .filter((task) => task.status === column)
                                    .map((task) => (
                                        <div key={task._id} className="mp-board-card">
                                            <div>{task.title || task.name || 'Task'}</div>
                                            <small className="text-500">{task.assignee?.fullname || 'Unassigned'}</small>
                                            <div className="flex gap-1 mt-2">
                                                <Button icon="pi pi-arrow-left" className="p-button-text p-button-sm" disabled={movingId === task._id || COLUMNS.indexOf(column) === 0} onClick={() => move(task, -1)} />
                                                <Button icon="pi pi-arrow-right" className="p-button-text p-button-sm" disabled={movingId === task._id || COLUMNS.indexOf(column) === COLUMNS.length - 1} onClick={() => move(task, 1)} />
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </ProjectLayout>
    );
};

const mapState = (state) => ({ user: state.auth.user });
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(SprintBoardPage);
