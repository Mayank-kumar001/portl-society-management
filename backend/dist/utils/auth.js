import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./db.js";
import { expo } from "@better-auth/expo";
export const auth = betterAuth({
    plugins: [expo()],
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    user: {
        additionalFields: {
            role: {
                type: "string",
                input: false,
                defaultValue: "RESIDENT",
            },
        },
    },
    emailAndPassword: {
        enabled: true,
    },
    trustedOrigins: [
        "frontend://",
        ...(process.env.NODE_ENV !== "production"
            ? [
                "exp://",
                "exp://**",
                "exp://192.168.*.*:*/**",
            ]
            : []),
    ],
    debug: process.env.NODE_ENV !== "production",
    allowDangerousConnections: process.env.NODE_ENV !== "production",
});
//# sourceMappingURL=auth.js.map