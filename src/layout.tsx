import { html } from 'hono/html';

interface SiteData {
  title: string;
  children?: any;
}

const Layout = (props: SiteData) => html`
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>${props.title}</title>
    </head>
    <body>
      ${props.children}
    </body>
  </html>
`;

const Content = (props: { siteData: SiteData; name: string }) => (
  <Layout {...props.siteData}>
    <h1>Hello {props.name}</h1>
  </Layout>
);

export default Content;
