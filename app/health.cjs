function health() {
  return {
    status: 200,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
    },
    body: JSON.stringify({ status: 'ok' }),
  };
}

module.exports = { health };
