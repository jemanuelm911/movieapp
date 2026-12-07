import { Search } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <section>
      <h1 className="text-center pb-7">Que filme procura?</h1>
      <div className="max-w-169 mx-auto">
        <div className="relative z-2">
          <input
            type="text"
            placeholder="Introduza o nome do filme"
            className="bg-white border border-gray focus:outline-none py-6 px-8.25 rounded-[35px] w-full block"
          />
          <Search
            size={26}
            className="absolute top-0 right-7.5 bottom-0 my-auto block text-gray"
          />
        </div>
        <div className="relative z-1 border border-gray border-t-0 rounded-b-[35px] px-3.5 pt-10 pb-4 -mt-8 ml-[8px] w-[calc(100%-16px)]">
          <ul className="block">
            <li>
              <Link
                href="/movies/tt1201607"
                className="block text-foreground p-2 bg-white hover:text-white hover:bg-gray transition-colors duration-300"
              >
                Harry Potter and the Deathly Hallows: Part 2 (2011)
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
