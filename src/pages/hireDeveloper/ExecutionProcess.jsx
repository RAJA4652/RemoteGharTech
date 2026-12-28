import processimg from "../../../assets/hireDeveloperFolder/processimg.svg";



export default function Executionprocess() {

  return (
    <section className="bg-white py-10 md:py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl Arial-regular text-[#4D4D4D]">
            Our Collaborative Process
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            We follow a structured, agile-based development lifecycle to ensure
            high-quality and timely delivery.
          </p>
        </div>

        {/* Desktop Timeline Image */}
        <div className="er">

          <img
            src={processimg}
            alt="Collaborative Process"  
            className="w-full object-contain"
          />

        </div>

     

      </div>
    </section>
  );
}