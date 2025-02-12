import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();
    const { url, shorturl } = body;

    // Validate required fields
    if (!url || !shorturl) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "Both URL and short URL are required!",
        },
        { status: 400 }
      );
    }

    // Validate URL format
    if (!/^https?:\/\//.test(url)) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "Invalid URL! It must start with 'https://' or 'http://'.",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("shortlinks");
    const collection = db.collection("url");

    // Check if the short URL already exists
    const existingDoc = await collection.findOne({ shorturl });
    if (existingDoc) {
      return Response.json(
        {
          success: false,
          error: true,
          message: "Short URL already exists! Please choose a different one.",
        },
        { status: 409 }
      );
    }

    // Set expiration date (10,980 days from now)
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 10980);

    // Insert into database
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
        error: false,
        message: "URL Generated Successfully!",
        shorturl,
        expiresAt: expirationDate,
        visitCount: 0,
        lastAccessed: null,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error generating short URL:", error);
    return Response.json(
      { success: false, error: true, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
