import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" style={{ flexGrow: 1 }}>
          {t('Financial Comparison')}
        </Typography>
        <Button color="inherit" onClick={() => changeLanguage('en')}>English</Button>
        <Button color="inherit" onClick={() => changeLanguage('ar')}>العربية</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
