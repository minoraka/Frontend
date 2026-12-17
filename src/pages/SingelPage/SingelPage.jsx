import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import styles from "./index.module.css";

const SingelPage = () => {
  // id берем из адресной строки: /course/1 -> id = "1"
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [error, setError] = useState(false);

  // GET - получаем один курс по его id
  useEffect(() => {
    axios
      .get(`http://localhost:8008/courses/${id}`)
      .then((response) => setCourse(response.data))
      .catch(() => setError(true));
  }, [id]);

  if (error) {
    return <p className={styles.message}>Курс не найден</p>;
  }

  // пока данные не пришли, course = null
  if (!course) {
    return <p className={styles.message}>Загрузка...</p>;
  }

  const isFinished = course.status === "finish";

  return (
    <div className={styles.card}>
      <span className={isFinished ? styles.finished : styles.unfinished}>
        {isFinished ? "Завершён" : "Не завершён"}
      </span>

      <h2 className={styles.title}>{course.name}</h2>
      <p className={styles.descr}>{course.descr}</p>

      <ul className={styles.info}>
        <li>
          <span>ID курса</span>
          <b>{course.id}</b>
        </li>
        <li>
          <span>Длительность</span>
          <b>{course.duration} мес.</b>
        </li>
        <li>
          <span>Время занятия</span>
          <b>{course.time} ч.</b>
        </li>
      </ul>

      <Link to="/" className={styles.back}>
        Назад к курсам
      </Link>
    </div>
  );
};

export default SingelPage;
