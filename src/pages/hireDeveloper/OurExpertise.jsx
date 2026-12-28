import { useState } from "react"

import  BitCoinicon from "../../../assets/hireDeveloperFolder/BitCoinicon.svg"
import smartContacticon from "../../../assets/hireDeveloperFolder/smartContacticon.svg"
import Aimlicon from "../../../assets/hireDeveloperFolder/Aimlicon.svg"
import wevDevicon from "../../../assets/hireDeveloperFolder/wevDevicon.svg"
import mobileicon from "../../../assets/hireDeveloperFolder/mobileicon.svg"
import DevOpsicon from "../../../assets/hireDeveloperFolder/DevOpsicon.svg"
import UiUxicon from "../../../assets/hireDeveloperFolder/UiUxicon.svg"
import fullStackicon from "../../../assets/hireDeveloperFolder/fullStackicon.svg"
import androidDevicon from "../../../assets/hireDeveloperFolder/androidDevicon.svg"
import iosDevicon from "../../../assets/hireDeveloperFolder/iosDevicon.svg"
import frontEndDevicon from "../../../assets/hireDeveloperFolder/frontEndDevicon.svg"
import backEndDevicon from "../../../assets/hireDeveloperFolder/backEndDevicon.svg"
import DataScienceicon from "../../../assets/hireDeveloperFolder/DataScienceicon.svg"
import machineicon from "../../../assets/hireDeveloperFolder/machineicon.svg"
import dockericon from "../../../assets/hireDeveloperFolder/dockericon.svg"
import CiCDicon from "../../../assets/hireDeveloperFolder/CiCDicon.svg"




const OurExpertise = () => {

    const [showAll, setShowAll] = useState(false)

    const AllSkils = [
        { icon: BitCoinicon, Name: "BlockChain" },
        { icon: smartContacticon, Name: "Smart Contract" },
        { icon: Aimlicon, Name: "AI/ML" },
        { icon: wevDevicon, Name: "Web Dev" },
        { icon: mobileicon, Name: "Mobile Dev" },
        { icon: DevOpsicon, Name: "DevOps" },
        { icon: UiUxicon, Name: "UI/UX" },
        { icon: fullStackicon, Name: "FullStack Developer" },
        { icon: androidDevicon, Name: "Android Development" },
        { icon: iosDevicon, Name: "iOS Development" },
        { icon: frontEndDevicon, Name: "Frontend Development" },
        { icon: backEndDevicon, Name: "Backend Development" },
        { icon: DataScienceicon, Name: "Data Science" },
        { icon: machineicon, Name: "Machine Learning" },
        { icon: dockericon, Name: "Docker" },
        { icon: CiCDicon, Name: "CI/CD" },
    ]

    const visibleSkills = showAll ? AllSkils : AllSkils.slice(0, 8)

    return (

        <section className="max-w-7xl mx-auto px-6 py-16">

            {/* Header */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">

                <div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-gray-700">
                        Our Specialized Expertise
                    </h2>

                    <p className="mt-4 text-gray-500 max-w-lg text-sm md:text-base">
                        Access a diverse pool of vetted engineering talent across modern
                        technology stacks.
                    </p>
                </div>

                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-6 md:mt-0 text-blue-600 font-medium flex items-center gap-2"
                >
                    {showAll ? "Show Less" : "View All Skills"} →
                </button>

            </div>

            {/* Skills Grid */}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">

                {visibleSkills.map((skill, index) => (

                    <div
                        key={index}
                        className="bg-white border rounded-xl shadow-sm hover:shadow-md transition p-8 flex flex-col items-center justify-center text-center"
                    >

                        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-100 mb-5">

                            <img src={skill.icon} alt={skill.Name} className="w-6 h-6" />

                        </div>

                        <h3 className="inter-bold text-[#0F172A] text-sm">
                            {skill.Name}
                        </h3>

                    </div>

                ))}

            </div>

        </section>

    )
}

export default OurExpertise


