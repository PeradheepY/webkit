import React from "react";
import Hero from '@/components/Blocks/Hero/Hero';
import AboutMe from "@/components/Blocks/AboutMe/AboutMe";
import ExperienceBlock from "@/components/Blocks/Experience/Experience";
import Education from "@/components/Blocks/Education/Education";
import Resume from "@/components/Blocks/Resume/Resume";
import SkillSet from "@/components/Blocks/SkillSet/SkillSet";
import BoldTitle from "@/components/UI/Cards/BoldTitle/BoldTitle";
import MyWorks from "@/components/Blocks/MyWorks/MyWorks";

export default function Home() {
    return (
        <>
            <Hero />
            <AboutMe />
            <SkillSet />
            <ExperienceBlock />
            <Education />
            <BoldTitle />
            <MyWorks />
            <Resume />
        </>
    )
}
