import { UserRound } from "lucide-react";
export default function BuildYourTeam() {
  return (
    <section className="w-full">
      <h2 className="mb-3 text-xl font-bold text-black">
        Build your team
      </h2>

      <div className="rounded-xl border border-[#D1D1D8] p-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#071B70] text-[#66D9FF]">
          <UserRound size={20} fill="currentColor" />
        </div>

        <h3 className="mt-3 text-base font-bold text-black">
          Choose your agent
        </h3>

        <p className="mt-1 text-sm leading-[1.5] text-[#515B70]">
          An agent guides you through pricing, offers, negotiations, and more.
          Explore agents and pick someone you trust to advise you.
        </p>

        <button
          type="button"
          className="mt-4 flex h-8 w-full items-center justify-center rounded-lg border border-[#A5A8B5] font-semibold text-black transition-colors hover:bg-gray-50"
        >
          Find an agent
        </button>
      </div>
    </section>
  );
}
