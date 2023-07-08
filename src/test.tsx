import useStore from "./Store.ts";

const Test = () => {
  const { setBookData, setCate, setPage, search, cate, page } = useStore();
  interface Book {
    title: string;
    author: string;
    year: number;
  }
  const test: Book[] = [
    { title: "hassen", author: "richard", year: 2002 },
    { title: "hassen", author: "richard", year: 2002 },
  ];
  return (
    <button
      onClick={() => {
        setBookData({ test });
        console.log(search, cate, page);
      }}
    >
      {" "}
    </button>
  );
};

export default Test;
