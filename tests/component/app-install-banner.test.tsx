// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

// The real store URLs are null until the app is published, which would always hide the banner.
vi.mock("@/lib/mobile-app/app-links", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/mobile-app/app-links")>();
  return {
    ...original,
    APP_STORE_URL: null,
    PLAY_STORE_URL: "https://play.google.com/store/apps/details?id=com.oumexpo.ulamamorisapp",
  };
});

import { AppInstallBanner } from "@/components/app-install-banner";

function useUserAgent(userAgent: string) {
  vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(userAgent);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("AppInstallBanner", () => {
  it("offers the store on a phone whose store has the app", async () => {
    useUserAgent("Mozilla/5.0 (Linux; Android 14; Pixel 7) Mobile Safari/537.36");
    render(<AppInstallBanner />);

    const storeLink = await screen.findByRole("link", { name: "Get it on Google Play" });
    expect(storeLink).toHaveAttribute("href", "https://play.google.com/store/apps/details?id=com.oumexpo.ulamamorisapp");
    expect(screen.getByText(/open the link you were sent again/)).toBeInTheDocument();
  });

  it("hides when dismissed", async () => {
    useUserAgent("Mozilla/5.0 (Linux; Android 14; Pixel 7) Mobile Safari/537.36");
    render(<AppInstallBanner />);

    await userEvent.click(await screen.findByRole("button", { name: "Dismiss" }));

    expect(screen.queryByRole("complementary", { name: "Get the Ulama Moris app" })).not.toBeInTheDocument();
  });

  it("shows nothing when the phone's store doesn't have the app yet", () => {
    useUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148 Safari/604.1");
    render(<AppInstallBanner />);

    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });

  it("shows nothing on a computer", () => {
    useUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/120.0 Safari/537.36");
    render(<AppInstallBanner />);

    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
  });
});
