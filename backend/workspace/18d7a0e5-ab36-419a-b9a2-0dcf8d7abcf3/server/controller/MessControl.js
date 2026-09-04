export const getMessages = async (req, res, next) => {
  try {
    const { from, to } = req.body;

    const messages = await MessModel.find({
      users: { $all: [from, to] },
    })
      .select("sender message.text")
      .sort({ updatedAt: 1 })
      .lean();

    const senderId = String(from);

    const projectedMessages = messages.map(({ sender, message }) => ({
      fromSelf: sender?.toString() === senderId,
      message: message?.text,
    }));

    return res.json(projectedMessages);
  } catch (error) {
    return next(error);
  }
};