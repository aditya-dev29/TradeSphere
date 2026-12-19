
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

describe("Hero Component", () => {
  test("render hero image", () => {
    render(<Hero />);

    const heroImage = screen.getByAltText("Hero img");

    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute(
      "src",
      "media/images/homeHero.png"
    );
  });

  test("render signup button", () => {
    render(<Hero />);

    const signupButton = screen.getByRole("button", {
      name: /sign up for free/i,
    });

    expect(signupButton).toBeInTheDocument();
    expect(signupButton).toHaveClass("btn btn-primary");
  });
});
