
import aboutbannerimg from "../../assets/aboutbannerimg.svg"

export default function CTASection() {
  return (
    <section className="px-4 lg:px-10 py-12 bg-white">
      <div className="max-w-7xl mx-auto">


        <div
          className="relative rounded-xl overflow-hidden "
          style={{
            backgroundImage: `url(${aboutbannerimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          {/* Content */}
          <div className="relative z-10 px-6 py-10 md:px-14 md:py-20 max-w-3xl text-white">

            <h2 className="text-2xl  Arial-bold leading-tight">
              Build the Future With
              <br />
              Remoteghrtech  Technologies
            </h2>

            <p className="mt-6 text-gray-400  md:text-sm inter-regular leading-tight text-sm md:text-base">
              Ready to transform your business with intelligent automation and
              decentralized solutions? Our experts are standing by to help you
              scale.
            </p>
            <a href="/Contact" className="flex justify-center md:justify-start">
              <button className="mt-8 bg-white  px-6 py-2 md:py-3 rounded-lg shadow hover:bg-gray-300 transition">

                <span className="bg-gradient-to-r from-[#2C35A2]  to-[#101540] bg-clip-text text-transparent inter-bold">
                  Get a Free Consultation
                </span>

              </button>
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}