import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { InputTextarea } from "primereact/inputtextarea";
const stageOptions = [
    {
        "name": "Prospecting",
        "value": "Prospecting"
    },
    {
        "name": "Qualification",
        "value": "Qualification"
    },
    {
        "name": "Needs Analysis",
        "value": "Needs Analysis"
    },
    {
        "name": "Proposal",
        "value": "Proposal"
    },
    {
        "name": "Negotiation",
        "value": "Negotiation"
    },
    {
        "name": "Closed Won",
        "value": "Closed Won"
    },
    {
        "name": "Closed Lost",
        "value": "Closed Lost"
    }
];
const forecastCategoryOptions = [
    {
        "name": "Pipeline",
        "value": "Pipeline"
    },
    {
        "name": "Best Case",
        "value": "Best Case"
    },
    {
        "name": "Commit",
        "value": "Commit"
    },
    {
        "name": "Closed",
        "value": "Closed"
    },
    {
        "name": "Omitted",
        "value": "Omitted"
    }
];
const opportunityTypeOptions = [
    {
        "name": "New Business",
        "value": "New Business"
    },
    {
        "name": "Existing Business",
        "value": "Existing Business"
    },
    {
        "name": "Renewal",
        "value": "Renewal"
    }
];
const leadSourceOptions = [
    {
        "name": "Web",
        "value": "Web"
    },
    {
        "name": "Phone Inquiry",
        "value": "Phone Inquiry"
    },
    {
        "name": "Partner Referral",
        "value": "Partner Referral"
    },
    {
        "name": "Purchased List",
        "value": "Purchased List"
    },
    {
        "name": "Event",
        "value": "Event"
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
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const OpportunitiesCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [account, setAccount] = useState([])

    useEffect(() => {
        let init  = {stage:"Prospecting",forecastCategory:"Pipeline",closeDate:new Date()};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [account], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
          
            if (_.isEmpty(_entity?.name)) {
                error["name"] = `Opportunity name field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.amount)) {
                error["amount"] = `Amount field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.stage)) {
                error["stage"] = `Stage field is required`;
                ret = false;
            }
  
            if (_.isEmpty(_entity?.closeDate)) {
                error["closeDate"] = `Close date field is required`;
                ret = false;
            }
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            name: _entity?.name,amount: _entity?.amount,stage: _entity?.stage,forecastCategory: _entity?.forecastCategory,probability: _entity?.probability,closeDate: _entity?.closeDate,opportunityType: _entity?.opportunityType,leadSource: _entity?.leadSource,nextStep: _entity?.nextStep,competitor: _entity?.competitor,ownerName: _entity?.ownerName,description: _entity?.description,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("opportunities").create(_data);
        const eagerResult = await client
            .service("opportunities")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "account",
                    service : "crmAccounts",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Opportunities updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Opportunities" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount crmAccounts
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
        <Dialog header="Create Opportunities" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="opportunities-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="name">Opportunity name:</label>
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
                <label htmlFor="account">Account:</label>
                <InputText id="account" className="w-full mb-3 p-inputtext-sm" value={_entity?.account} onChange={(e) => setValByKey("account", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["account"]) ? (
              <p className="m-0" key="error-account">
                {error["account"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="amount">Amount:</label>
                <InputNumber tooltip="Use only numbers" id="amount" className="w-full mb-3 p-inputtext-sm" value={_entity?.amount} onValueChange={(e) => setValByKey("amount", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["amount"]) ? (
              <p className="m-0" key="error-amount">
                {error["amount"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="stage">Stage:</label>
                <Dropdown id="stage" value={_entity?.stage} options={stageOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("stage", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["stage"]) ? (
              <p className="m-0" key="error-stage">
                {error["stage"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="forecastCategory">Forecast category:</label>
                <Dropdown id="forecastCategory" value={_entity?.forecastCategory} options={forecastCategoryOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("forecastCategory", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["forecastCategory"]) ? (
              <p className="m-0" key="error-forecastCategory">
                {error["forecastCategory"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="probability">Probability %:</label>
                <InputNumber tooltip="Use only numbers" id="probability" className="w-full mb-3 p-inputtext-sm" value={_entity?.probability} onValueChange={(e) => setValByKey("probability", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["probability"]) ? (
              <p className="m-0" key="error-probability">
                {error["probability"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="closeDate">Close date:</label>
                <Calendar id="closeDate" value={_entity?.closeDate} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("closeDate", new Date(e.value))} showIcon showButtonBar  inline showWeek  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["closeDate"]) ? (
              <p className="m-0" key="error-closeDate">
                {error["closeDate"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="opportunityType">Type:</label>
                <Dropdown id="opportunityType" value={_entity?.opportunityType} options={opportunityTypeOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("opportunityType", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["opportunityType"]) ? (
              <p className="m-0" key="error-opportunityType">
                {error["opportunityType"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="leadSource">Lead source:</label>
                <Dropdown id="leadSource" value={_entity?.leadSource} options={leadSourceOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("leadSource", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["leadSource"]) ? (
              <p className="m-0" key="error-leadSource">
                {error["leadSource"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="nextStep">Next step:</label>
                <InputText id="nextStep" className="w-full mb-3 p-inputtext-sm" value={_entity?.nextStep} onChange={(e) => setValByKey("nextStep", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["nextStep"]) ? (
              <p className="m-0" key="error-nextStep">
                {error["nextStep"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="competitor">Main competitor:</label>
                <InputText id="competitor" className="w-full mb-3 p-inputtext-sm" value={_entity?.competitor} onChange={(e) => setValByKey("competitor", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["competitor"]) ? (
              <p className="m-0" key="error-competitor">
                {error["competitor"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="ownerName">Opportunity owner:</label>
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

export default connect(mapState, mapDispatch)(OpportunitiesCreateDialogComponent);
