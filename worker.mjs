import app from "vinext/server/fetch-handler";
export * from "vinext/server/fetch-handler";
import { publicPage } from "./public-cache.mjs";

export default {
  ...app,
  fetch(request, env, context) {
    return publicPage(request, caches.default, context, req => app.fetch(req, env, context));
  },
};
