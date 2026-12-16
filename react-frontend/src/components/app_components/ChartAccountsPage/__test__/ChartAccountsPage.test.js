import React from "react";
import { render, screen } from "@testing-library/react";

import ChartAccountsPage from "../ChartAccountsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders chartAccounts page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ChartAccountsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("chartAccounts-datatable")).toBeInTheDocument();
    expect(screen.getByRole("chartAccounts-add-button")).toBeInTheDocument();
});
