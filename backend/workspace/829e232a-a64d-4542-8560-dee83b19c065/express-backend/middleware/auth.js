/**
 * Generates a signed token for a given user ID.
 *
 * @param {string|number} userId - The identifier of the user.
 * @returns {string} The signed authentication token.
 */
function generateToken(userId) {
  const payload = Buffer.from(
    JSON.stringify({ userId, ts: Date.now() }),
    'utf8'
  ).toString('base64');

  const signature = crypto
    .createHmac('sha256', SECRET)
    .update(payload)
    .digest('hex');

  return `${payload}.${signature}`;
}