function updateProfile(req, res) {
  const { id, userId, passwordHash, ...allowedUpdates } = req.body ?? {};
  const updated = userModel.updateUser(req.user?.userId, allowedUpdates);

  if (!updated) {
    return res.status(404).json(formatError('User not found'));
  }

  return res.json(formatResponse(safeUser(updated), 'Profile updated'));
}