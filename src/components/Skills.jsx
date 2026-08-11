import React from 'react';
import { portfolioData } from '../data/portfolioData.js';

const SkillIcon = ({ type }) => {
  if (type === 'mastery') {
    return (
      <svg className="w-8 h-8 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    );
  }

  if (type === 'experience') {
    return (
      <svg className="w-8 h-8 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }

  return (
    <svg className="w-8 h-8 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
};

const SkillCard = ({ title, skillItems, icon }) => (
  <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-lg border border-sky-500/30 hover:border-sky-500 transition-all duration-300 shadow-lg hover:shadow-sky-500/20 overflow-hidden max-h-[400px] hover:max-h-[800px]">
    <div className="flex items-center gap-3 mb-6">
      {icon}
      <h3 className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
        {title}
      </h3>
    </div>
    <div className="space-y-4">
      {skillItems.map((skill, index) => (
        <div key={index}>
          <div className="flex justify-between mb-2">
            <span className="text-gray-300 font-medium">{skill.name}</span>
            <span className="text-sky-400 font-semibold">{skill.level}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-sky-500 to-blue-600 h-2.5 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>
      ))}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-900 to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-300" />
    </div>
  </div>
);

const Skills = () => {
  const { skills: skillsSection, workExperience } = portfolioData;
  const mergedItems = skillsSection.items
    || skillsSection.blocks?.flatMap((block) => block.items || [])
    || [];
  const experienceEntries = workExperience?.entries || [];

  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
              {skillsSection.title}
            </span>
          </h2>
          <p className="text-gray-400 text-lg">{skillsSection.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <SkillCard
              title={skillsSection.cardTitle || 'Skills'}
              skillItems={mergedItems}
              icon={<SkillIcon type="mastery" />}
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <SkillIcon type="experience" />
              <h3 className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                {workExperience?.title || 'Work Experience'}
              </h3>
            </div>

            <div className="space-y-4">
              {experienceEntries.length > 0 ? (
                experienceEntries.map((experience, index) => (
                  <div
                    key={index}
                    className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-lg border border-sky-500/30 hover:border-sky-500 transition-all duration-300 shadow-lg hover:shadow-sky-500/20 overflow-hidden"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-bold text-white">{experience.role}</h4>
                        <p className="text-sky-400 text-sm font-medium">{experience.company}</p>
                      </div>
                      <span className="px-3 py-1 bg-sky-500/10 text-sky-400 text-sm rounded-full border border-sky-500/30 whitespace-nowrap">
                        {experience.period}
                      </span>
                    </div>
                    {experience.location && (
                      <p className="text-gray-400 text-sm mb-2">{experience.location}</p>
                    )}
                    <div className="text-gray-300 text-sm space-y-1">
                      <p>{experience.description}</p>
                      {experience.highlights && experience.highlights.length > 0 && (
                        <ul className="list-disc list-inside text-gray-400">
                          {experience.highlights.map((highlight, highlightIndex) => (
                            <li key={highlightIndex}>{highlight}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-900 to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-300" />
                  </div>
                ))
              ) : (
                <p className="text-gray-400">Add work experience entries in portfolioData.js to display them here.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
