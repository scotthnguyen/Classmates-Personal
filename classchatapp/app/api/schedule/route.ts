import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { prisma } from "@/lib/prisma"
import { authOptions } from "@/lib/auth"

interface ClassInput {
  courseCode: string
  section?: string
  days?: string
  time?: string
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  const email = session?.user?.email?.toLowerCase()

  if (!email || !email.endsWith("@ucsb.edu")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const body = await req.json()
  const classes: ClassInput[] = Array.isArray(body.classes) ? body.classes : []

  if (!classes.length) {
    return NextResponse.json({ error: "No classes provided" }, { status: 400 })
  }

  const enrolled = await Promise.all(
    classes.map(async ({ courseCode, section, days, time }) => {
      const cls = await prisma.class.upsert({
        where: { courseCode },
        update: { section: section ?? undefined, days: days ?? undefined, time: time ?? undefined },
        create: { courseCode, section, days, time },
      })

      await prisma.chatRoom.upsert({
        where: { classId: cls.id },
        update: {},
        create: { classId: cls.id },
      })

      await prisma.enrollment.upsert({
        where: { userId_classId: { userId: user.id, classId: cls.id } },
        update: {},
        create: { userId: user.id, classId: cls.id },
      })

      return cls.id
    })
  )

  return NextResponse.json({ enrolled })
}
