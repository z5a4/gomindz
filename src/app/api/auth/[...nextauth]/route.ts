import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "user@planetx.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Hardcoded demo user for testing
        if (credentials?.email === "user@planetx.com" && credentials?.password === "password123") {
          return {
            id: "1",
            name: "Felix User",
            email: "user@planetx.com",
            image: "https://api.dicebear.com/7.x/notionists/svg?seed=Felix"
          };
        }
        return null; // Invalid credentials
      }
    })
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET || "default_secret_for_development_only_12345",
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
