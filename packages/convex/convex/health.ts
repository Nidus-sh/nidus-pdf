import { APP_ID, APP_NAME } from "@nidus-pdf/shared";
import { query } from "./_generated/server";

export const ping = query({
  args: {},
  handler: async () => {
    return {
      ok: true,
      app: APP_ID,
      name: APP_NAME,
    };
  },
});
