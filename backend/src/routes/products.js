export const registerProductRoutes = (app) => {
  app.get("/products", async (_req, res) => {
    res.status(501).json({
      message: "Layer 1 backend product route is scaffolded but not wired yet.",
    });
  });

  app.get("/search", async (_req, res) => {
    res.status(501).json({
      message: "Layer 1 backend search route is scaffolded but not wired yet.",
    });
  });
};
