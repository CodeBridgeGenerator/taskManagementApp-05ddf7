import React from "react";
import { render, screen } from "@testing-library/react";

import CampaignsPage from "../CampaignsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders campaigns page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <CampaignsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("campaigns-datatable")).toBeInTheDocument();
    expect(screen.getByRole("campaigns-add-button")).toBeInTheDocument();
});
