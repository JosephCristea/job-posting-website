import { httpRouter } from "convex/server";
import { authComponent, createAuth } from "./auth";

//Register Better Auth route handlers on your Convex deployment.
const http = httpRouter();

// The Convex and Better Auth packages can expose incompatible inferred types
// for the auth context. Register with the public CreateAuth signature.
authComponent.registerRoutes(
  http,
  createAuth as Parameters<typeof authComponent.registerRoutes>[1],
);

export default http;