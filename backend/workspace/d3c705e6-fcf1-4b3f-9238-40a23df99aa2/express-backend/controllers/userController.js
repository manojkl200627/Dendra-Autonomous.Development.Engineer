function safeUser(user) {
  if (!user || typeof user !== 'object') {
    return null;
  }

  const { passwordHash, password, ...rest } = user;
  return rest;
}