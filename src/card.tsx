import { useState, useEffect, useRef } from "react";
import useStore from "./Store";
import SideBar from "./SideBar";

import "bootstrap/dist/css/bootstrap.css";

const RenderCard = () => {
  const { bookData, favoriteBook, setfavoriteBook } = useStore();
  const [clickedBookids, setClickedBookids] = useState<string[]>([]);
  const [ClickedCardId, setClickedCardId] = useState<string | null>();

  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutsideCard(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setClickedCardId(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutsideCard);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideCard);
    };
  }, [ref]);
  class Card {
    constructor(
      public title: string,
      public authors: string[],
      public year: string,
      public id: string,
      public Src: string,
      public description: string
    ) {}

    render() {
      const isBookClicked = clickedBookids.includes(this.id);
      const iconSrc = isBookClicked
        ? "https://img.icons8.com/?size=512&id=GppKURL0AHUe&format=png"
        : "https://img.icons8.com/?size=512&id=VDFQzDLrOp5t&format=png";

      const handleFavoriteClick = () => {
        setClickedBookids((prevfavbookids: string[]) => {
          if (isBookClicked) {
            return prevfavbookids.filter((id) => id !== this.id);
          } else {
            return [...prevfavbookids, this.id];
          }
        });
        setfavoriteBook(
          isBookClicked
            ? favoriteBook.filter((book) => book.id !== this.id)
            : [
                ...favoriteBook,
                {
                  title: this.title,
                  authors: this.authors,
                  year: this.year,
                  id: this.id,
                  Src: this.Src,
                  description: this.description,
                },
              ]
        );
      };
      return (
        <div
          ref={ref}
          onClick={() => setClickedCardId(this.id)}
          key={this.id}
          className={ClickedCardId === this.id ? "CardClicked" : "card"}
        >
          <img
            className={
              ClickedCardId === this.id ? "card-img-clicked" : "card-img"
            }
            src={
              this.Src === undefined
                ? "https://img.freepik.com/free-vector/oops-404-error-with-broken-robot-concept-illustration_114360-1932.jpg?w=826&t=st=1689017441~exp=1689018041~hmac=79a80a43a088b8a90fb4bdfed05fa55b25f12829844aa9a40a163827cecbe076"
                : this.Src
            }
            alt="Card image cap"
          />
          <div className="card-body">
            <h5
              className={
                ClickedCardId === this.id ? "card-title-clicked" : "card-title"
              }
            >
              {this.title}
            </h5>
            <p
              className={
                ClickedCardId === this.id ? "author-clicked" : "card-title"
              }
            >
              {this.authors}
            </p>
            {ClickedCardId === this.id ? (
              <div className="card-description">{this.description}</div>
            ) : (
              ""
            )}
            <div className="card-lowerbody">
              <p
                className={
                  ClickedCardId === this.id
                    ? "btn btn-dark"
                    : "Card-year-clicked"
                }
              >
                {this.year}
              </p>
              <img
                onClick={() => handleFavoriteClick()}
                className="favorite-icon"
                src={iconSrc}
                alt=""
              />
            </div>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="mainBody">
      <div className="Cards-Container">
        {bookData.map((Book) => {
          const card = new Card(
            Book.title,
            Book.authors,
            Book.year,
            Book.id,
            Book.Src,
            Book.description
          );
          return card.render();
        })}
      </div>
      <SideBar />
    </div>
  );
};

export default RenderCard;
