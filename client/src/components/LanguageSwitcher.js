import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';

const LanguageContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const LanguageButton = styled.button`
  background: linear-gradient(135deg, rgba(15, 20, 25, 0.8) 0%, rgba(26, 35, 50, 0.9) 100%);
  border: 1px solid rgba(59, 130, 246, 0.3);
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: linear-gradient(135deg, rgba(26, 35, 50, 0.9) 0%, rgba(59, 130, 246, 0.2) 100%);
    border-color: #3b82f6;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  }
  
  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 0.8rem;
  }
`;

const LanguageDropdown = styled.div`
  position: absolute !important;
  top: 100% !important;
  right: 0 !important;
  background: #000000 !important;
  border: 1px solid #333333 !important;
  border-radius: 8px !important;
  margin-top: 5px !important;
  min-width: 160px !important;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5) !important;
  z-index: 9999 !important;
  opacity: ${props => props.isOpen ? '1' : '0'} !important;
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'} !important;
  transform: translateY(${props => props.isOpen ? '0' : '-10px'}) !important;
  transition: all 0.3s ease !important;
  overflow: hidden !important;
`;

const FlagIcon = styled.span`
  font-size: 1.2rem;
  display: inline-block;
  width: 20px;
  text-align: center;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
`;

const LanguageOption = styled.button`
  display: flex !important;
  align-items: center !important;
  width: 100% !important;
  padding: 12px 16px !important;
  text-align: left !important;
  background: transparent !important;
  border: none !important;
  color: #ffffff !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
  font-size: 0.9rem !important;
  gap: 12px !important;
  font-family: inherit !important;
  
  &:hover {
    background: #333333 !important;
    color: #ffffff !important;
    border-left: 3px solid #3b82f6 !important;
  }
  
  &:first-child {
    border-radius: 8px 8px 0 0 !important;
  }
  
  &:last-child {
    border-radius: 0 0 8px 8px !important;
  }
  
  &:disabled {
    opacity: 0.6 !important;
    cursor: default !important;
    background: #1a1a1a !important;
    color: #ffffff !important;
    border-left: 3px solid #3b82f6 !important;
  }
  
  &:disabled:hover {
    background: #1a1a1a !important;
    color: #ffffff !important;
  }
`;

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'zh', name: '中文', flag: '🇨🇳' }
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef(null);

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (languageCode) => {
    i18n.changeLanguage(languageCode);
    setIsOpen(false);
    
    // Save to localStorage
    localStorage.setItem('preferredLanguage', languageCode);
    
    // Update HTML lang attribute for accessibility
    document.documentElement.lang = languageCode;
    
    // Update text direction for Arabic
    if (languageCode === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
    
    // Force a re-render of the entire app
    window.location.reload();
  };

  return (
    <LanguageContainer ref={dropdownRef}>
      <LanguageButton onClick={() => setIsOpen(!isOpen)}>
        <FlagIcon>{currentLanguage.flag}</FlagIcon>
        <span>{currentLanguage.code.toUpperCase()}</span>
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`} style={{ fontSize: '0.7rem' }}></i>
      </LanguageButton>
      
      <LanguageDropdown isOpen={isOpen}>
        {languages.map((lang) => (
          <LanguageOption
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            disabled={lang.code === currentLanguage.code}
            style={{ backgroundColor: 'transparent' }}
          >
            <FlagIcon>{lang.flag}</FlagIcon>
            <span style={{ color: '#ffffff' }}>{lang.name}</span>
          </LanguageOption>
        ))}
      </LanguageDropdown>
    </LanguageContainer>
  );
};

export default LanguageSwitcher;