import useStore from "./Store";
import "./App.css";
import "bootstrap/dist/css/bootstrap.css";

let categories = [
  "Religion",
  "Fiction",
  "Self/Help",
  "Finance",
  "Computers",
  "Science",
  "Biographers",
  "Adventure",
  "Classics",
  "Fantasy",
  "Horror",
  "HumourAndsatire",
  "LiteraryFiction",
  "War",
  "Biography",
];

const ShowCatagories = () => {
  const { setCate } = useStore();

  return (
    <div className="Categories-Container">
      {categories.map((categorie) => (
        <button
          className="btn btn-outline-info btn-sm"
          key={categorie}
          onClick={() => setCate(categorie)}
        >
          {categorie}
        </button>
      ))}
    </div>
  );
};

export default ShowCatagories;
