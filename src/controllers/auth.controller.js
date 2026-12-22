import { authenticate } from "../services/auth.service.js";

export async function login(req, res, next) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({
      error: { code: "bad_request", message: "Correo y contraseña obligatorios" },
    });
  }

  const user = await authenticate(email.trim().toLowerCase(), password);
  if (!user) {
    console.log(JSON.stringify({ at: new Date().toISOString(), event: "login_failed" }));
    return res.status(401).json({
      error: { code: "unauthorized", message: "Credenciales incorrectas" },
    });
  }

  req.session.regenerate((error) => {
    if (error) return next(error);
    req.session.userId = user.id;
    req.session.role = user.role;
    res.json({ user });
  });
}

export function logout(req, res, next) {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("qube.sid");
    res.json({ status: "ok" });
  });
}

export function me(req, res) {
  res.json({ user: req.user });
}