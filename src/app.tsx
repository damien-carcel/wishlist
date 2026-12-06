import { serveStatic } from '@hono/bun';
import { Hono } from 'hono';

import Content from './layout';

const app = new Hono();

app.use('/favicon.ico', serveStatic({ path: './public/favicon.ico' }));

app.get('/', (c) => {
  const props = {
    name: 'Hono!',
    siteData: {
      title: 'Wishlist',
    },
  };
  return c.html(<Content {...props} />);
});

export default app;
