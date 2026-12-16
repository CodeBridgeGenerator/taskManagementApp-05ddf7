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
const methodOptions = [
    {
        "name": "Cash",
        "value": "Cash"
    },
    {
        "name": "Bank transfer",
        "value": "Bank transfer"
    },
    {
        "name": "Card",
        "value": "Card"
    },
    {
        "name": "Cheque",
        "value": "Cheque"
    },
    {
        "name": "Other",
        "value": "Other"
    }
];
const statusOptions = [
    {
        "name": "Pending",
        "value": "Pending"
    },
    {
        "name": "Completed",
        "value": "Completed"
    },
    {
        "name": "Failed",
        "value": "Failed"
    },
    {
        "name": "Refunded",
        "value": "Refunded"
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

const PaymentsEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [invoice, setInvoice] = useState([])
const [customer, setCustomer] = useState([])
const [depositAccount, setDepositAccount] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount invoices
                    client
                        .service("invoices")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleInvoicesId } })
                        .then((res) => {
                            setInvoice(res.data.map((e) => { return { name: e['reference'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Invoices", type: "error", message: error.message || "Failed get invoices" });
                        });
                }, []);
 useEffect(() => {
                    //on mount customers
                    client
                        .service("customers")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCustomersId } })
                        .then((res) => {
                            setCustomer(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Customers", type: "error", message: error.message || "Failed get customers" });
                        });
                }, []);
 useEffect(() => {
                    //on mount chartAccounts
                    client
                        .service("chartAccounts")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleChartAccountsId } })
                        .then((res) => {
                            setDepositAccount(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "ChartAccounts", type: "error", message: error.message || "Failed get chartAccounts" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            reference: _entity?.reference,
invoice: _entity?.invoice?._id,
customer: _entity?.customer?._id,
paymentDate: _entity?.paymentDate,
amount: _entity?.amount,
method: _entity?.method,
status: _entity?.status,
depositAccount: _entity?.depositAccount?._id,
notes: _entity?.notes,
        };

        setLoading(true);
        try {
            
        await client.service("payments").patch(_entity._id, _data);
        const eagerResult = await client
            .service("payments")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "invoice",
                    service : "invoices",
                    select:["reference"]},{
                    path : "customer",
                    service : "customers",
                    select:["name"]},{
                    path : "depositAccount",
                    service : "chartAccounts",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info payments updated successfully" });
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

    const invoiceOptions = invoice.map((elem) => ({ name: elem.name, value: elem.value }));
const customerOptions = customer.map((elem) => ({ name: elem.name, value: elem.value }));
const depositAccountOptions = depositAccount.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Payments" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "50vw", fontFamily: "Inter, sans-serif", fontSize: "14px", "--cb-font": "Inter, sans-serif", "--cb-size": "14px" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000 cb-appearance" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="payments-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="reference">Reference:</label>
                <InputText id="reference" className="w-full mb-3 p-inputtext-sm" value={_entity?.reference} onChange={(e) => setValByKey("reference", e.target.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["reference"]) && (
              <p className="m-0" key="error-reference">
                {error["reference"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="invoice">Invoice:</label>
                <Dropdown id="invoice" value={_entity?.invoice?._id} optionLabel="name" optionValue="value" options={invoiceOptions} onChange={(e) => setValByKey("invoice", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["invoice"]) && (
              <p className="m-0" key="error-invoice">
                {error["invoice"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="customer">Customer:</label>
                <Dropdown id="customer" value={_entity?.customer?._id} optionLabel="name" optionValue="value" options={customerOptions} onChange={(e) => setValByKey("customer", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["customer"]) && (
              <p className="m-0" key="error-customer">
                {error["customer"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="paymentDate">Payment date:</label>
                <Calendar id="paymentDate" value={_entity?.paymentDate ? new Date(_entity?.paymentDate) : null} onChange={ (e) => setValByKey("paymentDate", new Date(e.value))} showIcon showButtonBar  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["paymentDate"]) && (
              <p className="m-0" key="error-paymentDate">
                {error["paymentDate"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="amount">Amount:</label>
                <InputNumber tooltip="Use only numbers" id="amount" className="w-full mb-3 p-inputtext-sm" value={_entity?.amount} onValueChange={(e) => setValByKey("amount", e.value)} mode="decimal" minFractionDigits={2} useGrouping={false}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["amount"]) && (
              <p className="m-0" key="error-amount">
                {error["amount"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="method">Method:</label>
                <Dropdown id="method" value={_entity?.method} options={methodOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("method", e.value)}  required  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["method"]) && (
              <p className="m-0" key="error-method">
                {error["method"]}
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
                <label htmlFor="depositAccount">Deposit account:</label>
                <Dropdown id="depositAccount" value={_entity?.depositAccount?._id} optionLabel="name" optionValue="value" options={depositAccountOptions} onChange={(e) => setValByKey("depositAccount", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["depositAccount"]) && (
              <p className="m-0" key="error-depositAccount">
                {error["depositAccount"]}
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

export default connect(mapState, mapDispatch)(PaymentsEditDialogComponent);
