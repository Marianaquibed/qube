const safeMethods = new Set(["GET", "HEAD", "OPTIONS"]);

export function csrfProtection(req, res, next) {
  if (safeMethods.has(req.method)) return next();

  const origin = req.get("origin");
  const foreignOrigin = origin && origin !== `${req.protocol}://${req.get("host")}`;

  if (foreignOrigin || req.get("sec-fetch-site") === "cross-site") {
    return res.status(403).json({
      error: { code: "forbidden", message: "Origen no permitido" },
    });
  }
  next();
}