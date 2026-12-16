import React from "react";
import { render, screen } from "@testing-library/react";

import CrmAccountsPage from "../CrmAccountsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders crmAccounts page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <CrmAccountsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("crmAccounts-datatable")).toBeInTheDocument();
    expect(screen.getByRole("crmAccounts-add-button")).toBeInTheDocument();
});
