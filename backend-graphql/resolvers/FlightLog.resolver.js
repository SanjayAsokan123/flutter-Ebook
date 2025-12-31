import FlightLog from "../models/FlightLog.model.js";

export default {
  Query: {
    myFlightLogs: (_, __, { user }) => {
      // if (!user) throw new Error("Unauthorized");
      return FlightLog.find({ userId: user?.uid || "test" }).sort({ date: -1 });
    },

    flightLogsByUser: (_, { userId }, { user }) => {
      // if (!user || user.role !== "trainer") {
      //   throw new Error("Access denied");
      // }
      return FlightLog.find({ userId }).sort({ date: -1 });
    },
  },

Mutation: {
    addFlightLog: async (_, args, { user }) => {
      // if (!user) throw new Error("Unauthorized");

      return FlightLog.create({
        userId: user.uid,
        userEmail: user.email,
        aircraft: args.aircraft,
        duration: args.duration,
        location: args.location,
        date: new Date(args.date),
      });
    },
  },
};
