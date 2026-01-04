import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()

  if (!email) return NextResponse.json({ profile: null }, { status: 200 })

  const user = await prisma.user.findUnique({
    where: { email },
    include: { profile: true },
  })

  return NextResponse.json({ profile: user?.profile ?? null })
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()

  if (!email || !email.endsWith("@ucsb.edu")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json()

  const displayName = String(body.displayName ?? "").trim()
  const avatar = String(body.avatar ?? "👤")
  const major = body.major ? String(body.major) : null

  if (!displayName) {
    return NextResponse.json({ error: "displayName required" }, { status: 400 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ error: "User not found (sign in again)" }, { status: 404 })
  }

  const profile = await prisma.profile.upsert({
    where: { userId: user.id },
    update: {
      displayName,
      avatar,
      major,
      showRealName: !!body.showRealName,
      allowDMs: !!body.allowDMs,
      showAvailability: body.showAvailability !== false,
    },
    create: {
      userId: user.id,
      displayName,
      avatar,
      major,
      showRealName: !!body.showRealName,
      allowDMs: !!body.allowDMs,
      showAvailability: body.showAvailability !== false,
    },
  })

  return NextResponse.json({ profile })
}
