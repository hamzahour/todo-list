import LangSelector from "./LangSelector";
import "./Header.css";
import Navbar from "../Navbar/Navbar";

function Header() {
  return (
    <header className="header">
        <Navbar />
        <LangSelector />
    </header>
  );
}

export default Header;