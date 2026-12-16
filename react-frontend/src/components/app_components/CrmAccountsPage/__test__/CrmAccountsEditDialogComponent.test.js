import React from "react";
import { render, screen } from "@testing-library/react";

import CrmAccountsEditDialogComponent from "../CrmAccountsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders crmAccounts edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <CrmAccountsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("crmAccounts-edit-dialog-component")).toBeInTheDocument();
});
