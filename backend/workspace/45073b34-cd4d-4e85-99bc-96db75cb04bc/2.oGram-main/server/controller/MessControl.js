export const getMessages = async (req, res, next) => {
  try {
    const { from, to } = req.body;

    const messages = await MessModel.find({
      users: { $all: [from, to] },
    })
      .sort({ updatedAt: 1 })
      .lean();

    const projectedMessages = messages.map((msg) => ({
      fromSelf: msg.sender.toString() === from,
      message: msg.message.text,
    }));

    return res.json(projectedMessages);
  } catch (error) {
    return next(error);
  }
};