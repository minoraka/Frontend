import React from "react";
import CourseItem from "../../components/CourseItem/CourseItem";

const HomePage = (props) => {
  // props - это данные из App.js

  // GET - получает данные (fetch / axios)
  // POST - отправляет данные
  // DELETE - удаляет данные
  // PUT - обновление данных полностью
  // PATCH - обновление данных частично

  // json-server - 

  return (
    <div className="coursesList">
      {/* перебираем courses и берем каждый элемент массива */}
      {props.courses.map((course) => (
        <CourseItem
          key={course.id}
          title={course.name}
          duration={course.duration}
          descr={course.descr}
          time={course.time}
          status={course.status}
          id={course.id}
        />
      ))}
    </div>
  );
};

export default HomePage;
