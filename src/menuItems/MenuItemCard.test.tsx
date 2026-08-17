/**
 * @vitest-environment jsdom
 */
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MenuItemCard from "./MenuItemCard";
import { IMenuItem } from "./IMenuItem";
import userEvent from "@testing-library/user-event";

const menuItem: IMenuItem = {
  id: 1,
  name: "Bahama Mama",
  price: 9.99,
  categoryId: 2,
  category: { id: 2, name: "Sides", sortOrder: 1 },
};

describe("MenuItemCard", () => {
  it("shows the menu item's name, price, and category", () => {
    render(
      <MemoryRouter>
        <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Bahama Mama")).toBeInTheDocument();
    expect(screen.getByText("$9.99")).toBeInTheDocument();
    expect(screen.getByText("Sides")).toBeInTheDocument();

    it("reveals Edit and Delete when the ⋮ menu is opened", async () => {
      const user = userEvent.setup();
      render(
        <MemoryRouter>
          <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
        </MemoryRouter>,
      );

      expect(screen.queryByText("Edit")).not.toBeInTheDocument();

      await user.click(screen.getByRole("button"));

      expect(screen.getByText("Edit")).toBeInTheDocument();
      expect(screen.getByText("Delete")).toBeInTheDocument();
    });
  });
});
