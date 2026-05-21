import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "AQUI_VA_TU_DSN_DE_SENTRY",
  integrations: [],
  tracesSampleRate: 1.0,
});