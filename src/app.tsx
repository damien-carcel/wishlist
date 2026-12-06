import { Hono } from 'hono';

import Content from './layout';

const app = new Hono();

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
