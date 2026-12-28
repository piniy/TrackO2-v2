import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleLocale = createMiddleware(routing);

// First visits open in Indonesian even on an English-language browser, as on the
// old site. A language the visitor picks is remembered in next-intl's cookie.
export default function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.delete("accept-language");
  return handleLocale(new NextRequest(request, { headers }));
}

export const config = {
  matcher: "/((?!api|v1|_next|_vercel|.*\\..*).*)",
};
