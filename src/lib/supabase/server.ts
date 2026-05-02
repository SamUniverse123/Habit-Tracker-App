import { createServerClient, parseCookieHeader, serializeCookieHeader } from '@supabase/ssr'
//import { envSecrets } from '../env'



export function getSupabaseServerClient(request: Request, headers: Headers) {
  return createServerClient(
    import.meta.env.VITE_SUPABASE_URL!,
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () =>
          parseCookieHeader(request.headers.get('cookie') ?? '').map(
            ({ name, value }) => ({ name, value: value ?? '' }),
          ),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            headers.append(
              'set-cookie',
              serializeCookieHeader(name, value, options),
            )
          })
        },
      },
    },
  )
}
