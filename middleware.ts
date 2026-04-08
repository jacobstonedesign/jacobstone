import { next } from '@vercel/edge';

export const config = {
  matcher: ['/((?!_vercel|.*\\.(?:ico|svg|png|jpg|jpeg|gif|webp|woff2?|css|js)).*)'],
};

export default function middleware(request: Request) {
  const password = process.env.SITE_PASSWORD;

  // No password set — allow everything through (local dev)
  if (!password) return next();

  const auth = request.headers.get('authorization') ?? '';

  if (auth.startsWith('Basic ')) {
    try {
      const decoded    = atob(auth.slice(6));
      const colonIndex = decoded.indexOf(':');
      const supplied   = decoded.slice(colonIndex + 1);
      if (supplied === password) return next();
    } catch {
      // malformed header — fall through to 401
    }
  }

  return new Response('Access restricted', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Jacob Stone Design", charset="UTF-8"',
      'Content-Type':     'text/plain',
    },
  });
}
