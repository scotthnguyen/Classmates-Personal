import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()
  if (!email || !email.endsWith("@ucsb.edu")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: chatRoomId } = await params
  const { searchParams } = new URL(req.url)
  const since = searchParams.get("since")

  const messages = await prisma.message.findMany({
    where: {
      chatRoomId,
      ...(since ? { createdAt: { gt: new Date(since) } } : {}),
    },
    include: {
      user: { include: { profile: true } },
    },
    orderBy: { createdAt: "asc" },
  })

  const shaped = messages.map((m) => ({
    id: m.id,
    sender: m.user.profile?.displayName ?? m.user.name ?? "Gaucho",
    avatar: m.user.profile?.avatar ?? "👤",
    message: m.content,
    timestamp: m.createdAt.toISOString(),
    userId: m.userId,
  }))

  return NextResponse.json({ messages: shaped })
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()
  if (!email || !email.endsWith("@ucsb.edu")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const { id: chatRoomId } = await params
  const body = await req.json()
  const content = String(body.content ?? "").trim()

  if (!content) {
    return NextResponse.json({ error: "content required" }, { status: 400 })
  }

  const message = await prisma.message.create({
    data: { chatRoomId, userId: user.id, content },
    include: { user: { include: { profile: true } } },
  })

  return NextResponse.json({
    message: {
      id: message.id,
      sender: message.user.profile?.displayName ?? message.user.name ?? "Gaucho",
      avatar: message.user.profile?.avatar ?? "👤",
      message: message.content,
      timestamp: message.createdAt.toISOString(),
      userId: message.userId,
    },
  })
}
