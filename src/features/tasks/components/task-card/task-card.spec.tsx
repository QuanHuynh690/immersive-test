import { fireEvent, render, screen } from "@testing-library/react";

import TaskCard from "./task-card";

const mockToggleStatus = jest.fn();

const mockDetail = {
  id: 1,
  title: "test description",
  userId: 1,
  completed: true,
  createdAt: "28/08/2025",
  toggleStatus: mockToggleStatus,
};
describe("TaskDetails", () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockDetail),
      })
    ) as jest.Mock;
  });
  it("should render successfully", () => {
    const { baseElement } = render(<TaskCard {...mockDetail} />);
    expect(baseElement).toBeTruthy();
  });

  it("should render successfully with correct detail", () => {
    render(<TaskCard {...mockDetail} />);
    const status = screen.getByTestId("card-status");
    expect(status).toHaveTextContent("Completed");
  });

  it("calls toggleStatus when checkbox is clicked", () => {
    render(<TaskCard {...mockDetail} />);
    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(mockToggleStatus).toHaveBeenCalledTimes(1);
    expect(mockToggleStatus).toHaveBeenCalledWith(1, false);
  });

  it("shows checkbox checked when completed = true", () => {
    render(<TaskCard {...mockDetail} completed={true} />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeChecked();
  });
});
