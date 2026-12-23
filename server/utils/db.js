const mongoose = require("mongoose");
const mockMongoose = require("./mockMongoose");

let useMock = false;
const compiledModels = {};

const db = {
  Schema: mongoose.Schema,
  isUsingMock: () => useMock,

  // Connect method: checks MongoDB connection. Fails fast in production; falls back to mock in dev.
  connect: async (uri) => {
    try {
      console.log(`Connecting to MongoDB...`);
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
      console.log("Connected to MongoDB successfully!");
      useMock = false;
    } catch (err) {
      if (process.env.NODE_ENV === "production") {
        console.error("CRITICAL: MongoDB connection failed in production. Exiting.", err.message);
        process.exit(1);
      }
      console.warn("MongoDB connection failed! Falling back to local JSON database (development only).");
      useMock = true;
      await mockMongoose.connect();
    }
  },

  // Model registration and lookup proxy
  model: (name, schema) => {
    // Compile models on both drivers
    const realModel = mongoose.model(name, schema);
    const mockModel = mockMongoose.createModel(name);

    compiledModels[name] = { realModel, mockModel };

    // Return a Proxy that intercepts all static calls and forwards them to the active model
    const handler = {
      get: (target, prop) => {
        const activeModel = useMock ? compiledModels[name].mockModel : compiledModels[name].realModel;
        const val = activeModel[prop];
        if (typeof val === "function") {
          return val.bind(activeModel);
        }
        return val;
      },
      construct: (target, args) => {
        const activeModel = useMock ? compiledModels[name].mockModel : compiledModels[name].realModel;
        return new activeModel(...args);
      }
    };

    return new Proxy(realModel, handler);
  }
};

module.exports = db;
