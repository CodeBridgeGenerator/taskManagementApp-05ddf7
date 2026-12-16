import React from "react";
import { render, screen } from "@testing-library/react";

import LeaveApplicationsPage from "../LeaveApplicationsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders leaveApplications page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LeaveApplicationsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("leaveApplications-datatable")).toBeInTheDocument();
    expect(screen.getByRole("leaveApplications-add-button")).toBeInTheDocument();
});
