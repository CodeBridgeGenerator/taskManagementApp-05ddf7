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
import { InputTextarea } from 'primereact/inputtextarea';
const activityTypeOptions = [
    {
        "name": "Call",
        "value": "Call"
    },
    {
        "name": "Meeting",
        "value": "Meeting"
    },
    {
        "name": "Task",
        "value": "Task"
    },
    {
        "name": "Email",
        "value": "Email"
    }
];
const statusOptions = [
    {
        "name": "Open",
        "value": "Open"
    },
    {
        "name": "Completed",
        "value": "Completed"
    },
    {
        "name": "Cancelled",
        "value": "Cancelled"
    }
];
const priorityOptions = [
    {
        "name": "High",
        "value": "High"
    },
    {
        "name": "Normal",
        "value": "Normal"
    },
    {
        "name": "Low",
        "value": "Low"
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

const ActivitiesEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [relatedAccount, setRelatedAccount] = useState([])
const [relatedOpportunity, setRelatedOpportunity] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount crmAccounts
                    client
                        .service("crmAccounts")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCrmAccountsId } })
                        .then((res) => {
                            setRelatedAccount(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "CrmAccounts", type: "error", message: error.message || "Failed get crmAccounts" });
                        });
                }, []);
 useEffect(() => {
                    //on mount opportunities
                    client
                        .service("opportunities")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleOpportunitiesId } })
                        .then((res) => {
                            setRelatedOpportunity(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Opportunities", type: "error", message: error.message || "Failed get opportunities" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            subject: _entity?.subject,
activityType: _entity?.activityType,
status: _entity?.status,
priority: _entity?.priority,
dueDate: _entity?.dueDate,
relatedContact: _entity?.relatedContact,
ownerName: _entity?.ownerName,
description: _entity?.description,
        };

        setLoading(true);
        try {
            
        await client.service("activities").patch(_entity._id, _data);
        const eagerResult = await client
            .service("activities")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "relatedAccount",
                    service : "crmAccounts",
                    select:["name"]},{
                    path : "relatedOpportunity",
                    service : "opportunities",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info activities updated successfully" });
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

    const relatedAccountOptions = relatedAccount.map((elem) => ({ name: elem.name, value: elem.value }));
const relatedOpportunityOptions = relatedOpportunity.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Activities" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="activities-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="subject">Subject:</label>
                <InputText id="subject" className="w-full mb-3 p-inputtext-sm" value={_entity?.subject} onChange={(e) => setValByKey("subject", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["subject"]) && (
              <p className="m-0" key="error-subject">
                {error["subject"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="activityType">Type:</label>
                <Dropdown id="activityType" value={_entity?.activityType} options={activityTypeOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("activityType", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["activityType"]) && (
              <p className="m-0" key="error-activityType">
                {error["activityType"]}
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
                <label htmlFor="priority">Priority:</label>
                <Dropdown id="priority" value={_entity?.priority} options={priorityOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("priority", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["priority"]) && (
              <p className="m-0" key="error-priority">
                {error["priority"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="dueDate">Due date:</label>
                <Calendar id="dueDate" value={_entity?.dueDate ? new Date(_entity?.dueDate) : null} onChange={ (e) => setValByKey("dueDate", new Date(e.value))} showIcon showButtonBar  inline showWeek  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["dueDate"]) && (
              <p className="m-0" key="error-dueDate">
                {error["dueDate"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="relatedAccount">Related account:</label>
                <InputText id="relatedAccount" className="w-full mb-3 p-inputtext-sm" value={_entity?.relatedAccount} onChange={(e) => setValByKey("relatedAccount", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["relatedAccount"]) && (
              <p className="m-0" key="error-relatedAccount">
                {error["relatedAccount"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="relatedOpportunity">Related opportunity:</label>
                <InputText id="relatedOpportunity" className="w-full mb-3 p-inputtext-sm" value={_entity?.relatedOpportunity} onChange={(e) => setValByKey("relatedOpportunity", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["relatedOpportunity"]) && (
              <p className="m-0" key="error-relatedOpportunity">
                {error["relatedOpportunity"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="relatedContact">Related contact:</label>
                <InputText id="relatedContact" className="w-full mb-3 p-inputtext-sm" value={_entity?.relatedContact} onChange={(e) => setValByKey("relatedContact", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["relatedContact"]) && (
              <p className="m-0" key="error-relatedContact">
                {error["relatedContact"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="ownerName">Assigned to:</label>
                <InputText id="ownerName" className="w-full mb-3 p-inputtext-sm" value={_entity?.ownerName} onChange={(e) => setValByKey("ownerName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["ownerName"]) && (
              <p className="m-0" key="error-ownerName">
                {error["ownerName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="description">Comments:</label>
                <InputTextarea id="description" rows={5} cols={30} value={_entity?.description} onChange={ (e) => setValByKey("description", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["description"]) && (
              <p className="m-0" key="error-description">
                {error["description"]}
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

export default connect(mapState, mapDispatch)(ActivitiesEditDialogComponent);
