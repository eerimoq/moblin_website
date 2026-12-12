import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";

const base = existsSync("public/CNAME") ? "/" : "/moblin_website/";

export default defineConfig({
  base,
  plugins: [
    solid(),
    tailwindcss(),
    {
      name: "preload-fonts",
      transformIndexHtml: {
        order: "post",
        handler: (_, { bundle }) =>
          Object.keys(bundle ?? {})
            .filter((name) => /\/(fredoka|nunito-sans)-latin-\d+-normal-[^/]+\.woff2$/.test(name))
            .map((name) => ({
              tag: "link",
              attrs: {
                rel: "preload",
                href: base + name,
                as: "font",
                type: "font/woff2",
                crossorigin: "",
              },
              injectTo: "head",
            })),
      },
    },
  ],
  server: {
    host: true,
    port: 5174,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8070",
        rewrite: (path) => path.replace(/^\/api/, ""),
        selfHandleResponse: true,
        configure: (proxy) => {
          proxy.on("proxyRes", (proxyRes, req, res) => {
            const chunks: Buffer[] = [];
            proxyRes.on("data", (chunk) => chunks.push(chunk));
            proxyRes.on("end", () => {
              let body = Buffer.concat(chunks);
              if (req.url === "/streamers" && proxyRes.statusCode === 200) {
                const { streamers } = JSON.parse(body.toString());
                const counts = { twitch: 0, kick: 0 };
                for (const streamer of streamers) {
                  for (const channel of streamer.channels) {
                    if (channel.platform in counts) {
                      const count = counts[channel.platform as keyof typeof counts]++;
                      channel.live = count % 2 === 0;
                      channel.category = channel.live
                        ? ["Just Chatting", null, "Travel & Outdoors"][count % 3]
                        : null;
                      channel.title =
                        channel.live && count % 4 === 0
                          ? `Walking around town with ${channel.name} 🚶`
                          : null;
                      channel.thumbnail = channel.live
                        ? `https://picsum.photos/seed/${channel.name}/640/360`
                        : null;
                    }
                  }
                }
                body = Buffer.from(JSON.stringify({ streamers }));
              }
              res.writeHead(proxyRes.statusCode ?? 500, {
                ...proxyRes.headers,
                "content-length": body.length,
              });
              res.end(body);
            });
          });
        },
      },
    },
  },
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "chat-bot/index.html",
        "docs/index.html",
        "cards/index.html",
        "privacy/index.html",
        "404.html",
      ],
    },
  },
});
