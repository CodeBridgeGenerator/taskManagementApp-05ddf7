import React from "react";
import { render, screen } from "@testing-library/react";

import LeaveTypesPage from "../LeaveTypesPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders leaveTypes page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LeaveTypesPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("leaveTypes-datatable")).toBeInTheDocument();
    expect(screen.getByRole("leaveTypes-add-button")).toBeInTheDocument();
});
