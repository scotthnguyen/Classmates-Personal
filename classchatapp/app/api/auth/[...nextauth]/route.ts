import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const handler = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      // "hd" is a hint to show UCSB accounts; NOT security by itself
      authorization: {
        params: {
          hd: "ucsb.edu",
          prompt: "select_account",
        },
      },
    }),
  ],
  callbacks: {
    async signIn({ profile }) {
      const email = (profile?.email ?? "").toLowerCase();
      // SECURITY: enforce UCSB email
      if (!email.endsWith("@ucsb.edu")) return false;
      return true;
    },
  },
  pages: {
    signIn: "/auth", // your current auth page route (adjust if different)
    error: "/auth",  // send errors back here
  },
});

export { handler as GET, handler as POST };
