import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { classNames } from "primereact/utils";
import { Button } from "primereact/button";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import client from "../../../services/restClient";
import CommentsSection from "../../common/CommentsSection";
import ProjectLayout from "../../Layouts/ProjectLayout";

import { InputNumber } from 'primereact/inputnumber';

const SingleLeaveApplicationsPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [employee, setEmployee] = useState([]);
const [leaveType, setLeaveType] = useState([]);
const [approver, setApprover] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("leaveApplications")
            .get(urlParams.singleLeaveApplicationsId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"employee","leaveType","approver"] }})
            .then((res) => {
                set_entity(res || {});
                const employee = Array.isArray(res.employee)
            ? res.employee.map((elem) => ({ _id: elem._id, fullname: elem.fullname }))
            : res.employee
                ? [{ _id: res.employee._id, fullname: res.employee.fullname }]
                : [];
        setEmployee(employee);
const leaveType = Array.isArray(res.leaveType)
            ? res.leaveType.map((elem) => ({ _id: elem._id, name: elem.name }))
            : res.leaveType
                ? [{ _id: res.leaveType._id, name: res.leaveType.name }]
                : [];
        setLeaveType(leaveType);
const approver = Array.isArray(res.approver)
            ? res.approver.map((elem) => ({ _id: elem._id, fullname: elem.fullname }))
            : res.approver
                ? [{ _id: res.approver._id, fullname: res.approver.fullname }]
                : [];
        setApprover(approver);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "LeaveApplications", type: "error", message: error.message || "Failed get leaveApplications" });
            });
    }, [props,urlParams.singleLeaveApplicationsId]);


    const goBack = () => {
        navigate("/app/leaveApplications");
    };

      const toggleHelpSidebar = () => {
    setHelpSidebarVisible(!isHelpSidebarVisible);
  };

  const copyPageLink = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        props.alert({
          title: "Link Copied",
          type: "success",
          message: "Page link copied to clipboard!",
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        props.alert({
          title: "Error",
          type: "error",
          message: "Failed to copy page link.",
        });
      });
  };

    const menuItems = [
        {
            label: "Copy link",
            icon: "pi pi-copy",
            command: () => copyPageLink(),
        },
        {
            label: "Help",
            icon: "pi pi-question-circle",
            command: () => toggleHelpSidebar(),
        },
    ];

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-12">
                <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Leave applications</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>leaveApplications/{urlParams.singleLeaveApplicationsId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Start date</label><p id="startDate" className="m-0 ml-3" >{_entity?.startDate}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">End date</label><p id="endDate" className="m-0 ml-3" >{_entity?.endDate}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Days</label><p className="m-0 ml-3" >{Number(_entity?.days)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Reason</label><p className="m-0 ml-3" >{_entity?.reason}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Decided on</label><p id="decidedOn" className="m-0 ml-3" >{_entity?.decidedOn}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Decision note</label><p className="m-0 ml-3" >{_entity?.decisionNote}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Employee</label>
                    {employee.map((elem) => (
                        <Link key={elem._id} to={`/employees/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.fullname}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Leave type</label>
                    {leaveType.map((elem) => (
                        <Link key={elem._id} to={`/leaveTypes/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.name}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Approver</label>
                    {approver.map((elem) => (
                        <Link key={elem._id} to={`/employees/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.fullname}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      


      <CommentsSection
        recordId={urlParams.singleLeaveApplicationsId}
        user={props.user}
        alert={props.alert}
        serviceName="leaveApplications"
      />
      <div
        id="rightsidebar"
        className={classNames("overlay-auto z-1 surface-overlay shadow-2 absolute right-0 w-20rem animation-duration-150 animation-ease-in-out", { "hidden" : !isHelpSidebarVisible })}
        style={{ top: "60px", height: "calc(100% - 60px)" }}
      >
        <div className="flex flex-column h-full p-4">
          <span className="text-xl font-medium text-900 mb-3">Help bar</span>
          <div className="border-2 border-dashed surface-border border-round surface-section flex-auto"></div>
        </div>
      </div>
      </div>
        </ProjectLayout>
    );
};

const mapState = (state) => {
    const { user, isLoggedIn } = state.auth;
    return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(SingleLeaveApplicationsPage);
