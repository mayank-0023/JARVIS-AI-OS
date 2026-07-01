export const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    message: "JARVIS AI OS Backend is running successfully 🚀",
    timestamp: new Date().toISOString(),
  });
};
