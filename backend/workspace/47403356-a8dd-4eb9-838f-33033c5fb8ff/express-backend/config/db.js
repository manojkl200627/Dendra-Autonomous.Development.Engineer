function connectDB() {
  const connectedAt = new Date().toISOString();

  state.connected = true;
  state.connectedAt = connectedAt;

  console.log(`[db] connected at ${connectedAt}`);

  return state;
}