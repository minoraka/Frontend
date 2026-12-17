import { Link } from "react-router-dom";

const CourseItem = (props) => {

  // console.log(props) - это объект с данными которые я передал из HomePage

  return (
    <div>
      <div className="courseItem" style={{ background: props.status === "finish" ? "green" : "red" }}>

        <div className="courseLeft">
          <h2>Title: {props.title} </h2>
          <p>Duration: {props.duration}</p>
          <p>Description: {props.descr}</p>
          <p>Time: {props.time}</p>
          <Link to={`/course/${props.id}`} className="courseBtn">Подробнее</Link>
        </div>

        <div className="courseRight">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRlRk9o_v9Jf5awYOmb6El8vCcju9sMwhA6-jKJMMdJA&s=10" alt="" />
        </div>
        
      </div>
      
    </div>
  );
};

export default CourseItem;
