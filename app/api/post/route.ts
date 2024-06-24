import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

import prismadb from "@/lib/prismadb";

export async function POST(request: NextRequest) {
  const user = await currentUser();

  try {
    const body = await request.json();

    const { title, content } = body;

    const post = await prismadb.post.create({
      data: {
        clerkUserId: user?.id as string,
        content: content,
        title: title,
      },
    });

    return NextResponse.json(post);
  } catch (e) {
    console.error(`Error creating post form from server side: `, e);
  }
}
