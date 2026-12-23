import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "my-hono-app",
		compatibilityDate: "2025-10-08",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker/index.ts",
		observability: {
			enabled: true,
		},
		// The Cloudflare Vite plugin serves the React app's client build as
		// static assets, falling back to index.html for client-side routes.
		assets: {
			notFoundHandling: "single-page-application",
		},
		env: {
			DATABASE: bindings.d1({
				name: "my-hono-db-test",
				id: "9a34f1ed-3add-489f-86c5-7b3b225242c9",
				// Connect to the real D1 database during `cf dev` instead of a
				// local SQLite file. Remove this to develop against local data.
				dev: {
					remote: true,
				},
			}),
		},
	},
});
