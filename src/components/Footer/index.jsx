import React from "react";
import Logo from "../../assets/images/FooterLogo.svg";
const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer">
          <img src={Logo} alt="" width={240}  />
          <div className="footer--nav">
            <h1>Главное</h1>
            <a href="">О TMDB</a>
            <a href="">Связаться с нами</a>
            <a href="">Форумы поддержки</a>
            <a href="">API Documentation</a>
            <a href="">Статус системы</a>
          </div>
          <div className="footer--nav">
            <h1>Участвуйте</h1>
            <a href="">Участвуйте</a>
            <a href="">Библия редакторов</a>
            <a href="">Добавить новый фильм</a>
            <a href="">Добавить новый сериал</a>
          </div>
          <div className="footer--nav">
            <h1>Сообщество</h1>
            <a href="">Руководства</a>
            <a href="">Обсуждения</a>
            <a href="">Доска почёта</a>
          </div>
          <div className="footer--nav">
            <h1>О праве</h1>
            <a href="">Условия использования</a>
            <a href="">API Правила использования</a>
            <a href="">Политика конфиденциальности</a>
            <a href="">DMCA Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
