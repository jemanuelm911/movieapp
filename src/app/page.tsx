import { Search } from "lucide-react";

export default function Home() {
  return (
    <section>
      <h1 className="text-center pb-7">Que filme procura?</h1>
      <div className="relative max-w-169 mx-auto">
        <input
          type="text"
          placeholder="Introduza o nome do filme"
          className="border border-gray focus:outline-none focus:border-theme transition-colors duration-300 text-20px py-6 px-8.25 rounded-[35px] w-full block"
        />
        <Search
          size={26}
          className="absolute top-0 right-7.5 bottom-0 my-auto block text-gray"
        />
      </div>
    </section>
  );
}
