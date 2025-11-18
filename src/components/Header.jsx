import "./header.css";
import LogoHeader from "../assets/Logo.png";
export default function Header() {
  return (
    <header className="header">
      <div className="headerCont">
        <img src={LogoHeader} alt="Maa Sharda Diagnostics" className="logo" />
        <div></div>
        <div className="headerRightCont">
          <p className="headingText">Digital CBCT & OPG Centre</p>
          <p className="desctext">2D & 3D Maxilfacial maging</p>
        </div>
      </div>
    </header>
  );
}
