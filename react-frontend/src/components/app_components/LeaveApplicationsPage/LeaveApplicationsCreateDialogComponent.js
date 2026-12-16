import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { InputNumber } from "primereact/inputnumber";
import { InputTextarea } from "primereact/inputtextarea";
const statusOptions = [
    {
        "name": "Draft",
        "value": "Draft"
    },
    {
        "name": "Pending",
        "value": "Pending"
    },
    {
        "name": "Approved",
        "value": "Approved"
    },
    {
        "name": "Rejected",
        "value": "Rejected"
    },
    {
        "name": "Cancelled",
        "value": "Cancelled"
    }
];

const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const LeaveApplicationsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [employee, setEmployee] = useState([])
const [leaveType, setLeaveType] = useState([])
const [approver, setApprover] = useState([])

    useEffect(() => {
        let init  = {status:"Pending"};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [employee,leaveType,approver], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.reference)) {
                error["reference"] = `Reference field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.employee)) {
                error["employee"] = `Employee field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.leaveType)) {
                error["leaveType"] = `Leave type field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.startDate)) {
                error["startDate"] = `Start date field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.endDate)) {
                error["endDate"] = `End date field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.days)) {
                error["days"] = `Days field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.status)) {
                error["status"] = `Status field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            reference: _entity?.reference,employee: _entity?.employee?._id,leaveType: _entity?.leaveType?._id,startDate: _entity?.startDate,endDate: _entity?.endDate,days: _entity?.days,reason: _entity?.reason,status: _entity?.status,approver: _entity?.approver?._id,decidedOn: _entity?.decidedOn,decisionNote: _entity?.decisionNote,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("leaveApplications").create(_data);
        const eagerResult = await client
            .service("leaveApplications")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "employee",
                    service : "employees",
                    select:["fullname"]},{
                    path : "leaveType",
                    service : "leaveTypes",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Leave applications updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Leave applications" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount employees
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
                    // on mount leaveTypes
                    client
                        .service("leaveTypes")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleLeaveTypesId } })
                        .then((res) => {
                            setLeaveType(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "LeaveTypes", type: "error", message: error.message || "Failed get leaveTypes" });
                        });
                }, []);

    
    
    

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
const leaveTypeOptions = leaveType.map((elem) => ({ name: elem.name, value: elem.value }));
const approverOptions = approver.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Leave applications" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="leaveApplications-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="reference">Reference:</label>
                <InputText id="reference" className="w-full mb-3 p-inputtext-sm" value={_entity?.reference} onChange={(e) => setValByKey("reference", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["reference"]) ? (
              <p className="m-0" key="error-reference">
                {error["reference"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="employee">Employee:</label>
                <Dropdown id="employee" value={_entity?.employee?._id} optionLabel="name" optionValue="value" options={employeeOptions} onChange={(e) => setValByKey("employee", {_id : e.value})}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["employee"]) ? (
              <p className="m-0" key="error-employee">
                {error["employee"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="leaveType">Leave type:</label>
                <Dropdown id="leaveType" value={_entity?.leaveType?._id} optionLabel="name" optionValue="value" options={leaveTypeOptions} onChange={(e) => setValByKey("leaveType", {_id : e.value})}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["leaveType"]) ? (
              <p className="m-0" key="error-leaveType">
                {error["leaveType"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="startDate">Start date:</label>
                <Calendar id="startDate"  value={_entity?.startDate ? new Date(_entity?.startDate) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("startDate", new Date(e.value))} showIcon showButtonBar  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["startDate"]) ? (
              <p className="m-0" key="error-startDate">
                {error["startDate"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="endDate">End date:</label>
                <Calendar id="endDate"  value={_entity?.endDate ? new Date(_entity?.endDate) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("endDate", new Date(e.value))} showIcon showButtonBar  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["endDate"]) ? (
              <p className="m-0" key="error-endDate">
                {error["endDate"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="days">Days:</label>
                <InputNumber tooltip="Use only numbers" id="days" className="w-full mb-3 p-inputtext-sm" value={_entity?.days} onValueChange={(e) => setValByKey("days", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["days"]) ? (
              <p className="m-0" key="error-days">
                {error["days"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="reason">Reason:</label>
                <InputTextarea id="reason" rows={5} cols={30} value={_entity?.reason} onChange={ (e) => setValByKey("reason", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["reason"]) ? (
              <p className="m-0" key="error-reason">
                {error["reason"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Status:</label>
                <Dropdown id="status" value={_entity?.status} options={statusOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("status", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["status"]) ? (
              <p className="m-0" key="error-status">
                {error["status"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="approver">Approver:</label>
                <Dropdown id="approver" value={_entity?.approver?._id} optionLabel="name" optionValue="value" options={approverOptions} onChange={(e) => setValByKey("approver", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["approver"]) ? (
              <p className="m-0" key="error-approver">
                {error["approver"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="decidedOn">Decided on:</label>
                <Calendar id="decidedOn"  value={_entity?.decidedOn ? new Date(_entity?.decidedOn) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("decidedOn", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["decidedOn"]) ? (
              <p className="m-0" key="error-decidedOn">
                {error["decidedOn"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="decisionNote">Decision note:</label>
                <InputTextarea id="decisionNote" rows={5} cols={30} value={_entity?.decisionNote} onChange={ (e) => setValByKey("decisionNote", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["decisionNote"]) ? (
              <p className="m-0" key="error-decisionNote">
                {error["decisionNote"]}
              </p>
            ) : null}
          </small>
            </div>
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

export default connect(mapState, mapDispatch)(LeaveApplicationsCreateDialogComponent);
