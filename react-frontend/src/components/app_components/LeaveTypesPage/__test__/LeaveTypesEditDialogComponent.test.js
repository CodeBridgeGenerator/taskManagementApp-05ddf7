import React from "react";
import { render, screen } from "@testing-library/react";

import LeaveTypesEditDialogComponent from "../LeaveTypesEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders leaveTypes edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LeaveTypesEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("leaveTypes-edit-dialog-component")).toBeInTheDocument();
});
