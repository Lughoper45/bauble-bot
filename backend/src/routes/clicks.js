export const registerClickRoutes = (app) => {
  app.get("/go/:productId", async (_req, res) => {
    res.status(501).json({
      message: "Layer 1 backend redirect route is scaffolded but not wired yet.",
    });
  });
};
