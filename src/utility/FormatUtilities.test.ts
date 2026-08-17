import { describe, it, expect } from "vitest";
import { checkStatus, formatPhoneNumber, getTextBackgroundByStatus, translateStatusToErrorMessage } from "./formatUtilities";


describe("getTextBackgroundByStatus", () => {
  it("returns the secondary badge class for PLACED", () => {
    expect(getTextBackgroundByStatus("PLACED")).toBe("text-bg-secondary");
  });

  it("returns the warning badge class for PREPARING", () => {
    expect(getTextBackgroundByStatus("PREPARING")).toBe("text-bg-warning");
  });

  it("returns the info badge class for READY", () => {
    expect(getTextBackgroundByStatus("READY")).toBe("text-bg-info");
  });

  it("returns the success badge class for SERVED", () => {
    expect(getTextBackgroundByStatus("SERVED")).toBe("text-bg-success");
  });

  it("returns the danger badge class for CANCELLED", () => {
    expect(getTextBackgroundByStatus("CANCELLED")).toBe("text-bg-danger");
  });

  it("returns an empty string for an unknown status", () => {
    expect(getTextBackgroundByStatus("BANANA")).toBe("");
  });

  describe("formatPhoneNumber", () => {
    it("formats a ten-digit number", () => {
      expect(formatPhoneNumber("8005551234")).toBe("(800) 555-1234");
    });
  });

  describe("translateStatusToErrorMessage", () => {
    it("asks the user to sign in again on 401", () => {
      expect(translateStatusToErrorMessage(401)).toBe("Please sign in again.");
    });

    it("reports a permissions problem on 403", () => {
      expect(translateStatusToErrorMessage(403)).toBe(
        "You do not have permission to view the data requested.",
      );
    });

    it("falls back to the generic message on 500", () => {
      expect(translateStatusToErrorMessage(500)).toBe(
        "There was an error saving or retrieving data.",
      );
    });

    it("falls back to the generic message on 404", () => {
      expect(translateStatusToErrorMessage(404)).toBe(
        "There was an error saving or retrieving data.",
      );
    });
  });

  describe("checkStatus", () => {
    it("returns the response unchanged when it's ok", async () => {
      const response = new Response("{}", { status: 200 });
      await expect(checkStatus(response)).resolves.toBe(response);
    });

    it("throws the generic message on 404", async () => {
      await expect(
        checkStatus(new Response("", { status: 404 })),
      ).rejects.toThrow("There was an error saving or retrieving data.");
    });

    it("throws the sign-in message on 401", async () => {
      await expect(
        checkStatus(new Response("", { status: 401 })),
      ).rejects.toThrow("Please sign in again.");
    });
  });
  
});
