import React from "react";
import { render, screen } from "@testing-library/react";

import CampaignsCreateDialogComponent from "../CampaignsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders campaigns create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <CampaignsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("campaigns-create-dialog-component")).toBeInTheDocument();
});
