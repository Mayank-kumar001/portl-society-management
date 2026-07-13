export declare const auth: import("better-auth").Auth<{
    plugins: [{
        id: "expo";
        version: string;
        init: (ctx: import("better-auth").AuthContext) => {
            options: {
                trustedOrigins: string[];
            };
        };
        onRequest(request: Request, ctx: import("better-auth").AuthContext): Promise<{
            request: Request;
        } | undefined>;
        hooks: {
            after: {
                matcher(context: import("better-auth").HookEndpointContext): boolean;
                handler: (inputContext: import("better-auth").MiddlewareInputContext<import("better-auth").MiddlewareOptions>) => Promise<void>;
            }[];
        };
        endpoints: {
            expoAuthorizationProxy: import("better-auth").StrictEndpoint<"/expo-authorization-proxy", {
                method: "GET";
                query: import("better-auth").ZodObject<{
                    authorizationURL: import("better-auth").ZodString;
                    oauthState: import("better-auth").ZodOptional<import("better-auth").ZodString>;
                }, import("zod/v4/core").$strip>;
                metadata: {
                    readonly scope: "server";
                };
            }, {
                status: ("OK" | "CREATED" | "ACCEPTED" | "NO_CONTENT" | "MULTIPLE_CHOICES" | "MOVED_PERMANENTLY" | "FOUND" | "SEE_OTHER" | "NOT_MODIFIED" | "TEMPORARY_REDIRECT" | "BAD_REQUEST" | "UNAUTHORIZED" | "PAYMENT_REQUIRED" | "FORBIDDEN" | "NOT_FOUND" | "METHOD_NOT_ALLOWED" | "NOT_ACCEPTABLE" | "PROXY_AUTHENTICATION_REQUIRED" | "REQUEST_TIMEOUT" | "CONFLICT" | "GONE" | "LENGTH_REQUIRED" | "PRECONDITION_FAILED" | "PAYLOAD_TOO_LARGE" | "URI_TOO_LONG" | "UNSUPPORTED_MEDIA_TYPE" | "RANGE_NOT_SATISFIABLE" | "EXPECTATION_FAILED" | "I'M_A_TEAPOT" | "MISDIRECTED_REQUEST" | "UNPROCESSABLE_ENTITY" | "LOCKED" | "FAILED_DEPENDENCY" | "TOO_EARLY" | "UPGRADE_REQUIRED" | "PRECONDITION_REQUIRED" | "TOO_MANY_REQUESTS" | "REQUEST_HEADER_FIELDS_TOO_LARGE" | "UNAVAILABLE_FOR_LEGAL_REASONS" | "INTERNAL_SERVER_ERROR" | "NOT_IMPLEMENTED" | "BAD_GATEWAY" | "SERVICE_UNAVAILABLE" | "GATEWAY_TIMEOUT" | "HTTP_VERSION_NOT_SUPPORTED" | "VARIANT_ALSO_NEGOTIATES" | "INSUFFICIENT_STORAGE" | "LOOP_DETECTED" | "NOT_EXTENDED" | "NETWORK_AUTHENTICATION_REQUIRED") | import("better-auth").Status;
                body: ({
                    message?: string;
                    code?: string;
                    cause?: unknown;
                } & Record<string, any>) | undefined;
                headers: HeadersInit;
                statusCode: number;
                name: string;
                message: string;
                stack?: string;
                cause?: unknown;
            }>;
        };
        options: import("@better-auth/expo").ExpoOptions | undefined;
    }];
    database: (options: import("better-auth").BetterAuthOptions) => import("better-auth").DBAdapter<import("better-auth").BetterAuthOptions>;
    user: {
        additionalFields: {
            role: {
                type: "string";
                input: false;
                defaultValue: string;
            };
        };
    };
    emailAndPassword: {
        enabled: true;
    };
    trustedOrigins: string[];
    debug: boolean;
    allowDangerousConnections: boolean;
}>;
//# sourceMappingURL=auth.d.ts.map