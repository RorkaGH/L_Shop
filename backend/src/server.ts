import { createServer } from 'node:http';

import { createApp } from './app.js';
import { ENV } from './config/env.js';

const app = createApp();
const server = createServer(app);

server.listen(ENV.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend running on http://localhost:${ENV.PORT}`);
});

