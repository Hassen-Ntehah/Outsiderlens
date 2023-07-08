import useStore from "./Store";

import "bootstrap/dist/css/bootstrap.css";
//import Books from "../public/Books.json";
const RenderCard = () => {
  const { bookData, setClickedBookid, clickedBookid } = useStore();

  class Cards {
    constructor(
      public title: string,
      public authors: string[],
      public year: string,
      public id: string,
      public Src: string
    ) {}

    render() {
      return (
        <div key={this.id} className="card">
          <img className="card-img-top" src={this.Src} alt="Card image cap" />
          <div className="card-body">
            <h5 className="card-title">{this.title}</h5>
            <p className="card-text">{this.authors}</p>
            <div className="card-lowerbody">
              <p className="btn btn-info">{this.year}</p>
              <img
                onClick={() =>
                  setClickedBookid( prev=> [...prev,this.id])
                }
                className="favorite-icon"
                src={`${
                  
                    ? "https://img.icons8.com/?size=512&id=GppKURL0AHUe&format=png"
                    : "https://img.icons8.com/?size=512&id=VDFQzDLrOp5t&format=png"
                }  `}
                alt=""
              />
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="Cards-Container">
      {bookData.map((Book) => {
        const Card = new Cards(
          Book.title,
          Book.authors,
          Book.year,
          Book.id,
          Book && Book.Src === undefined
            ? "./image/imageError.webp"
            : Book && Book.Src
        );
        return Card.render();
      })}
    </div>
  );
};

export default RenderCard;
