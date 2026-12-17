import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage/HomePage";
import ContactPage from "./pages/ContactPage/ContactPage";
import AboutPage from "./pages/AboutPage/AboutPage";
import SingelPage from "./pages/SingelPage/SingelPage";
import CreatePage from "./pages/CreatePage/CreatePage";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  // здесь хранятся курсы, которые пришли из базы данных (api/db.json)
  const [courses, setCourses] = useState([]);

  //             0     1      2
  // const array = [1, "Hello", false]

  // console.log(array[0])
  // console.log(array[0])
  // console.log(array[1])

  // props - объект с данными которые передаются в компонент

  //                   0        1        2         3
  const arrayMens = ["Aiat", "Insan", "Bahram", "Meder"];

  const arrayGirls = ["Halima", "Saminura", "Nazik", "Hanzada"];

  // == - не строгое неравенство ()

  // npm i react-router-dom react-router
  // spa - single page application

  // === - строгое

  // const getCourse = (courses) => {
  //   return courses.filter((course) => course.status == "unFinished");
  // };

  // GET - получает данные (fetch / axios)
  // POST - отправляет данные
  // DELETE - удаляет данные
  // PUT - обновление данных полностью
  // PATCH - обновление данных частично

  // fetch - встроенная функция которая позволяет делать http запросы на api

  // http://localhost:8080/courses - api

  // axios - спеицальная библиотека для выполнения http запросов

  // axios -

  // API - application program interface
  //

  const numbers = [1, 3, 5, 8, 10, 20, 25, 30, 40, 50];

  const newNumbers = numbers.filter((number) => number > 10);

  console.log(newNumbers);

  // GET - получаем все курсы и сохраняем их в useState
  const getCourses = () => {
    return axios
      .get("http://localhost:8008/courses")
      .then((response) => setCourses(response.data))
      .catch((error) => console.log("Не удалось загрузить курсы:", error));
  };

  // [] - запрос выполнится один раз, при первой загрузке сайта
  useEffect(() => {
    getCourses();
  }, []);

  // не завершеные курсы вывести

  return (
    <div className="App">
      <Header />

      {/* porps = courses={course} - props это объект ( {} ) */}

      <Routes>
        {/* из App.js передаем данные в HomePage с помощью props, props - это объект с даными */}
        <Route path="/" element={<HomePage courses={courses} />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/aboutUs" element={<AboutPage />} />
        <Route path="/course/:id" element={<SingelPage />} />
        {/* getCourses нужен, чтобы после создания курса обновить список */}
        <Route path="/create" element={<CreatePage getCourses={getCourses} />} />
      </Routes>

      {/* path - смотрит на адресную строку и с помощью element выдает вам нужную страницу */}
    </div>
  );
}

export default App;

// import - мы что запршиваем компонент
// Import "название компонента" from (из или от куда) ""
