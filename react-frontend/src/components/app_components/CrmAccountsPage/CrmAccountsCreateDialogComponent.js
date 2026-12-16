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
import { InputNumber } from "primereact/inputnumber";
import { InputTextarea } from "primereact/inputtextarea";
const accountTypeOptions = [
    {
        "name": "Customer",
        "value": "Customer"
    },
    {
        "name": "Prospect",
        "value": "Prospect"
    },
    {
        "name": "Partner",
        "value": "Partner"
    },
    {
        "name": "Competitor",
        "value": "Competitor"
    },
    {
        "name": "Other",
        "value": "Other"
    }
];
const industryOptions = [
    {
        "name": "Technology",
        "value": "Technology"
    },
    {
        "name": "Manufacturing",
        "value": "Manufacturing"
    },
    {
        "name": "Finance",
        "value": "Finance"
    },
    {
        "name": "Healthcare",
        "value": "Healthcare"
    },
    {
        "name": "Retail",
        "value": "Retail"
    },
    {
        "name": "Other",
        "value": "Other"
    }
];
const slaOptions = [
    {
        "name": "Gold",
        "value": "Gold"
    },
    {
        "name": "Silver",
        "value": "Silver"
    },
    {
        "name": "Bronze",
        "value": "Bronze"
    },
    {
        "name": "None",
        "value": "None"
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

const CrmAccountsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        let init  = {accountType:"Prospect",sla:"None"};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.name)) {
                error["name"] = `Account name field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            name: _entity?.name,accountNumber: _entity?.accountNumber,accountType: _entity?.accountType,industry: _entity?.industry,website: _entity?.website,phone: _entity?.phone,annualRevenue: _entity?.annualRevenue,employees: _entity?.employees,billingStreet: _entity?.billingStreet,billingCity: _entity?.billingCity,billingCountry: _entity?.billingCountry,ownerName: _entity?.ownerName,sla: _entity?.sla,description: _entity?.description,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("crmAccounts").create(_data);
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Accounts created successfully" });
        props.onCreateResult(result);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Accounts" });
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

    

    return (
        <Dialog header="Create Accounts" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="crmAccounts-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="name">Account name:</label>
                <InputText id="name" className="w-full mb-3 p-inputtext-sm" value={_entity?.name} onChange={(e) => setValByKey("name", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["name"]) ? (
              <p className="m-0" key="error-name">
                {error["name"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="accountNumber">Account number:</label>
                <InputText id="accountNumber" className="w-full mb-3 p-inputtext-sm" value={_entity?.accountNumber} onChange={(e) => setValByKey("accountNumber", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["accountNumber"]) ? (
              <p className="m-0" key="error-accountNumber">
                {error["accountNumber"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="accountType">Type:</label>
                <Dropdown id="accountType" value={_entity?.accountType} options={accountTypeOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("accountType", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["accountType"]) ? (
              <p className="m-0" key="error-accountType">
                {error["accountType"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="industry">Industry:</label>
                <Dropdown id="industry" value={_entity?.industry} options={industryOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("industry", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["industry"]) ? (
              <p className="m-0" key="error-industry">
                {error["industry"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="website">Website:</label>
                <InputText id="website" className="w-full mb-3 p-inputtext-sm" value={_entity?.website} onChange={(e) => setValByKey("website", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["website"]) ? (
              <p className="m-0" key="error-website">
                {error["website"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="phone">Phone:</label>
                <InputText id="phone" className="w-full mb-3 p-inputtext-sm" value={_entity?.phone} onChange={(e) => setValByKey("phone", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["phone"]) ? (
              <p className="m-0" key="error-phone">
                {error["phone"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="annualRevenue">Annual revenue:</label>
                <InputNumber tooltip="Use only numbers" id="annualRevenue" className="w-full mb-3 p-inputtext-sm" value={_entity?.annualRevenue} onValueChange={(e) => setValByKey("annualRevenue", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["annualRevenue"]) ? (
              <p className="m-0" key="error-annualRevenue">
                {error["annualRevenue"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="employees">Employees:</label>
                <InputNumber tooltip="Use only numbers" id="employees" className="w-full mb-3 p-inputtext-sm" value={_entity?.employees} onValueChange={(e) => setValByKey("employees", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["employees"]) ? (
              <p className="m-0" key="error-employees">
                {error["employees"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="billingStreet">Billing street:</label>
                <InputText id="billingStreet" className="w-full mb-3 p-inputtext-sm" value={_entity?.billingStreet} onChange={(e) => setValByKey("billingStreet", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["billingStreet"]) ? (
              <p className="m-0" key="error-billingStreet">
                {error["billingStreet"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="billingCity">Billing city:</label>
                <InputText id="billingCity" className="w-full mb-3 p-inputtext-sm" value={_entity?.billingCity} onChange={(e) => setValByKey("billingCity", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["billingCity"]) ? (
              <p className="m-0" key="error-billingCity">
                {error["billingCity"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="billingCountry">Billing country:</label>
                <InputText id="billingCountry" className="w-full mb-3 p-inputtext-sm" value={_entity?.billingCountry} onChange={(e) => setValByKey("billingCountry", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["billingCountry"]) ? (
              <p className="m-0" key="error-billingCountry">
                {error["billingCountry"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="ownerName">Account owner:</label>
                <InputText id="ownerName" className="w-full mb-3 p-inputtext-sm" value={_entity?.ownerName} onChange={(e) => setValByKey("ownerName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["ownerName"]) ? (
              <p className="m-0" key="error-ownerName">
                {error["ownerName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="sla">SLA:</label>
                <Dropdown id="sla" value={_entity?.sla} options={slaOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("sla", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["sla"]) ? (
              <p className="m-0" key="error-sla">
                {error["sla"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="description">Description:</label>
                <InputTextarea id="description" rows={5} cols={30} value={_entity?.description} onChange={ (e) => setValByKey("description", e.target.value)} autoResize  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["description"]) ? (
              <p className="m-0" key="error-description">
                {error["description"]}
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

export default connect(mapState, mapDispatch)(CrmAccountsCreateDialogComponent);
