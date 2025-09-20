import React, { useState } from 'react';
import { TextField, Button, Grid, Paper, Typography, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import { useTranslation } from 'react-i18next';

const InputForm = ({ onCalculate }) => {
  const { t } = useTranslation();
  const [amount, setAmount] = useState('');
  const [cdType, setCdType] = useState('fixed_3y');
  const [loanType, setLoanType] = useState('personal_5y');
  const [loanTerm, setLoanTerm] = useState('5');

  const handleCalculateClick = () => {
    const parsedAmount = parseFloat(amount);
    const parsedLoanTerm = parseInt(loanTerm, 10);
    if (!isNaN(parsedAmount) && parsedAmount > 0 && !isNaN(parsedLoanTerm) && parsedLoanTerm > 0) {
      onCalculate({
        amount: parsedAmount,
        cdType,
        loanType,
        loanTerm: parsedLoanTerm,
      });
    }
  };

  return (
    <Paper style={{ padding: 16 }}>
      <Typography variant="h6" gutterBottom>
        {t('Enter Financial Details')}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label={t('Amount to Invest or Borrow')}
            variant="outlined"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>{t('CD Type')}</InputLabel>
            <Select value={cdType} label={t('CD Type')} onChange={(e) => setCdType(e.target.value)}>
              <MenuItem value="fixed_3y">{t('Fixed Rate (3 Years)')}</MenuItem>
              <MenuItem value="fixed_5y">{t('Fixed Rate (5 Years)')}</MenuItem>
              <MenuItem value="variable_1y">{t('Variable Rate (1 Year)')}</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <InputLabel>{t('Loan Type')}</InputLabel>
            <Select value={loanType} label={t('Loan Type')} onChange={(e) => setLoanType(e.target.value)}>
              <MenuItem value="personal_5y">{t('Personal Loan')}</MenuItem>
              <MenuItem value="auto_3y">{t('Auto Loan')}</MenuItem>
              <MenuItem value="mortgage_15y">{t('Mortgage')}</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label={t('Loan Term (Years)')}
            variant="outlined"
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
          />
        </Grid>
        <Grid item xs={12}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleCalculateClick}
          >
            {t('Calculate')}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default InputForm;
