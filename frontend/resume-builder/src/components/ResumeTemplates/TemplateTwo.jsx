import React, { useRef, useEffect, useState } from "react";
import { LuGithub, LuMail, LuMapPinHouse, LuPhone, LuRss, LuUser } from "react-icons/lu";
import { RiLinkedinLine } from "react-icons/ri";
import ContactInfo from "../ResumeSections/ContactInfo";
import EducationInfo from "../ResumeSections/EducationInfo";
import LanguageSection from "../ResumeSections/LanguageSection";
import WorkExperience from "../ResumeSections/WorkExperience";
import ProjectInfo from "../ResumeSections/ProjectInfo";
import SkillSection from "../ResumeSections/SkillSection";
import CertificationInfo from "../ResumeSections/CertificationInfo";
import { formatYearMonth } from "../../utils/helper";

const DEFAULT_THEME = ["#FFF5F5", "#FED7D7", "#FEB2B2", "#E53E3E", "#2D3748"];

const Title = ({ text, color }) => (
  <div className="relative w-fit mb-2.5">
    <span
      className="absolute bottom-0 left-0 w-full h-2"
      style={{ backgroundColor: color }}
    ></span>
    <h2 className="relative text-sm font-bold">{text}</h2>
  </div>
);

const TemplateTwo = ({ resumeData, colorPalette, containerWidth }) => {
  const themeColors = colorPalette?.length > 0 ? colorPalette : DEFAULT_THEME;
  const resumeRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(800);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const actualBaseWidth = resumeRef.current.offsetWidth;
    setBaseWidth(actualBaseWidth);
    setScale(containerWidth / baseWidth);
  }, [containerWidth]);

  return (
    <div
      ref={resumeRef}
      className="p-3 bg-white"
      style={{
        transform: containerWidth > 0 ? `scale(${scale})` : "none",
        transformOrigin: "top left",
        width: containerWidth > 0 ? `${baseWidth}px` : "auto",
        height: "auto",
      }}
    >
      {/* Top header with profile image */}
      <div
        className="flex flex-col items-center text-center py-6 mb-6"
        style={{ backgroundColor: themeColors[1] }}
      >
        <div
          className="w-[110px] h-[110px] rounded-full flex items-center justify-center mb-3"
          style={{ backgroundColor: themeColors[0] }}
        >
          {resumeData.profileInfo.profilePreviewUrl ? (
            <img
              src={resumeData.profileInfo.profilePreviewUrl}
              alt="Profile"
              className="w-[100px] h-[100px] rounded-full object-cover"
            />
          ) : (
            <LuUser className="text-5xl" style={{ color: themeColors[4] }} />
          )}
        </div>
        <h1 className="text-2xl font-bold">{resumeData.profileInfo.fullName}</h1>
        <p className="text-sm">{resumeData.profileInfo.designation}</p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Main content left */}
        <div className="col-span-8 px-6">
          <Title text="Professional Summary" color={themeColors[2]} />
          <p className="text-sm font-medium">{resumeData.profileInfo.summary}</p>

          <div className="mt-4">
            <Title text="Work Experience" color={themeColors[2]} />
            {resumeData.workExperience.map((data, index) => (
              <WorkExperience
                key={`work_${index}`}
                company={data.company}
                role={data.role}
                duration={`${formatYearMonth(data.startDate)}-${formatYearMonth(
                  data.endDate
                )}`}
                durationColor={themeColors[4]}
                description={data.description}
              />
            ))}
          </div>

          <div className="mt-4">
            <Title text="Projects" color={themeColors[2]} />
            {resumeData.projects.map((project, index) => (
              <ProjectInfo
                key={`project_${index}`}
                title={project.title}
                description={project.description}
                githubLink={project.githubLink}
                liveDemoUrl={project.liveDemo}
                bgColor={themeColors[1]}
              />
            ))}
          </div>
        </div>

        {/* Sidebar right */}
        <div
          className="col-span-4 bg-gray-50 py-6 px-4"
          style={{ backgroundColor: themeColors[0] }}
        >
          <div className="flex flex-col gap-4">
            <ContactInfo
              icon={<LuMapPinHouse />}
              iconBG={themeColors[1]}
              value={resumeData.contactInfo.location}
            />
            <ContactInfo
              icon={<LuMail />}
              iconBG={themeColors[1]}
              value={resumeData.contactInfo.email}
            />
            <ContactInfo
              icon={<LuPhone />}
              iconBG={themeColors[1]}
              value={resumeData.contactInfo.phone}
            />
            {resumeData.contactInfo.linkedin && (
              <ContactInfo
                icon={<RiLinkedinLine />}
                iconBG={themeColors[1]}
                value={resumeData.contactInfo.linkedin}
              />
            )}
            {resumeData.contactInfo.github && (
              <ContactInfo
                icon={<LuGithub />}
                iconBG={themeColors[1]}
                value={resumeData.contactInfo.github}
              />
            )}
            <ContactInfo
              icon={<LuRss />}
              iconBG={themeColors[1]}
              value={resumeData.contactInfo.website}
            />
          </div>

          <div className="mt-5">
            <Title text="Skills" color={themeColors[2]} />
            <SkillSection
              skills={resumeData.skills}
              accentColor={themeColors[3]}
              bgColor={themeColors[1]}
            />
          </div>

          <div className="mt-5">
            <Title text="Education" color={themeColors[2]} />
            {resumeData.education.map((data, index) => (
              <EducationInfo
                key={`education_${index}`}
                degree={data.degree}
                institution={data.institution}
                duration={`${formatYearMonth(data.startDate)}-${formatYearMonth(
                  data.endDate
                )}`}
              />
            ))}
          </div>

          <div className="mt-5">
            <Title text="Languages" color={themeColors[2]} />
            <LanguageSection
              languages={resumeData.languages}
              accentColor={themeColors[3]}
              bgColor={themeColors[1]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateTwo;
