
function HowItWorks() {
  return (
    <section className="w-full bg-[#F7F9FC] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

        <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          How to get a mortgage with{" "}
          <span className="text-[#006AFF]">Zillow Home Loans.</span>
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
          Confidently make strong offers with a verified pre-approval letter.
        </p>

        <a
          href="https://www.zillow.com/homeloans/apply/?ingress_source=homeloanslp_process_get-preapproved&source=Zillow&channel=Home_Loans"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center justify-center rounded-lg bg-[#006AFF] px-9 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Get pre-approved
        </a>

      </div>
      <img src="https://delivery.digitallibrary.zillowgroup.com/public/BAUsersMilestones-Desktop_Updated_png_CMS_Extra_Large.auto" alt="" />
    </section>
  );
}

export default HowItWorks;
