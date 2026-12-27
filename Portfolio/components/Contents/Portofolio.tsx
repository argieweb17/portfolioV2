import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { FaCode } from "react-icons/fa";
import { LiaCertificateSolid } from "react-icons/lia";
import Header from "../utils/Header";
import CardProject from "../utils/card-project";
import CardCertificates from "../utils/card-certificates";
import CardStack from "../utils/card-stack";
import { Project } from "@/data/Project";
import { Skill_data } from "@/data/Skills";
import { Button } from "../ui/button";
import { GraduationCap, Images, LucideBlocks } from "lucide-react";
import { Certificates } from "@/data/Certificates";
import { LuPencilRuler } from "react-icons/lu";

const Portofolio = () => {
  const visibleProjectItems = Project.filter(
    (project) =>
      project.category !== "graphic" &&
      project.category !== "academic" &&
      Boolean(project.img)
  );
  const visibleGraphicItems = Project.filter(
    (project) => project.category === "graphic" && Boolean(project.img)
  );
  const visibleAcademicItems = Project.filter(
    (project) => project.category === "academic" && Boolean(project.img)
  );
  const designSkillNames = new Set([
    "Figma",
    "Adobe Illustrator",
    "Canva",
    "Adobe Photoshop",
    "Adobe Lightroom",
  ]);
  const designItems = Skill_data.filter((skill) =>
    designSkillNames.has(skill.skill_name)
  );

  // State to control the number of items displayed
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [visibleGraphics, setVisibleGraphics] = useState(6);
  const [visibleAcademics, setVisibleAcademics] = useState(6);
  const [visibleCertificates, setVisibleCertificates] = useState(6);
  const [visibleStack, setVisibleStack] = useState(14);

  // Function to toggle the number of visible items
  const toggleVisibleProjects = () =>
    setVisibleProjects((prev) => (prev === 6 ? visibleProjectItems.length : 6));
  const toggleVisibleGraphics = () =>
    setVisibleGraphics((prev) => (prev === 6 ? visibleGraphicItems.length : 6));
  const toggleVisibleAcademics = () =>
    setVisibleAcademics((prev) => (prev === 6 ? visibleAcademicItems.length : 6));
  const toggleVisibleCertificates = () =>
    setVisibleCertificates((prev) => (prev === 6 ? Certificates.length : 6));
  const toggleVisibleStack = () =>
    setVisibleStack((prev) => (prev === 14 ? Skill_data.length : 14));

  return (
    <section id="portfolio">
      <Header
        title="Portfolio Showcase"
        description="Explore my journey through projects, certifications, and technical
          expertise. Each section represents a milestone in my continuous
          learning path."
      />
      <Tabs
        defaultValue="Projects"
        className=" flex flex-col items-center z-20"
      >
        <TabsList className="flex flex-col md:flex-row items-center justify-center bg-transparent border-2 border-gray-800 rounded-lg md:p-5 py-2 z-20 ">
          <TabsTrigger value="Projects">
            <div className="flex flex-col items-center md:p-3 py-5">
              <FaCode size={32} />
              <h1>Projects</h1>
            </div>
          </TabsTrigger>
          <TabsTrigger value="Graphic">
            <div className="flex flex-col items-center md:p-3 py-5">
              <Images size={32} />
              <h1>Graphic</h1>
            </div>
          </TabsTrigger>
          <TabsTrigger value="Certificates">
            <div className="flex flex-col items-center md:p-3 py-5">
              <LiaCertificateSolid size={32} />
              <h1>Certificates</h1>
            </div>
          </TabsTrigger>
          <TabsTrigger value="Stack">
            <div className="flex flex-col items-center md:p-3 py-5">
              <LucideBlocks size={32} />
              <h1>Tech Stack</h1>
            </div>
          </TabsTrigger>
          <TabsTrigger value="Design">
            <div className="flex flex-col items-center md:p-3 py-5">
              <LuPencilRuler size={32} />
              <h1>Design</h1>
            </div>
          </TabsTrigger>
          <TabsTrigger value="Academic">
            <div className="flex flex-col items-center md:p-3 py-5">
              <GraduationCap size={32} />
              <h1>Academic</h1>
            </div>
          </TabsTrigger>
        </TabsList>
        {/* Projects */}
        <TabsContent value="Projects">
          <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mx-10">
            {visibleProjectItems.slice(0, visibleProjects).map((project, index) => (
              <CardProject
                key={project.id}
                id={project.id}
                Img={project.img}
                Title={project.name}
                Description={project.description}
                ProjectLink={project.link}
                delay={visibleProjects > 6 ? index / 30 : index / 10}
              />
            ))}
          </div>
          {visibleProjectItems.length > 6 && (
            <Button
              variant={"outline"}
              className="mx-10 mt-5 z-20"
              onClick={toggleVisibleProjects}
            >
              {visibleProjects === 6 ? "See More" : "See Less"}
            </Button>
          )}
        </TabsContent>
        {/* Graphic */}
        <TabsContent value="Graphic">
          <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mx-10">
            {visibleGraphicItems.slice(0, visibleGraphics).map((graphic, index) => (
              <CardProject
                key={graphic.id}
                id={graphic.id}
                Img={graphic.img}
                Title={graphic.name}
                Description={graphic.description}
                ProjectLink={graphic.link}
                delay={visibleGraphics > 6 ? index / 30 : index / 10}
              />
            ))}
          </div>
          {visibleGraphicItems.length > 6 && (
            <Button
              variant={"outline"}
              className="mx-10 mt-5 z-20"
              onClick={toggleVisibleGraphics}
            >
              {visibleGraphics === 6 ? "See More" : "See Less"}
            </Button>
          )}
        </TabsContent>
        {/* Certificates */}
        <TabsContent value="Certificates">
          <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mx-10">
            {Certificates.slice(0, visibleCertificates).map((sertif, index) => (
              <CardCertificates
                key={index}
                ImgSertif={sertif.link}
                delay={visibleCertificates > 6 ? index / 30 : index / 10}
              />
            ))}
          </div>
          {Certificates.length > 6 && (
            <Button
              variant={"outline"}
              className="mx-10 mt-5 z-20"
              onClick={toggleVisibleCertificates}
            >
              {visibleCertificates === 6 ? "See More" : "See Less"}
            </Button>
          )}
        </TabsContent>
        {/* Stack */}
        <TabsContent value="Stack">
          <div className="grid md:grid-cols-7 grid-cols-2 gap-5 mx-10">
            {Skill_data.slice(0, visibleStack).map((skill, index) => (
              <CardStack
                key={index}
                TechStackIcon={skill.Image}
                Language={skill.skill_name}
                delay={visibleStack > 14 ? index / 30 : index / 10}
              />
            ))}
          </div>
          {Skill_data.length > 14 && (
            <Button
              variant={"outline"}
              className="mx-10 mt-5 z-20"
              onClick={toggleVisibleStack}
            >
              {visibleStack === 14 ? "See More" : "See Less"}
            </Button>
          )}
        </TabsContent>
        {/* Design */}
        <TabsContent value="Design">
          <div className="grid md:grid-cols-7 grid-cols-2 gap-5 mx-10">
            {designItems.map((skill, index) => (
              <CardStack
                key={skill.id}
                TechStackIcon={skill.Image}
                Language={skill.skill_name}
                delay={index / 10}
              />
            ))}
          </div>
        </TabsContent>
        {/* Academic */}
        <TabsContent value="Academic">
          <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mx-10">
            {visibleAcademicItems
              .slice(0, visibleAcademics)
              .map((academic, index) => (
                <CardProject
                  key={academic.id}
                  id={academic.id}
                  Img={academic.img}
                  Title={academic.name}
                  Description={academic.description}
                  ProjectLink={academic.link}
                  delay={visibleAcademics > 6 ? index / 30 : index / 10}
                />
              ))}
          </div>
          {visibleAcademicItems.length > 6 && (
            <Button
              variant={"outline"}
              className="mx-10 mt-5 z-20"
              onClick={toggleVisibleAcademics}
            >
              {visibleAcademics === 6 ? "See More" : "See Less"}
            </Button>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default Portofolio;
