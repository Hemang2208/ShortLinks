import { getDb } from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    let { url, shorturl } = body;

    // 🔒 Basic sanitization
    url = url?.trim();
    shorturl = shorturl?.trim().toLowerCase();

    // ✅ Required fields
    if (!url || !shorturl) {
      return Response.json(
        { success: false, message: "URL and short URL are required" },
        { status: 400 },
      );
    }

    // ✅ URL validation
    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error();
      }
    } catch {
      return Response.json(
        { success: false, message: "Invalid URL format" },
        { status: 400 },
      );
    }

    // ✅ shorturl validation (IMPORTANT)
    if (!/^[a-z0-9-_]{3,20}$/.test(shorturl)) {
      return Response.json(
        {
          success: false,
          message: "Short URL must be 3-20 chars (a-z, 0-9, -, _ only)",
        },
        { status: 400 },
      );
    }

    const db = await getDb();
    const collection = db.collection("url");

    // ⚡ ATOMIC INSERT (fix race condition)
    try {
      const expirationDate = new Date();
      expirationDate.setDate(expirationDate.getDate() + 10980);

      await collection.insertOne({
        url,
        shorturl,
        createdAt: new Date(),
        expiresAt: expirationDate,
        visitCount: 0,
        lastAccessed: null,
      });

      return Response.json(
        {
          success: true,
          message: "Short URL created",
          shorturl,
          expiresAt: expirationDate,
        },
        { status: 201 },
      );
    } catch (err) {
      // 🔥 Handle duplicate key error (INDEX REQUIRED)
      if (err.code === 11000) {
        return Response.json(
          {
            success: false,
            message: "Short URL already exists",
          },
          { status: 409 },
        );
      }
      throw err;
    }
  } catch (error) {
    console.error("Generate API error:", error);

    return Response.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
