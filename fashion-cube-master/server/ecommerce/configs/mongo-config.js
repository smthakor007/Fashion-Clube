// Set MONGODB_URI on the server (Render/Railway etc.). Local default: mongodb://127.0.0.1:27017/fashion-cube
module.exports =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fashion-cube";
