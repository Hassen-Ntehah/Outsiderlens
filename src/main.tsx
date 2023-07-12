import ReactDOM from "react-dom/client";
import "./App.css";
import SearchSection from "./Header";
import ShowCatagories from "./catagories";
import Pages from "./pagination";
import RenderCard from "../src/card";
import GetData from "./Searchbook";
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <div className="App-body">
    <div className="upperBody">
      <SearchSection />
      <ShowCatagories />
    </div>
    <GetData />
    <RenderCard />
    <Pages />
  </div>
);
