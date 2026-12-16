/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import { InputNumber } from 'primereact/inputnumber';
import { InputTextarea } from 'primereact/inputtextarea';
const statusOptions = [
    {
        "name": "Planned",
        "value": "Planned"
    },
    {
        "name": "Present",
        "value": "Present"
    },
    {
        "name": "Absent",
        "value": "Absent"
    },
    {
        "name": "Remote",
        "value": "Remote"
    },
    {
        "name": "On leave",
        "value": "On leave"
    },
    {
        "name": "Holiday",
        "value": "Holiday"
    }
];

const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
        if (Object.hasOwnProperty.call(errorObj.errors, key)) {
            const element = errorObj.errors[key];
            if (element?.message) {
                errMsg.push(element.message);
            }
        }
    }
    return errMsg.length ? errMsg : errorObj.message ? errorObj.message : null;
};

const WorkdaysEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [employee, setEmployee] = useState([])
const [leaveApplication, setLeaveApplication] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount employees
                    client
                        .service("employees")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleEmployeesId } })
                        .then((res) => {
                            setEmployee(res.data.map((e) => { return { name: e['fullname'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Employees", type: "error", message: error.message || "Failed get employees" });
                        });
                }, []);
 useEffect(() => {
                    //on mount leaveApplications
                    client
                        .service("leaveApplications")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleLeaveApplicationsId } })
                        .then((res) => {
                            setLeaveApplication(res.data.map((e) => { return { name: e['reference'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "LeaveApplications", type: "error", message: error.message || "Failed get leaveApplications" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            employee: _entity?.employee?._id,
workDate: _entity?.workDate,
status: _entity?.status,
startTime: _entity?.startTime,
endTime: _entity?.endTime,
hours: _entity?.hours,
leaveApplication: _entity?.leaveApplication?._id,
notes: _entity?.notes,
        };

        setLoading(true);
        try {
            
        await client.service("workdays").patch(_entity._id, _data);
        const eagerResult = await client
            .service("workdays")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "employee",
                    service : "employees",
                    select:["fullname"]},{
                    path : "leaveApplication",
                    service : "leaveApplications",
                    select:["reference"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info workdays updated successfully" });
        props.onEditResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to update info");
            props.alert({ type: "error", title: "Edit info", message: "Failed to update info" });
        }
        setLoading(false);
    };

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    const employeeOptions = employee.map((elem) => ({ name: elem.name, value: elem.value }));
const leaveApplicationOptions = leaveApplication.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Workdays" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="workdays-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="employee">Employee:</label>
                <Dropdown id="employee" value={_entity?.employee?._id} optionLabel="name" optionValue="value" options={employeeOptions} onChange={(e) => setValByKey("employee", {_id : e.value})}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["employee"]) && (
              <p className="m-0" key="error-employee">
                {error["employee"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="workDate">Work date:</label>
                <Calendar id="workDate" value={_entity?.workDate ? new Date(_entity?.workDate) : null} onChange={ (e) => setValByKey("workDate", new Date(e.value))} showIcon showButtonBar  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["workDate"]) && (
              <p className="m-0" key="error-workDate">
                {error["workDate"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Status:</label>
                <Dropdown id="status" value={_entity?.status} options={statusOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("status", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["status"]) && (
              <p className="m-0" key="error-status">
                {error["status"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="startTime">Start time:</label>
                <InputText id="startTime" className="w-full mb-3 p-inputtext-sm" value={_entity?.startTime} onChange={(e) => setValByKey("startTime", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["startTime"]) && (
              <p className="m-0" key="error-startTime">
                {error["startTime"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="endTime">End time:</label>
                <InputText id="endTime" className="w-full mb-3 p-inputtext-sm" value={_entity?.endTime} onChange={(e) => setValByKey("endTime", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["endTime"]) && (
              <p className="m-0" key="error-endTime">
                {error["endTime"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="hours">Hours:</label>
                <InputNumber tooltip="Use only numbers" id="hours" className="w-full mb-3 p-inputtext-sm" value={_entity?.hours} onValueChange={(e) => setValByKey("hours", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["hours"]) && (
              <p className="m-0" key="error-hours">
                {error["hours"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="leaveApplication">Leave application:</label>
                <Dropdown id="leaveApplication" value={_entity?.leaveApplication?._id} optionLabel="name" optionValue="value" options={leaveApplicationOptions} onChange={(e) => setValByKey("leaveApplication", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["leaveApplication"]) && (
              <p className="m-0" key="error-leaveApplication">
                {error["leaveApplication"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="notes">Notes:</label>
                <InputTextarea id="notes" rows={5} cols={30} value={_entity?.notes} onChange={ (e) => setValByKey("notes", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["notes"]) && (
              <p className="m-0" key="error-notes">
                {error["notes"]}
              </p>
            )}
          </small>
            </div>
                <div className="col-12">&nbsp;</div>
                <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(WorkdaysEditDialogComponent);
