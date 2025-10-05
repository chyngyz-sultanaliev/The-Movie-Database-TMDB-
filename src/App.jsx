import React, { useContext } from "react";
import "./App.scss";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Popular from "./components/Popular";
import TopRated from "./components/TopRated";
import MovioDetails from "./components/MovieDetails";
import ActorsDetails from "./components/ActorsDetails";
import Search from "./components/Search/Search";
import { MovieContext } from "./components/context";
import Favorite from "./components/Favorite";

function App() {
  const { dark } = useContext(MovieContext);
  let routes = [
    {
      id: 1,
      link: "/",
      element: <Hero />,
    },
    {
      id: 2,
      link: "/popular",
      element: <Popular />,
    },
    {
      id: 3,
      link: "/toprated",
      element: <TopRated />,
    },
    {
      id: 4,
      link: "/movieCard/:movieId",
      element: <MovioDetails />,
    },
    {
      id: 5,
      link: "/movieCard/:movieId/:actorId",
      element: <ActorsDetails />,
    },
    {
      id: 6,
      link: "/search/:kinoName",
      element: <Search />,
    },
    {
      id: 7,
      link: "/favorite",
      element: <Favorite/>,
    },
  ];
  return (
    <div
      className="app"
      style={{
        background: dark ? "#000" : "#fff",
        color: dark ? "#fff" : "#000",
      }}
    >
      <Header />
      <Routes>
        {routes.map((el) => (
          <Route key={el.id} path={el.link} element={el.element}></Route>
        ))}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
