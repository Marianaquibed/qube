import { findById } from "../repositories/users.repository.js";

export async function requireAuth(req, res, next) {
  const user = req.session.userId ? await findById(req.session.userId) : null;
  if (!user?.active) {
    return res.status(401).json({
      error: { code: "unauthorized", message: "Inicia sesión" },
    });
  }
  req.user = { id: user.id, name: user.name, role: user.role };
  next();
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: { code: "forbidden", message: "No tienes permiso" },
      });
    }
    next();
  };
}