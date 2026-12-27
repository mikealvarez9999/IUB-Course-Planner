'use client';

import AuthBox from './AuthBox';
import ThemeToggle from './ThemeToggle';
const logoDark = '/logos/logo-white.png';
const logoLight = '/logos/logo-black.png';
const nestAuthLogo = '/icons/nest-auth-logo.png';

export default function Header() {
  return (
    <header id="appHeader">
      <div className="brand">
        <div className="logo-wrapper">
          <img className="logo-dark" src={logoDark} alt="IUB Course Planner" width={3745} height={964} />
          <img className="logo-light" src={logoLight} alt="IUB Course Planner" width={3744} height={955} />
        </div>
        <div className="creator-line">
          <div className="sub">Created with curiosity by Raiyan Bin Rais</div>
          <img className="nest-auth-logo nest-auth-logo-mobile" src={nestAuthLogo} alt="IUB NEST auth logo" width={512} height={288} />
        </div>
      </div>
      <div className="spacer" />

      <AuthBox />
      <ThemeToggle />

      <img className="nest-auth-logo nest-auth-logo-desktop" src={nestAuthLogo} alt="IUB NEST auth logo" width={512} height={288} />
    </header>
  );
}
