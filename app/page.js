import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="select-none bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 min-h-screen flex items-center justify-center">
      <section className="bg-white bg-opacity-80 rounded-3xl shadow-2xl p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex flex-col justify-center items-center gap-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 text-center">
            The Best URL Shortener in the Market
          </h1>
          <p className="text-lg md:text-xl font-medium text-gray-700 text-center">
            We are the most straightforward URL Shortener. <br />
            Shorten your URL with us and get the best experience.
          </p>
          <div className="flex space-x-4 py-4">
            <Link href="/shorten">
              <p className="text-white bg-purple-600 font-bold py-2 px-4 rounded-full shadow-lg hover:bg-purple-500 transition duration-300 ease-in-out transform hover:scale-105">
                Try Now
              </p>
            </Link>
            <Link target="_blank" href="https://github.com/Hemang2208/ShortLinks">
              <p className="text-white bg-gray-800 font-bold py-2 px-4 rounded-full shadow-lg hover:bg-gray-700 transition duration-300 ease-in-out transform hover:scale-105">
                GitHub
              </p>
            </Link>
          </div>
        </div>
        <div className="select-none flex justify-center items-center relative">
          <Image
            src="/Logo.jpg"
            alt="URL Shortener Logo"
            width={400}
            height={400}
            className="select-none rounded-full shadow-lg pointer-events-none"
            draggable="false"
          />
        </div>
      </section>
    </main>
  );
}
