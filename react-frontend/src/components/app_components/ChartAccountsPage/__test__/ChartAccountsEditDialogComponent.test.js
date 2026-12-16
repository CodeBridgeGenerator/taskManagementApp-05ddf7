import React from "react";
import { render, screen } from "@testing-library/react";

import ChartAccountsEditDialogComponent from "../ChartAccountsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders chartAccounts edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ChartAccountsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("chartAccounts-edit-dialog-component")).toBeInTheDocument();
});
