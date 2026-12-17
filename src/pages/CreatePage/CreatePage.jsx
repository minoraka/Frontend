import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./index.module.css";

const CreatePage = (props) => {
  const navigate = useNavigate();

  // для каждого поля формы свой useState
  const [name, setName] = useState("");
  const [descr, setDescr] = useState("");
  const [duration, setDuration] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState("unFinished");
  const [error, setError] = useState("");

  const createCourse = (event) => {
    // отменяем перезагрузку страницы при отправке формы
    event.preventDefault();

    // id не указываем, json-server создаст его сам
    const newCourse = {
      name: name,
      descr: descr,
      duration: Number(duration), // из input всегда приходит строка
      time: Number(time),
      status: status,
    };

    // POST - отправляем новый курс в базу данных
    axios
      .post("http://localhost:8008/courses", newCourse)
      .then(() => props.getCourses()) // обновляем список курсов
      .then(() => navigate("/")) // переходим на главную
      .catch(() => setError("Не удалось создать курс. Запущен ли json-server?"));
  };

  return (
    <form className={styles.form} onSubmit={createCourse}>
      <h2 className={styles.title}>Новый курс</h2>

      <label className={styles.field}>
        Название
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label className={styles.field}>
        Описание
        <textarea
          rows="3"
          value={descr}
          onChange={(event) => setDescr(event.target.value)}
          required
        />
      </label>

      <label className={styles.field}>
        Длительность (мес.)
        <input
          type="number"
          min="1"
          value={duration}
          onChange={(event) => setDuration(event.target.value)}
          required
        />
      </label>

      <label className={styles.field}>
        Время занятия (ч.)
        <input
          type="number"
          min="1"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          required
        />
      </label>

      <label className={styles.field}>
        Статус
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="unFinished">Не завершён</option>
          <option value="finish">Завершён</option>
        </select>
      </label>

      {error && <p className={styles.error}>{error}</p>}

      <button type="submit" className={styles.button}>
        Создать курс
      </button>
    </form>
  );
};

export default CreatePage;
