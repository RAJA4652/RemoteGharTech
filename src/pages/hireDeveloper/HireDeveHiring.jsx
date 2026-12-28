import dedecatedicon from "../../../assets/hireDeveloperFolder/dedecatedicon.svg";
import teamdevicon from "../../../assets/hireDeveloperFolder/teamdevicon.svg";
import projectbaseicon from "../../../assets/hireDeveloperFolder/projectbaseicon.svg";



const HireDevHiring = () => {
    const hiringModels = [

        {
            icon: dedecatedicon,
            title: "Dedecated Developer",
            desc: "full-time experts who integrate seamlessly into your company culture  and workflow ",
            features: ["160  hours per month ", "Daily standups ", "Direct Communication "],
            btn: "Hire Dedicated Talented",

        },
        {
            icon: teamdevicon,
            title: "Team Augmentation",
            desc: " Scale your existing internal team with specific expertise to hit critical deadlines. ",
            features: ["Rapid onboarding  ", " Specialized skillsets", "Scalable resources "],
            btn: "Augment My Team",
        },
        {

            icon: projectbaseicon,
            title: "Project Based  ",
            desc: "End-to-end delivery of defined project scopes with fixed milestones and costs. ",
            features: [" Fixed Price a timeline", "Maneged delivery", "Clear deliverables "],
            btn: "Start a Project"
        }

    ]

    return (
        <>
            <section className="py-8 px-5 bg-white">
                <div className="max-w-7xl mx-auto "  >
                    <div className="text-center mb-17 ">
                        <h1 className="text-[#4D4D4D] text-3xl md:text-4xl  Arial-regular  " >Flexible Hiring Models</h1>
                        <p className="mt-5 text-[#475569] text-[11px] md:text-[12px] lg:text-[14px]  xl:text-[16px] inter-regular">Choose the engagement structure that best fits your business goals and project requirements.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6  mt-8">

                        {hiringModels.map((modal, index) => {

                            return (

                                <div key={index} className="bg-gradient-to-br from-[#101540] to-[#2C35A2] p-8  border rounded-2xl shadow:sm  hover:shadow:md  transition  " >

                                    {/* icon  */}
                                    <div className="h-14 w-14 flex items-center justify-center bg-white/90  rounded-xl mb-6" >
                                        <img src={modal.icon} alt={modal.title} className="h-7 w-7 mx-auto my-auto " />
                                    </div>


                                    {/* title  */}

                                    <h3 className="text-white inter-bold mt-3 ">{modal.title}  </h3>

                                    {/* discription  */}
                                    <p className="text-[#C2C4C7]  text-[11px] sm:text-[12px] md:text-[15px] leading-relaxed mt-6">
                                        {modal.desc}
                                    </p>

                                    {/* features  */}
                                    <ul className="mt-6 space-y-3">
                                        {modal.features.map((feature, i) => {
                                            return (
                                                <li key={i} className="flex   text-white/80 inter-regular leading-relaxed  mt-3 gap-2 text-[11px] sm:text-[12px] md:text-[13px]">
                                                    <span className="text-white" aria-hidden="true">✓</span>
                                                    {feature}
                                                </li>
                                            )

                                        })}
                                    </ul>
                                    <a href="/contact">
                                        <button className="mt-8 w-full border  inter-bold bg-white/70 text-blue-600 font-medium py-2  rounded-lg hover:bg-blue-50 transition text-sm sm:text-base">
                                            {modal.btn}
                                        </button>
                                    </a>
                                </div>
                            )
                        })}

                    </div>
                </div>
            </section>
        </>
    )
}


export default HireDevHiring 