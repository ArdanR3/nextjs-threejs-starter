import { render, screen } from "@testing-library/react";
import ThreeCanvas from "../components/ThreeCanvas";

describe("ThreeCanvas", () => {
  it("renders canvas element", () => {
    render(<ThreeCanvas />);
    const canvas = screen.getByTestId("three-canvas");
    expect(canvas).toBeInTheDocument();
  });
});
