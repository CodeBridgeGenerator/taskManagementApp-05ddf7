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
import { InputTextarea } from 'primereact/inputtextarea';
const statusOptions = [
    {
        "name": "New",
        "value": "New"
    },
    {
        "name": "Working",
        "value": "Working"
    },
    {
        "name": "Escalated",
        "value": "Escalated"
    },
    {
        "name": "Closed",
        "value": "Closed"
    }
];
const priorityOptions = [
    {
        "name": "High",
        "value": "High"
    },
    {
        "name": "Medium",
        "value": "Medium"
    },
    {
        "name": "Low",
        "value": "Low"
    }
];
const originOptions = [
    {
        "name": "Email",
        "value": "Email"
    },
    {
        "name": "Phone",
        "value": "Phone"
    },
    {
        "name": "Web",
        "value": "Web"
    },
    {
        "name": "Chat",
        "value": "Chat"
    }
];
const typeOptions = [
    {
        "name": "Problem",
        "value": "Problem"
    },
    {
        "name": "Feature Request",
        "value": "Feature Request"
    },
    {
        "name": "Question",
        "value": "Question"
    },
    {
        "name": "Other",
        "value": "Other"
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

const CasesEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [account, setAccount] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount crmAccounts
                    client
                        .service("crmAccounts")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCrmAccountsId } })
                        .then((res) => {
                            setAccount(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "CrmAccounts", type: "error", message: error.message || "Failed get crmAccounts" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            caseNumber: _entity?.caseNumber,
subject: _entity?.subject,
status: _entity?.status,
priority: _entity?.priority,
origin: _entity?.origin,
type: _entity?.type,
contactName: _entity?.contactName,
ownerName: _entity?.ownerName,
description: _entity?.description,
        };

        setLoading(true);
        try {
            
        await client.service("cases").patch(_entity._id, _data);
        const eagerResult = await client
            .service("cases")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "account",
                    service : "crmAccounts",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info cases updated successfully" });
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

    const accountOptions = account.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Cases" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="cases-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="caseNumber">Case number:</label>
                <InputText id="caseNumber" className="w-full mb-3 p-inputtext-sm" value={_entity?.caseNumber} onChange={(e) => setValByKey("caseNumber", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["caseNumber"]) && (
              <p className="m-0" key="error-caseNumber">
                {error["caseNumber"]}
              </p>
            )}
          </small>
            </div>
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
                <Dropdown id="priority" value={_entity?.priority} options={priorityOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("priority", e.value)}  required  />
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
                <label htmlFor="origin">Case origin:</label>
                <Dropdown id="origin" value={_entity?.origin} options={originOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("origin", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["origin"]) && (
              <p className="m-0" key="error-origin">
                {error["origin"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="type">Type:</label>
                <Dropdown id="type" value={_entity?.type} options={typeOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("type", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["type"]) && (
              <p className="m-0" key="error-type">
                {error["type"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="account">Account:</label>
                <InputText id="account" className="w-full mb-3 p-inputtext-sm" value={_entity?.account} onChange={(e) => setValByKey("account", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["account"]) && (
              <p className="m-0" key="error-account">
                {error["account"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="contactName">Contact name:</label>
                <InputText id="contactName" className="w-full mb-3 p-inputtext-sm" value={_entity?.contactName} onChange={(e) => setValByKey("contactName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contactName"]) && (
              <p className="m-0" key="error-contactName">
                {error["contactName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="ownerName">Case owner:</label>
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
                <label htmlFor="description">Description:</label>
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

export default connect(mapState, mapDispatch)(CasesEditDialogComponent);
