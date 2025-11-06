const Education = () => {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University Name",
      period: "2018 - 2022",
      description: "Focused on software engineering, algorithms, and data structures. Graduated with honors.",
      achievements: [
        "GPA: 3.8/4.0",
        "Dean's List all semesters",
        "Member of Computer Science Club"
      ]
    },
    {
      degree: "High School Diploma",
      institution: "High School Name",
      period: "2014 - 2018",
      description: "Specialized in Mathematics and Science with advanced coursework in computer programming.",
      achievements: [
        "Valedictorian",
        "National Merit Scholar",
        "Programming Competition Winner"
      ]
    }
  ];

  const certifications = [
    "AWS Certified Solutions Architect",
    "React Developer Certification",
    "Full Stack Web Development Bootcamp"
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My academic background and continuous learning journey.
          </p>
        </div>

        <div className="space-y-8 mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                  <p className="text-lg text-blue-600 font-medium">{edu.institution}</p>
                </div>
                <span className="text-gray-600 font-medium mt-2 md:mt-0">{edu.period}</span>
              </div>
              <p className="text-gray-700 mb-4">{edu.description}</p>
              <ul className="space-y-2">
                {edu.achievements.map((achievement, achIndex) => (
                  <li key={achIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-gray-700">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg border border-gray-200 text-center hover:shadow-md transition-shadow duration-200"
              >
                <p className="text-gray-800 font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
