import crypto from 'crypto';
import { cookies } from 'next/headers';
import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { userRepository } from '../db/repositories/user.repository';
import bcrypt from 'bcryptjs';
import { signGuestId, verifyGuestId } from '../lib/security';

const GUEST_COOKIE_NAME = 'nahj_guest_id';

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = (credentials.email as string).trim().toLowerCase();
        const password = credentials.password as string;

        const user = await userRepository.findByEmail(email);
        if (!user) {
          return null;
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
          return null;
        }

        await userRepository.updateLastLogin(user._id.toString());

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          image: user.image,
        };
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret:
    process.env.NEXTAUTH_SECRET ||
    process.env.AUTH_SECRET ||
    (process.env.NODE_ENV !== 'production'
      ? 'nahj-dev-only-ephemeral-fallback-secret-32chars'
      : undefined),
});

/**
 * Returns the authenticated user's ID, or null if exploring as a guest.
 */
export async function getAuthenticatedUserId(): Promise<string | null> {
  try {
    const session = await auth();
    if (session?.user?.id) {
      return session.user.id;
    }
  } catch {
    // Session unavailable
  }
  return null;
}

/**
 * Returns the authenticated user's ID or an isolated, HMAC-signed HTTP-only per-browser guest ID.
 * Prevents cross-user IDOR exposure on shared anonymous sessions.
 */
export async function getSessionUserId(): Promise<string> {
  const authedId = await getAuthenticatedUserId();
  if (authedId) {
    return authedId;
  }

  try {
    const cookieStore = await cookies();
    const existing = verifyGuestId(cookieStore.get(GUEST_COOKIE_NAME)?.value);
    if (existing) {
      return existing;
    }

    const newGuestId = crypto.randomBytes(12).toString('hex');
    try {
      cookieStore.set(GUEST_COOKIE_NAME, signGuestId(newGuestId), {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 30 * 24 * 60 * 60,
      });
    } catch {
      // Read-only rendering contexts cannot mutate cookies; ephemeral ID still isolates this request
    }
    return newGuestId;
  } catch {
    return crypto.randomBytes(12).toString('hex');
  }
}
