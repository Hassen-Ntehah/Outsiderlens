import useStore from "./Store";

let pages = [1, 2, 3, 4, 5, 6];

const Pages = () => {
  const { setPage } = useStore();

  return (
    <div className="pagination">
      {pages.map((page) => (
        <button
          onClick={() => {
            setPage(page * 40);
          }}
          key={page}
          className="btn btn-outline-info btn-bg m-2"
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default Pages;
