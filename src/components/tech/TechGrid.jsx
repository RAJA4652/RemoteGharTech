import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Images
import frontEnd_1 from "../../../assets/techGrid/frontEnd_1.svg";
import frontEnd_2 from "../../../assets/techGrid/frontEnd_2.svg";
import frontEnd_3 from "../../../assets/techGrid/frontEnd_3.svg";
import frontEnd_4 from "../../../assets/techGrid/frontEnd_4.svg";
import frontEnd_5 from "../../../assets/techGrid/frontEnd_5.svg";
import frontEnd_6 from "../../../assets/techGrid/frontEnd_6.svg";

import database_1 from "../../../assets/techGrid/database_1.svg";
import database_2 from "../../../assets/techGrid/database_2.svg";
import database_3 from "../../../assets/techGrid/database_3.svg";
import database_4 from "../../../assets/techGrid/database_4.svg";
import database_5 from "../../../assets/techGrid/database_5.svg";
import database_6 from "../../../assets/techGrid/database_6.svg";

import mobile_1 from "../../../assets/techGrid/mobile_1.svg";
import mobile_2 from "../../../assets/techGrid/mobile_2.svg";
import mobile_3 from "../../../assets/techGrid/mobile_3.svg";
import mobile_4 from "../../../assets/techGrid/mobile_4.svg";
import mobile_5 from "../../../assets/techGrid/mobile_5.png";
import mobile_6 from "../../../assets/techGrid/mobile_6.png";

import emergingTech_1 from "../../../assets/techGrid/emergingTech_1.svg";
import emergingTech_2 from "../../../assets/techGrid/emergingTech_2.svg";
import emergingTech_3 from "../../../assets/techGrid/emergingTech_3.svg";
import emergingTech_4 from "../../../assets/techGrid/emergingTech_4.svg";
import emergingTech_5 from "../../../assets/techGrid/emergingTech_5.svg";




// Animations
const containerAnimation = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12 },
    },
};

const cardAnimation = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45 },
    },
};


// All Tech Data
const allItems = [
    // Frontend
    { id: "1", label: "React Native", img: frontEnd_1, category: "Frontend" },
    { id: "2", label: "Angular", img: frontEnd_2, category: "Frontend" },
    { id: "3", label: "HTML", img: frontEnd_3, category: "Frontend" },
    { id: "4", label: "Javascript", img: frontEnd_4, category: "Frontend" },
    { id: "5", label: "BootStrap", img: frontEnd_5, category: "Frontend" },
    { id: "6", label: "jQuery", img: frontEnd_6, category: "Frontend" },

    // Database
    { id: "13", label: "MySQL", img: database_1, category: "Database" },
    { id: "14", label: "Microsoft SQL", img: database_2, category: "Database" },
    { id: "15", label: "Postgre SQL", img: database_3, category: "Database" },
    { id: "16", label: "Mongo DB", img: database_4, category: "Database" },
    { id: "17", label: "Oracle", img: database_5, category: "Database" },
    { id: "18", label: "MariaDB", img: database_6, category: "Database" },

    // Mobile
    { id: "19", label: "Android", img: mobile_1, category: "Mobile" },
    { id: "20", label: "iOS", img: mobile_2, category: "Mobile" },
    { id: "21", label: "Ionic", img: mobile_3, category: "Mobile" },
    { id: "22", label: "React Native", img: mobile_4, category: "Mobile" },
    { id: "23", label: "Flutter", img: mobile_5, category: "Mobile" },
    { id: "24", label: "Hybrid", img: mobile_6, category: "Mobile" },

    // Blockchain
    // { id: "25", label: "Ethereum", img: blockChain_1, category: "Blockchain" },
    // { id: "26", label: "HyperLedger", img: blockChain_2, category: "Blockchain" },
    // { id: "27", label: "Gochain", img: blockChain_3, category: "Blockchain" },
    // { id: "28", label: "Solidity", img: blockChain_4, category: "Blockchain" },
    // { id: "29", label: "Carda", img: blockChain_5, category: "Blockchain" },
    // { id: "30", label: "Web3", img: blockChain_6, category: "Blockchain" },

    // Emerging
    { id: "31", label: "AI/ML", img: emergingTech_1, category: "Emerging Tech" },
    { id: "32", label: "Data Science", img: emergingTech_2, category: "Emerging Tech" },
    { id: "33", label: "Augmented Reality", img: emergingTech_3, category: "Emerging Tech" },
    { id: "34", label: "Virtual Reality", img: emergingTech_4, category: "Emerging Tech" },
    { id: "35", label: "IoT", img: emergingTech_5, category: "Emerging Tech" },
    // { id: "36", label: "Blockchain", img: emergingTech_6, category: "Emerging Tech" },
];


// Card Component
const TechCard = ({ item }) => {
    return (
        <motion.div
            variants={cardAnimation}
            whileHover={{ y: -6 }}
            className="bg-white border mx-auto w-full sm:w-50 h-auto sm:h-50 mt-2 sm:mt-1 border-[#A8B2E7] rounded-xl py-3 sm:py-2 px-2 sm:px-1 sm:p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow"
        >
            <div className="w-16 h-16 sm:w-22 sm:h-22 flex items-center justify-center mb-3 sm:mb-4">
                <img
                    src={item.img}
                    alt={item.label}
                    className="max-h-12 sm:max-h-20 pt-2 sm:pt-6 object-contain"
                />
            </div>

            <div className="text-sm sm:text-lg font-Arial text-[#0f1730]">
                {item.label}
            </div>
        </motion.div>
    );
};



// Main Component
const TechGrid = () => {
    const categories = [
        "Frontend",
        "Database",
        "Mobile",
        // "Blockchain",
        "Emerging Tech",
    ];

    const [activeCategory, setActiveCategory] = useState("Frontend");

    const filteredItems = allItems.filter(
        (item) => item.category === activeCategory
    );

    return (
        <section className="py-10 px-4 sm:px-6 lg:px-20 mt-2 overflow-hidden">

            {/* Heading */}
            <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl">Tools & Tech Stack</h2>
                <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm md:text-base">
                    We leverage the latest tools and technologies to build secure and scalable solutions.
                </p>
            </div>


            {/* tabs */}

            <div className="flex flex-wrap gap-6 justify-center mb-8">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat;

                    return (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={
                                isActive
                                    ? "px-4 py-2 sm:px-6 rounded-full text-sm sm:text-lg font-Arial bg-gradient-to-r from-[#2F327D] to-[#2B2A6D] text-white shadow-lg"
                                    : "px-4 py-2 sm:px-6 rounded-full text-sm sm:text-lg font-Arial text-[#1f2d4d]"
                            }
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>


            {/* Grid */}
            <div className="max-w-7xl mx-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        variants={containerAnimation}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
                    >
                        {filteredItems.map((item) => (
                            <TechCard key={item.id} item={item} />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default TechGrid;
