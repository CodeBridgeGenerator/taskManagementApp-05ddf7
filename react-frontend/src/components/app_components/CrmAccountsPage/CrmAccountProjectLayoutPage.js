import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import CrmAccountsPage from "./CrmAccountsPage";

const CrmAccountProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <CrmAccountsPage />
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

export default connect(mapState, mapDispatch)(CrmAccountProjectLayoutPage);