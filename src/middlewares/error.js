export function notFound(_req, res) {
  res.status(404).json({
    error: { code: "not_found", message: "Recurso no encontrado" },
  });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status =
    Number.isInteger(err.status) && err.status >= 400 && err.status < 600
      ? err.status
      : 500;
  const isServerError = status >= 500;

  if (isServerError) {
    console.error(
      JSON.stringify({
        at: new Date().toISOString(),
        method: req.method,
        path: req.path,
        status,
        code: err.code ?? err.name,
      }),
    );
  }

  res.status(status).json({
    error: {
      code: isServerError ? "internal_error" : "bad_request",
      message: isServerError ? "Error interno del servidor" : "Solicitud no válida",
    },
  });
}
