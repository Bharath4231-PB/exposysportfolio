import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  createCareerApplication,
  getCareerApplications,
  createContactSubmission,
  getContactSubmissions,
  createInternshipApplication,
  getInternshipApplications,
  createWorkshopRegistration,
  getWorkshopRegistrations,
} from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Career Applications
  career: router({
    submitApplication: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1),
          email: z.string().email(),
          phone: z.string().min(1),
          position: z.string().min(1),
          experience: z.string().optional(),
          resume: z.string().optional(),
          coverLetter: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createCareerApplication(input);
        // Notify owner of new application
        await notifyOwner({
          title: "New Career Application",
          content: `${input.fullName} applied for ${input.position} position. Email: ${input.email}`,
        });
        return result;
      }),

    list: publicProcedure.query(async () => {
      return await getCareerApplications();
    }),
  }),

  // Contact Submissions
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1),
          email: z.string().email(),
          phone: z.string().optional(),
          subject: z.string().min(1),
          message: z.string().min(1),
          category: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createContactSubmission(input);
        // Notify owner of new contact submission
        await notifyOwner({
          title: "New Contact Form Submission",
          content: `${input.fullName} sent a message: "${input.subject}". Email: ${input.email}`,
        });
        return result;
      }),

    list: publicProcedure.query(async () => {
      return await getContactSubmissions();
    }),
  }),

  // Internship Applications
  internship: router({
    submitApplication: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1),
          email: z.string().email(),
          phone: z.string().min(1),
          education: z.string().min(1),
          domain: z.string().min(1),
          duration: z.string().min(1),
          resume: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createInternshipApplication(input);
        // Notify owner of new internship application
        await notifyOwner({
          title: "New Internship Application",
          content: `${input.fullName} applied for ${input.domain} internship. Email: ${input.email}`,
        });
        return result;
      }),

    list: publicProcedure.query(async () => {
      return await getInternshipApplications();
    }),
  }),

  // Workshop Registrations
  workshop: router({
    register: publicProcedure
      .input(
        z.object({
          fullName: z.string().min(1),
          email: z.string().email(),
          phone: z.string().min(1),
          education: z.string().min(1),
          workshop: z.string().min(1),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createWorkshopRegistration(input);
        // Notify owner of new workshop registration
        await notifyOwner({
          title: "New Workshop Registration",
          content: `${input.fullName} registered for ${input.workshop}. Email: ${input.email}`,
        });
        return result;
      }),

    list: publicProcedure.query(async () => {
      return await getWorkshopRegistrations();
    }),
  }),
});

export type AppRouter = typeof appRouter;
