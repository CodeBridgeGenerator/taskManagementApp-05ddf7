import React from "react";
import { render, screen } from "@testing-library/react";

import WorkdaysPage from "../WorkdaysPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders workdays page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <WorkdaysPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("workdays-datatable")).toBeInTheDocument();
    expect(screen.getByRole("workdays-add-button")).toBeInTheDocument();
});
