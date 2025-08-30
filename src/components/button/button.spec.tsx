import { render, screen, fireEvent } from "@testing-library/react";

import Button from "./button";

describe("Button component", () => {
  it("renders button with correct title", () => {
    render(<Button title="Test" onClick={() => {}} />);
    expect(
      screen.getByRole("button", { name: /test/i })
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    render(<Button title="Test" onClick={handleClick} />);
    fireEvent.click(screen.getByRole("button", { name: /test/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("applies active styles when active=true", () => {
    render(<Button title="Active" onClick={() => {}} active={true} />);
    const btn = screen.getByRole("button", { name: /active/i });
    expect(btn.className).toMatch(/bg-primary/);
    expect(btn.className).toMatch(/text-white/);
  });

  it("applies inactive styles when active=false", () => {
    render(<Button title="Inactive" onClick={() => {}} active={false} />);
    const btn = screen.getByRole("button", { name: /inactive/i });
    expect(btn.className).toMatch(/bg-gray-200/);
    expect(btn.className).toMatch(/text-black/);
  });
});
