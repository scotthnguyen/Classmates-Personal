import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()
  if (!email || !email.endsWith("@ucsb.edu")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id: chatRoomId } = await params

  const chatRoom = await prisma.chatRoom.findUnique({
    where: { id: chatRoomId },
    include: {
      class: {
        include: {
          enrollments: {
            include: { user: { include: { profile: true } } },
          },
        },
      },
    },
  })

  if (!chatRoom) {
    return NextResponse.json({ error: "Chat room not found" }, { status: 404 })
  }

  const members = chatRoom.class.enrollments.map(({ user }) => ({
    id: user.id,
    name: user.profile?.displayName ?? user.name ?? "Gaucho",
    avatar: user.profile?.avatar ?? "👤",
    major: user.profile?.major ?? undefined,
  }))

  return NextResponse.json({
    members,
    classInfo: {
      courseCode: chatRoom.class.courseCode,
      days: chatRoom.class.days,
      time: chatRoom.class.time,
    },
  })
}
