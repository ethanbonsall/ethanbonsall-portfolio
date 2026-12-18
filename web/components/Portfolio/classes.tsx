type Course = {
  name: string;
  description: string;
};

const courses: Course[] = [
  {
    name: "Introduction to Machine Learning",
    description:
      "Applied ML methods across classification, regression, SVMs, hidden Markov models, PCA, and deep learning for tracking, speech recognition, and recommendation systems.",
  },
  {
    name: "Modern Web Programming",
    description:
      "Built and deployed full-stack applications with Next.js, TypeScript, and Tailwind CSS, focusing on scalable architecture, APIs, and responsive UI.",
  },
  {
    name: "Foundations of Software Engineering",
    description:
      "Completed multi-sprint Agile team projects emphasizing version control, automated testing, design patterns, and maintainable codebases.",
  },
  {
    name: "Software Engineering Lab",
    description:
      "Partnered with an industry sponsor to scope, architect, test, and deliver an end-to-end production software system.",
  },
  {
    name: "Foundations of Programming",
    description:
      "Reasoned about program structure, abstraction boundaries, and modular design principles that scale across large software systems.",
  },
  {
    name: "Mobile Computing Systems",
    description:
      "Engineered Android applications in Java with activity lifecycle management, local persistence, REST API integration, and collaborative UI workflows.",
  },
];

const Courses = () => {
  return (
    <section className="bg-background text-text px-4 sm:px-8 lg:px-12 pb-14 md:pb-20 w-full">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-8 md:mb-10">
          <span className="gradient-text">Coursework</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <div
              key={course.name}
              className="glass-card rounded-2xl p-6 group"
            >
              <h3 className="text-lg font-bold text-primary mb-2.5">
                {course.name}
              </h3>
              <p className="text-text/75 text-sm leading-relaxed">
                {course.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
