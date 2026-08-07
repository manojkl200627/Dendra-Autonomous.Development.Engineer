export const getMessages = async (req, res, next) => {
  try {
    const { from, to } = req.body;

    const messages = await MessModel.find({
      users: { $all: [from, to] },
    })
      .select("sender message.text")
      .sort({ updatedAt: 1 })
      .lean();

    const projectedMessages = messages.map((msg) => ({
      fromSelf: String(msg.sender) === String(from),
      message: msg.message.text,
    }));

    return res.json(projectedMessages);
  } catch (error) {
    return next(error);
  }
};