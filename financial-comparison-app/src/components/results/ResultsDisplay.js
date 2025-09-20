import React from 'react';
import { Paper, Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

const ResultsDisplay = ({ results }) => {
  const { t } = useTranslation();

  if (!results) {
    return null;
  }

  const { cdReturn, loanCost, netImpact } = results;

  return (
    <Paper style={{ padding: 16, marginTop: 16 }}>
      <Typography variant="h6" gutterBottom>
        {t('Comparison Results')}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Typography variant="subtitle1">{t('AAIB CD Investment')}</Typography>
          <Typography>{t('Total Return')}: ${cdReturn.toFixed(2)}</Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="subtitle1">{t('Arab Bank Loan')}</Typography>
          <Typography>{t('Total Cost')}: ${loanCost.toFixed(2)}</Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6">{t('Net Financial Impact')}</Typography>
          <Typography
            style={{ color: netImpact >= 0 ? 'green' : 'red' }}
          >
            {netImpact >= 0 ? t('Gain') : t('Loss')}: ${Math.abs(netImpact).toFixed(2)}
          </Typography>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default ResultsDisplay;
