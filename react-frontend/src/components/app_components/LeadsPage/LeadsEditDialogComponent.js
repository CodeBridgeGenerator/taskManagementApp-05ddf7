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
import { InputNumber } from 'primereact/inputnumber';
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
        "name": "Nurturing",
        "value": "Nurturing"
    },
    {
        "name": "Qualified",
        "value": "Qualified"
    },
    {
        "name": "Unqualified",
        "value": "Unqualified"
    }
];
const sourceOptions = [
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
const ratingOptions = [
    {
        "name": "Hot",
        "value": "Hot"
    },
    {
        "name": "Warm",
        "value": "Warm"
    },
    {
        "name": "Cold",
        "value": "Cold"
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

const LeadsEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

    

    const onSave = async () => {
        let _data = {
            fullName: _entity?.fullName,
company: _entity?.company,
email: _entity?.email,
phone: _entity?.phone,
mobile: _entity?.mobile,
title: _entity?.title,
status: _entity?.status,
source: _entity?.source,
rating: _entity?.rating,
industry: _entity?.industry,
annualRevenue: _entity?.annualRevenue,
numberOfEmployees: _entity?.numberOfEmployees,
street: _entity?.street,
city: _entity?.city,
country: _entity?.country,
ownerName: _entity?.ownerName,
notes: _entity?.notes,
        };

        setLoading(true);
        try {
            
        const result = await client.service("leads").patch(_entity._id, _data);
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info leads updated successfully" });
        props.onEditResult(result);
        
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

    

    return (
        <Dialog header="Edit Leads" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="leads-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="fullName">Full name:</label>
                <InputText id="fullName" className="w-full mb-3 p-inputtext-sm" value={_entity?.fullName} onChange={(e) => setValByKey("fullName", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["fullName"]) && (
              <p className="m-0" key="error-fullName">
                {error["fullName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="company">Company:</label>
                <InputText id="company" className="w-full mb-3 p-inputtext-sm" value={_entity?.company} onChange={(e) => setValByKey("company", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["company"]) && (
              <p className="m-0" key="error-company">
                {error["company"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="email">Email:</label>
                <InputText id="email" className="w-full mb-3 p-inputtext-sm" value={_entity?.email} onChange={(e) => setValByKey("email", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["email"]) && (
              <p className="m-0" key="error-email">
                {error["email"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="phone">Phone:</label>
                <InputText id="phone" className="w-full mb-3 p-inputtext-sm" value={_entity?.phone} onChange={(e) => setValByKey("phone", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["phone"]) && (
              <p className="m-0" key="error-phone">
                {error["phone"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="mobile">Mobile:</label>
                <InputText id="mobile" className="w-full mb-3 p-inputtext-sm" value={_entity?.mobile} onChange={(e) => setValByKey("mobile", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["mobile"]) && (
              <p className="m-0" key="error-mobile">
                {error["mobile"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="title">Title:</label>
                <InputText id="title" className="w-full mb-3 p-inputtext-sm" value={_entity?.title} onChange={(e) => setValByKey("title", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["title"]) && (
              <p className="m-0" key="error-title">
                {error["title"]}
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
                <label htmlFor="source">Lead source:</label>
                <Dropdown id="source" value={_entity?.source} options={sourceOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("source", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["source"]) && (
              <p className="m-0" key="error-source">
                {error["source"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="rating">Rating:</label>
                <Dropdown id="rating" value={_entity?.rating} options={ratingOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("rating", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["rating"]) && (
              <p className="m-0" key="error-rating">
                {error["rating"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="industry">Industry:</label>
                <Dropdown id="industry" value={_entity?.industry} options={industryOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("industry", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["industry"]) && (
              <p className="m-0" key="error-industry">
                {error["industry"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="annualRevenue">Annual revenue:</label>
                <InputNumber tooltip="Use only numbers" id="annualRevenue" className="w-full mb-3 p-inputtext-sm" value={_entity?.annualRevenue} onValueChange={(e) => setValByKey("annualRevenue", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["annualRevenue"]) && (
              <p className="m-0" key="error-annualRevenue">
                {error["annualRevenue"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="numberOfEmployees">Employees:</label>
                <InputNumber tooltip="Use only numbers" id="numberOfEmployees" className="w-full mb-3 p-inputtext-sm" value={_entity?.numberOfEmployees} onValueChange={(e) => setValByKey("numberOfEmployees", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["numberOfEmployees"]) && (
              <p className="m-0" key="error-numberOfEmployees">
                {error["numberOfEmployees"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="street">Street:</label>
                <InputText id="street" className="w-full mb-3 p-inputtext-sm" value={_entity?.street} onChange={(e) => setValByKey("street", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["street"]) && (
              <p className="m-0" key="error-street">
                {error["street"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="city">City:</label>
                <InputText id="city" className="w-full mb-3 p-inputtext-sm" value={_entity?.city} onChange={(e) => setValByKey("city", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["city"]) && (
              <p className="m-0" key="error-city">
                {error["city"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="country">Country:</label>
                <InputText id="country" className="w-full mb-3 p-inputtext-sm" value={_entity?.country} onChange={(e) => setValByKey("country", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["country"]) && (
              <p className="m-0" key="error-country">
                {error["country"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="ownerName">Lead owner:</label>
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
                <label htmlFor="notes">Description:</label>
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

export default connect(mapState, mapDispatch)(LeadsEditDialogComponent);
