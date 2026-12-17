
function AgentListings() {
  const agents = [];

  return (
    <section className="w-full bg-white px-4 pb-12 pt-8 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Real Estate Agents
        </h2>

        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
          Find experienced real estate agents who can help you with your property journey.
        </p>
      </div>

      {/* Agents */}
      {agents.length > 0 ? (
        <div className="mx-auto grid max-w-[1075px] grid-cols-1 gap-5 md:grid-cols-2">
          {agents.map((agent) => (
            <div key={agent.id}>
              {/* Agent card will be added when backend data is available */}
            </div>
          ))}
        </div>
      ) : (
        <div className="mx-auto flex max-w-[1075px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-5 py-16 text-center">

          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
            <svg
              className="h-8 w-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              <circle cx="10" cy="10" r="6" />
              <path d="m15 15 5 5" />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-gray-900">
            No agents found
          </h3>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">
            We couldn't find any real estate agents at the moment.
            Please try again later.
          </p>

        </div>
      )}

    </section>
  );
}

export default AgentListings;
