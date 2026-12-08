import SearchContent from "@/components/home/SearchContent";

export default function Home() {
  return (
    <section>
      <h1 className="text-center pb-7">Que filme procura?</h1>
      <div className="max-w-169 mx-auto">
        <SearchContent />
      </div>
    </section>
  );
}
