import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import Dashboard from "./dashboard";

test("renders dashboard text", () => {
  render(<Dashboard />);
  expect(screen.getByText("Abhishek Testing Dashboard")).toBeInTheDocument();
});

test("snapshot test for dashboard", () => {
  const tree = renderer.create(<Dashboard />).toJSON();
  expect(tree).toMatchSnapshot();
});