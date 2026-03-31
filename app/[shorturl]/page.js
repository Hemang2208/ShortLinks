import { redirect } from "next/navigation";
import { getDb } from "@/lib/mongodb";

export const runtime = "nodejs"; // change to 'edge' after Redis integration

export default async function Page({ params }) {
  const shorturl = params.shorturl;

  try {
    const db = await getDb();
    const collection = db.collection("url");

    // ⚡ Fast lookup (ensure index exists on shorturl)
    const doc = await collection.findOne(
      { shorturl },
      { projection: { url: 1 } }, // only fetch required field
    );

    if (doc?.url) {
      redirect(doc.url);
    } else {
      redirect(process.env.NEXT_PUBLIC_HOST);
    }
  } catch (error) {
    console.error("Redirect error:", error);
    redirect(process.env.NEXT_PUBLIC_HOST);
  }
}
