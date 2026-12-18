import { drizzle } from "drizzle-orm/neon-http";

// The portfolio blog has its own database, so its connection string uses a
// dedicated variable. `DATABASE_URL` stays reserved for the Kinetous (web)
// database — an app that talks to both must define both names.
export const db = drizzle(process.env.PORTFOLIO_DATABASE_URL!);
