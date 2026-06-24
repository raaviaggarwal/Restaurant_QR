import { createContext, useState, useEffect } from "react";
import menuData from "./data/menu.json";
export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        name: "Rahul Sharma",
        course: "BCA",
        college: "ABC College",
        percentage: 85,
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );
  }, [students]);

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};