const getServer = async (req, res) => {
  res.status(200).json({
    message: "Server Started on Render. Please wait 🚀"
  });
};

module.exports = { getServer };
