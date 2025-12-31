import SimulatorLog from "../models/SimulatorExercise.model.js";

export const simulatorResolvers = {
  Query: {
    mySimulatorLogs: async (_, { type }, { user }) => {
      // if (!user) throw new Error("Unauthorized");

      return SimulatorLog.find({
        userId: user?.uid || "test",
        type,
      }).sort({ createdAt: -1 });
    },

    simulatorLogsByUser: async (_, { userId }) => {
      return SimulatorLog.find({ userId }).sort({ createdAt: -1 });
    },
  },

  Mutation: {
    saveSimulatorLog: async (_, { type, exercises }, { user }) => {
      // if (!user) throw new Error("Unauthorized");

      return SimulatorLog.create({
        userId: user?.uid || "test",
        userEmail: user?.email || "test@example.com",
        type,
        exercises,
      });
    },
  },
};
