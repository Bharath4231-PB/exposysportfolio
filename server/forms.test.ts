import { describe, expect, it, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("Career Applications", () => {
  it("should submit a career application successfully", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.career.submitApplication({
      fullName: "John Doe",
      email: "john@example.com",
      phone: "+91 9876543210",
      position: "Software Developer - Python, Django Full Stack",
      experience: "5 years",
      resume: "https://example.com/resume.pdf",
      coverLetter: "I am interested in this position...",
    });

    expect(result).toBeDefined();
  }, { timeout: 10000 });

  it("should reject career application with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.career.submitApplication({
        fullName: "John Doe",
        email: "invalid-email",
        phone: "+91 9876543210",
        position: "Software Developer",
        experience: "5 years",
      })
    ).rejects.toThrow();
  });

  it("should list career applications", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.career.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Contact Submissions", () => {
  it("should submit a contact form successfully", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      fullName: "Jane Smith",
      email: "jane@example.com",
      phone: "+91 9876543210",
      subject: "Partnership Inquiry",
      message: "I would like to discuss a partnership opportunity.",
      category: "partnership",
    });

    expect(result).toBeDefined();
  });

  it("should reject contact form with missing required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        fullName: "",
        email: "jane@example.com",
        subject: "Test",
        message: "Test message",
      })
    ).rejects.toThrow();
  });

  it("should list contact submissions", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Internship Applications", () => {
  it("should submit an internship application successfully", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.internship.submitApplication({
      fullName: "Alice Johnson",
      email: "alice@example.com",
      phone: "+91 9876543210",
      education: "B.Tech CSE",
      domain: "AI",
      duration: "3-6 months",
      resume: "https://example.com/resume.pdf",
    });

    expect(result).toBeDefined();
  });

  it("should reject internship application with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.internship.submitApplication({
        fullName: "Alice Johnson",
        email: "invalid-email",
        phone: "+91 9876543210",
        education: "B.Tech",
        domain: "AI",
        duration: "3 months",
      })
    ).rejects.toThrow();
  });

  it("should list internship applications", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.internship.list();
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Workshop Registrations", () => {
  it("should register for a workshop successfully", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.workshop.register({
      fullName: "Bob Wilson",
      email: "bob@example.com",
      phone: "+91 9876543210",
      education: "B.Tech",
      workshop: "Free One Day Workshop on Artificial Intelligence",
    });

    expect(result).toBeDefined();
  });

  it("should reject workshop registration with missing required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.workshop.register({
        fullName: "Bob Wilson",
        email: "bob@example.com",
        phone: "",
        education: "B.Tech",
        workshop: "AI Workshop",
      })
    ).rejects.toThrow();
  });

  it("should list workshop registrations", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.workshop.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
