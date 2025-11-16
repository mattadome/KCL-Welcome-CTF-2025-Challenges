## Details

- Challenge name: Nextimal
- Challenge category: Web
- Challenge creator name/handle: @mkutay
- Description: A minimal blog I made with Next.js to showcase my thoughts! See if you like them.

## Running

Make sure you have [Bun](https://bun.sh/) installed. Then, run the following commands in your terminal:

```bash
bun run build # Build the project
bun start # Start the project on localhost
```

Or, you can use the provided Dockerfile:

```bash
docker build -t nextimal .
docker run -p 3000:3000 nextimal
```

## Challenge

The code isn't shared with the contestents. In Next.js, [enviroment variables](https://nextjs.org/docs/app/guides/environment-variables) can be divided into two categories: those that are exposed to the client-side and those that are only available on the server-side. The variables that are prefixed with `NEXT_PUBLIC_` are exposed to the client-side, while the others are only available on the server-side.

The ones that are exposed to the client are bundled into the JS sent to the browser, meaning anyone can see them by inspecting the source code. And, that's pretty much the entire challenge.

The flag is in the `.env` file as `NEXT_PUBLIC_FLAG`.