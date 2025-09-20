import React from 'react';
import { Paper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const Recommendations = ({ netImpact }) => {
  const { t } = useTranslation();

  const getRecommendation = () => {
    if (netImpact > 0) {
      return "Investing in the AAIB Certificate of Deposit appears to be the more financially beneficial option based on the provided data. It yields a positive net impact.";
    } else if (netImpact < 0) {
      return "Borrowing from Arab Bank appears to be the more financially beneficial option. The investment scenario results in a net loss compared to the loan.";
    } else {
      return "Both options result in a similar financial outcome. Consider other factors like your financial goals and risk tolerance.";
    }
  };

  return (
    <Paper style={{ padding: 16, marginTop: 16 }}>
      <Typography variant="h6" gutterBottom>
        {t('Recommendations')}
      </Typography>
      <Typography>
        {getRecommendation()}
      </Typography>
    </Paper>
  );
};

export default Recommendations;
