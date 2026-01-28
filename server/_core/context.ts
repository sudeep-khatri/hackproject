import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;

  // Development mode: provide a mock user
  if (process.env.NODE_ENV === "development" && process.env.MOCK_AUTH === "true") {
    user = {
      id: "dev-user-123",
      email: "dev@example.com",
      name: "Dev User",
      age: 30,
      hasAsthma: false,
      hasHeartDisease: false,
      isPregnant: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as User;
  } else {
    try {
      user = await sdk.authenticateRequest(opts.req);
    } catch (error) {
      // Authentication is optional for public procedures.
      user = null;
    }
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
