import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  const cookieStore = await cookies(); //"cacheComponents" e "partialPrefetching" no next.config.ts coloquei a false para poder usar as linguas consuante o cookie guardado no cliente
  const locale = cookieStore.get("locale")?.value || "pt";

  //const locale = "pt";

  const messages = (await import(`../../messages/${locale}.json`)).default;

  return {
    locale,
    messages,
  };
});
