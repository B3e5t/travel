import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { FaBars, FaTimes } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';

const Nav = styled.nav`
  background: transparent;
  padding: 1rem 0;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
  
  &:hover {
    color: var(--accent-orange);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  
  @media (max-width: 768px) {
    position: fixed;
    top: 70px;
    left: ${props => props.isOpen ? '0' : '-100%'};
    width: 100%;
    height: calc(100vh - 70px);
    background: transparent;
    flex-direction: column;
    justify-content: flex-start;
    padding-top: 2rem;
    transition: left 0.3s ease;
  }
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  
  &:hover {
    color: var(--accent-orange);
  }
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
    padding: 1rem;
  }
`;

const LanguageSelector = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  color: white;
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`;

const Navigation = () => {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <Nav>
      <NavContainer>
        <Logo to="/">White Horizon Expedition</Logo>
        
        <NavLinks isOpen={isMobileMenuOpen}>
          <NavLink to="/" onClick={closeMobileMenu}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/#trips" onClick={closeMobileMenu}>
            {t('nav.trips')}
          </NavLink>
          <NavLink to="/gallery" onClick={closeMobileMenu}>
            {t('nav.gallery')}
          </NavLink>
          <NavLink to="/journal" onClick={closeMobileMenu}>
            {t('nav.journal')}
          </NavLink>
          <NavLink to="/about" onClick={closeMobileMenu}>
            {t('nav.about')}
          </NavLink>
          <NavLink to="/contact" onClick={closeMobileMenu}>
            {t('nav.contact')}
          </NavLink>
          
          <LanguageSelector>
            <LanguageSwitcher />
          </LanguageSelector>
        </NavLinks>
        
        <MobileMenuButton onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>
      </NavContainer>
    </Nav>
  );
};

export default Navigation;