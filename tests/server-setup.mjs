import { createServer } from 'node:http';
import next from 'next';

export default async function setup({ provide }) {
  const app = next({ dev: false, hostname: '127.0.0.1' });
  await app.prepare();

  const server = createServer(app.getRequestHandler());
  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
  } catch (error) {
    await app.close();
    throw error;
  }

  provide('baseUrl', `http://127.0.0.1:${server.address().port}`);

  return async () => {
    try {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      });
    } finally {
      await app.close();
    }
  };
}
