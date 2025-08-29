import React from 'react';

const educationData = [
  {
    degree: "Bachelor's in Science(Computer Applications)",
    institution: "St. Xavier's College, Ranchi",
    period: "2022 - 2025",
    description: "Specialized in Web designing and development.",
    achievements: ["SGPA: 8.28/10.0"]
  },
  {
    degree: "Intermediate of Science",
    institution: "Kendriya Vidyalaya Sangathan, CCL Ranchi",
    period: "2019 - 2021",
    achievements: ["Percentage: 80.4%",]
  }
];

const certifications = [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional Developer",
  "MongoDB Certified Developer",
  "Scrum Master Certification",
  "React Professional Certificate"
];

const Education = () => {
  return (
    <div className="animate-fadeIn">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education & Learning</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            My educational journey and continuous learning path in technology
          </p>
        </div>

        {/* Education Timeline */}
        <div className="space-y-8 mb-12">
          {educationData.map((edu, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="mb-2 md:mb-0">
                  <h3 className="text-xl font-semibold text-gray-900">{edu.degree}</h3>
                  <p className="text-blue-600 font-medium">{edu.institution}</p>
                </div>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  {edu.period}
                </span>
              </div>
              <p className="text-gray-700 mb-4">{edu.description}</p>
              <div className="flex flex-wrap gap-2">
                {edu.achievements.map((achievement, achIndex) => (
                  <span 
                    key={achIndex}
                    className="bg-white text-gray-700 px-3 py-1 rounded-lg text-sm border"
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Certifications & Achievements
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-4 flex items-center space-x-3 hover:shadow-md transition-all duration-200"
              >
                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700 font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Philosophy */}
        <div className="mt-12 text-center bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Continuous Learning</h3>
          <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed">
            I believe in lifelong learning and staying updated with the latest technologies. 
            I regularly take online courses, attend tech conferences, and contribute to open-source 
            projects to keep my skills sharp and current.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Education;