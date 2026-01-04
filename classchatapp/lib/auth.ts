import type { NextAuthOptions } from "next-auth"
import Google from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),

  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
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
      const email = (profile?.email ?? "").toLowerCase()
      if (!email.endsWith("@ucsb.edu")) return false
      return true
    },
  },

  pages: {
    signIn: "/auth",
    error: "/auth",
  },
}
