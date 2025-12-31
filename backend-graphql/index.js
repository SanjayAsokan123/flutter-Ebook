// backend-graphql/index.js
import "dotenv/config";
import { createServer } from "http";
import { createYoga, createSchema } from "graphql-yoga";

import { connectDB } from "./config/db.js";
import { authMiddleware } from "./middleware/auth.js";

import rootTypeDefs from "./schemas/root.schema.js";
import userTypeDefs from "./schemas/User.schema.js";
import documentTypeDefs from "./schemas/Document.schema.js";
import certificateTypeDefs from "./schemas/Certificate.schema.js";
import flightLogTypeDefs from "./schemas/FlightLog.schema.js";
import { simulatorTypeDefs } from "./schemas/Simulator.schema.js";
import newsFeedTypeDefs from "./schemas/NewsFeed.schema.js";

import userResolvers from "./resolvers/User.resolver.js";
import documentResolvers from "./resolvers/Document.resolver.js";
import certificateResolvers from "./resolvers/Certificate.resolver.js";
import flightLogResolvers from "./resolvers/FlightLog.resolver.js";
import { simulatorResolvers } from "./resolvers/Simulator.resolver.js";
import newsFeedResolvers from "./resolvers/NewsFeed.resolver.js";

await connectDB();

const schema = createSchema({
  typeDefs: [
    rootTypeDefs,
    userTypeDefs,
    documentTypeDefs,
    certificateTypeDefs,
    flightLogTypeDefs,
    simulatorTypeDefs,
    newsFeedTypeDefs,
  ],
  resolvers: [
    userResolvers,
    documentResolvers,
    certificateResolvers,
    flightLogResolvers,
    simulatorResolvers,
    newsFeedResolvers,
  ],
});

const yoga = createYoga({
  schema,
  graphqlEndpoint: "/graphql",
  cors: { 
    origin: "*",
    credentials: true 
  },
  context: async ({ request }) => {
    return await authMiddleware(request);
  },
});

createServer(yoga).listen(4000, () => {
  console.log("🚀 GraphQL running at http://localhost:4000/graphql");
  console.log("📁 Schema includes: User, Document, Certificate, FlightLog, Simulator, NewsFeed");
});