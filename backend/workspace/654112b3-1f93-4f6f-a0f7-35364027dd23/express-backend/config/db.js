// config/db.js
// Simulated database connection (in-memory, no external DB required).

const state = { connected: false, connectedAt: null };

/** 1. "Connect" to the in-memory store */
function connectDB() {
  state.connected = true;
  state.connectedAt = new Date().toISOString();
  console.log(`[db] connected at ${state.connectedAt}`);
  return state;
}

/** 2. "Disconnect" from the in-memory store */
function disconnectDB() {
  state.connected = false;
  console.log('[db] disconnected');
  return state;
}

/** 3. Check current connection status */
function checkConnection() {
  return { ...state };
}

module.exports = { connectDB, disconnectDB, checkConnection };
