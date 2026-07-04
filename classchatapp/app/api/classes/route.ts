import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()

  if (!email || !email.endsWith("@ucsb.edu")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ classes: [] })
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      class: {
        include: {
          chatRoom: true,
          _count: { select: { enrollments: true } },
        },
      },
    },
  })

  const classes = enrollments.map(({ class: cls }) => ({
    id: cls.id,
    courseCode: cls.courseCode,
    section: cls.section,
    days: cls.days,
    time: cls.time,
    chatRoomId: cls.chatRoom?.id ?? null,
    classmateCount: cls._count.enrollments,
  }))

  return NextResponse.json({ classes })
}
