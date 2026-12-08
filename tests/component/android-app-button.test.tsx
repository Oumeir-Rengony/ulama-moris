// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AndroidAppButton } from "@/components/android-app-button";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.oumexpo.ulamamorisapp";

describe("AndroidAppButton", () => {
  it("links to the app on Google Play", () => {
    render(<AndroidAppButton playStoreUrl={PLAY_STORE_URL} />);

    expect(screen.getByRole("link", { name: "Get the Android app" })).toHaveAttribute("href", PLAY_STORE_URL);
  });
});
