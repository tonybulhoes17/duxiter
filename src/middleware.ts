import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static, _next/image
     * - favicon, icons, manifest, service worker
     * - iscas e rotas públicas
     * - files with an extension (images, fonts, downloads…)
     */
    "/((?!_next/static|_next/image|favicon.ico|manifest.json|sw.js|workbox-|icons/|assets/|painel\\.html|instalar\\.html|comprovante\\.html|comprovante2\\.html|baixar\\.html|v(?:/|$)|api/og|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|woff2?|ttf|exe)$).*)",
  ],
};