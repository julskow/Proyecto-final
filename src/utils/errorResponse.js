function errorResponse(res, error) {
  if (error?.code === 11000) {
    return res.status(409).json({
      status: 'error',
      error: 'Conflicto de datos: ya existe un registro con campos únicos repetidos',
    });
  }

  if (error?.name === 'ValidationError') {
    return res.status(400).json({
      status: 'error',
      error: Object.values(error.errors)
        .map((e) => e.message)
        .join(', '),
    });
  }

  if (error?.name === 'CastError') {
    return res.status(400).json({
      status: 'error',
      error: `Valor inválido para ${error.path || 'el parámetro solicitado'}`,
    });
  }

  const status = error?.status || 500;
  return res.status(status).json({
    status: 'error',
    error: error?.message || 'Error interno del servidor',
  });
}

module.exports = errorResponse;
