import { ownerOnly } from "@/lib/owner";
import { NextRequest, NextResponse } from "next/server";
import { fetchBlogs, saveBlog, deleteBlog, BlogPost } from "@/lib/db";

export async function GET() {
  try {
    const blogs = await fetchBlogs();
    return NextResponse.json({ success: true, blogs });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const denied = await ownerOnly(req);
  if (denied) return denied;
  try {
    const body = await req.json();
    const {title, excerpt, content, tags, readTime} = body;
    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: "Title and content are required." },
        { status: 400 }
      );
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const newBlog: BlogPost = {
      id: body.id || `blog-${Date.now()}`,
      slug: slug || `post-${Date.now()}`,
      title,
      excerpt: excerpt || content.slice(0, 160) + "...",
      content,
      tags: Array.isArray(tags) ? tags : ["Engineering", "Tech"],
      readTime: readTime || `${Math.max(1, Math.ceil(content.split(" ").length / 200))} min read`,
      author: "Raj Aryan",
      publishedAt: body.publishedAt || new Date().toISOString(),
    };

    const saved = await saveBlog(newBlog);
    return NextResponse.json({ success: true, blog: saved });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Server error saving blog post." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await ownerOnly(req);
  if (denied) return denied;
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Blog ID is required" },
        { status: 400 }
      );
    }

    await deleteBlog(id);
    return NextResponse.json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to delete blog post" },
      { status: 500 }
    );
  }
}
