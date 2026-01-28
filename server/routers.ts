import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { aqiRouter } from "./routers/aqi";
import { userRouter } from "./routers/user";
import { alertsRouter } from "./routers/alerts";
import { reportsRouter } from "./routers/reports";
import { recommendationsRouter } from "./routers/recommendations";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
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

  // Feature routers for Air Quality Predictor
  aqi: aqiRouter,
  user: userRouter,
  alerts: alertsRouter,
  reports: reportsRouter,
  recommendations: recommendationsRouter,
});

export type AppRouter = typeof appRouter;
