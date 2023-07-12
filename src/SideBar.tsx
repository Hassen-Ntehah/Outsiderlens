import "bootstrap/dist/css/bootstrap.css";
import useStore from "./Store";

const SideBar = () => {
  const { setBookData, favoriteBook } = useStore();

  return (
    <div className="SideBar">
      <img
        className="favoriteBooksIcon"
        src="https://cdn-icons-png.flaticon.com/512/17/17004.png?w=826&t=st=1689018063~exp=1689018663~hmac=8e0a6af5a9c14c9526903726bd84f6dc26f1d2fe2798a842a13d9d74dd14d119"
        alt=""
      />
      <img
        className="favoriteBooksIcon"
        onClick={() => setBookData(favoriteBook)}
        src="https://img.freepik.com/free-vector/start_53876-25533.jpg?w=826&t=st=1689017522~exp=1689018122~hmac=6e9d8e5120d5eb1f74559bb144168810ccdbbccf3484cb9aa31a50a39c438c94"
        alt=""
      />
      <img
        className="favoriteBooksIcon"
        src="https://cdn-icons-png.flaticon.com/512/660/660350.png?w=826&t=st=1689019755~exp=1689020355~hmac=2f6b6d21e93387f974ba4f447cc093b90bc221224f842cf4d88f9736201689a1"
        alt=""
      />
    </div>
  );
};

export default SideBar;
