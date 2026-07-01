export const sendMessage = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Chat endpoint is ready 🚀",
  });
};