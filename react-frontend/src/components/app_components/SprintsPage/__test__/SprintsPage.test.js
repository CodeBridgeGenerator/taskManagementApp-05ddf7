import React from "react";
import { render, screen } from "@testing-library/react";

import SprintsPage from "../SprintsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders sprints page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <SprintsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("sprints-datatable")).toBeInTheDocument();
    expect(screen.getByRole("sprints-add-button")).toBeInTheDocument();
});
