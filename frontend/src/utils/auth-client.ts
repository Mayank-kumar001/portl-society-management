import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import { inferAdditionalFields } from "better-auth/client/plugins";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
    baseURL: "http://172.17.182.105:3000", // Base URL of your Better Auth backend.
    plugins: [
        expoClient({
            scheme: "frontend",
            storagePrefix: "frontend",
            storage: SecureStore,
        }),
        inferAdditionalFields({
            user: {
                role: {
                    type: "string",
                    
                },
            },
        }),
    ],
});