import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Cardcode from "./Components/Cardcode/Cardcode";
import Header from "./Components/Header/Header";
import { items } from "./Components/Arrcode/Arrcode";
import AOS from "aos";
import "aos/dist/aos.css";
import "flowbite/dist/flowbite.js";


AOS.init();

function App() {
  const [count, setCount] = useState(0);
  const [CardItems, setCardItems] = useState(items);
  const allCategorys = ["الكل", ...new Set(items.map((item) => item.category))];
  function filterCategory(cat) {
    if (cat == "الكل") {
      setCardItems(items);
    } else {
      const newArr = items.filter((item) => item.category == cat);
      setCardItems(newArr);
    }

  }
      function filterBySearch(word) {
      if (word !== "") {
        const newArr = items.filter((item) => item.title == word);
        setCardItems(newArr);
      }
    }
  return (
    <>
      <Navbar filterBySearch={filterBySearch} />
      <div className=" mt-22 container">
        <Header allCategorys={allCategorys} filterCategory={filterCategory} />
        <Cardcode items={CardItems} />
      </div>
    </>
  );
}

export default App;
