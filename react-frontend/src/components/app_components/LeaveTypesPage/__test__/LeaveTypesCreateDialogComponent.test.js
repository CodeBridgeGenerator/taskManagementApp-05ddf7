import React from "react";
import { render, screen } from "@testing-library/react";

import LeaveTypesCreateDialogComponent from "../LeaveTypesCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders leaveTypes create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LeaveTypesCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("leaveTypes-create-dialog-component")).toBeInTheDocument();
});
