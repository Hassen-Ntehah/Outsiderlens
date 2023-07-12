import { useEffect } from "react";
import useStore from "./Store.ts";

interface Book {
  title: string;
  authors: string[];
  year: string;
  id: string;
  Src: string;
  description: string;
}

interface MyDataProps {
  search: any;
  cate: string;
  page: number;
}

const GetData = () => {
  const { setBookData, search, cate, page } = useStore();

  useEffect(() => {
    searchBooks({ search, cate, page });
  }, [search, cate, page]);

  const searchBooks = ({ search, cate, page }: MyDataProps) => {
    fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${search}${cate}&key=AIzaSyDYFI9O6IvQd_dhMVwCKrIBEjvoVDH3d7c&maxResults=40&startIndex=${page}`
    )
      .then((response) => response.json())
      .then((responseData) => {
        const items = responseData.items;
        if (Array.isArray(items)) {
          const books: Book[] = items.map((item: any) => ({
            title: item.volumeInfo.title,
            authors: item.volumeInfo.authors?.[0] || "Unknown Author",
            year: item.volumeInfo.publishedDate,
            id: item.id,
            Src:
              item.volumeInfo.imageLinks &&
              item.volumeInfo.imageLinks.thumbnail,
            description: item.volumeInfo.description,
          }));
          setBookData(books);
        }
      })
      .catch((error) => {
        console.log("Error fetching data:", error);
      });
  };
  return <div> </div>;
};

export default GetData;
