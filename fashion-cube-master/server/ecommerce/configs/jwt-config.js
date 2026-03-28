// Set JWT_SECRET in production (Render/Railway env). Do not commit real secrets.
module.exports = {
  secret: process.env.JWT_SECRET || "FashionCubeSecret",
};
