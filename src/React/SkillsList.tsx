import React, { useState } from "react";

const CategoryIcons = {
  "Frontend Development": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6 text-[var(--sec)] opacity-70"
    >
      <path d="M3 3H21C21.5523 3 22 3.44772 22 4V12C22 12.5523 21.5523 13 21 13H3C2.44772 13 2 12.5523 2 12V4C2 3.44772 2.44772 3 3 3ZM4 5V11H20V5H4ZM2 15H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V15ZM4 17V19H20V17H4Z"></path>
    </svg>
  ),
  "Backend Development": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6 text-[var(--sec)] opacity-70"
    >
      <path d="M12 2C13.6569 2 15 3.34315 15 5V6H19C20.1046 6 21 6.89543 21 8V10C21 11.1046 20.1046 12 19 12H15V14H19C20.1046 14 21 14.8954 21 16V18C21 19.1046 20.1046 20 19 20H15V21C15 22.6569 13.6569 24 12 24C10.3431 24 9 22.6569 9 21V20H5C3.89543 20 3 19.1046 3 18V16C3 14.8954 3.89543 14 5 14H9V12H5C3.89543 12 3 11.1046 3 10V8C3 6.89543 3.89543 6 5 6H9V5C9 3.34315 10.3431 2 12 2Z"></path>
    </svg>
  ),
};

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const skills = {
    "Frontend Development": [
      "Building responsive UIs with React & TypeScript",
      "State management and API integration",
      "Reusable component-based architecture",
      "Styling with Tailwind CSS",
    ],
    "Backend Development": [
      "REST API development with Node.js & NestJS",
      "Authentication using JWT & role-based access",
      "Database design with PostgreSQL & MongoDB",
      "CRUD operations and business logic implementation",
    ],
  };

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="text-left pt-3 md:pt-9">
      <h3 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        What I do?
      </h3>

      <ul className="space-y-4 mt-4 text-lg">
        {Object.entries(skills).map(([category, items]) => (
          <li key={category} className="w-full">
            <div
              onClick={() => toggleItem(category)}
              className="md:w-[400px] w-full bg-[#1414149c] rounded-2xl text-left hover:bg-opacity-80 transition-all border border-[var(--white-icon-tr)] cursor-pointer overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4">
                {CategoryIcons[category as keyof typeof CategoryIcons]}

                <div className="flex items-center gap-2 flex-grow justify-between">
                  <div className="min-w-0 max-w-[200px] md:max-w-none overflow-hidden">
                    <span className="block truncate text-[var(--white)] text-lg">
                      {category}
                    </span>
                  </div>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`w-6 h-6 text-[var(--white)] transform transition-transform flex-shrink-0 ${
                      openItem === category ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"></path>
                  </svg>
                </div>
              </div>

              <div
                className={`transition-all duration-300 px-4 ${
                  openItem === category
                    ? "max-h-[500px] pb-4 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 text-[var(--white-icon)] text-sm">
                  {items.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <span className="pl-1">•</span>
                      <li className="pl-3">{item}</li>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsList;