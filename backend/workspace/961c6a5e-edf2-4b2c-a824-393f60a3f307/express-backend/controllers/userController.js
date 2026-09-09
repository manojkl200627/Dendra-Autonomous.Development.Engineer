function updateProfile(req, res) {
  const userId = req.user?.userId;
  const updateData = req.body ?? {};

  const updatedUser = userModel.updateUser(userId, updateData);

  if (!updatedUser) {
    return res.status(404).json(formatError('User not found'));
  }

  return res.json(formatResponse(safeUser(updatedUser), 'Profile updated'));
}