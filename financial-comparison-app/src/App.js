import React, { useState } from 'react';
import { Container, Grid } from '@mui/material';
import Header from './components/layout/Header';
import InputForm from './components/form/InputForm';
import ResultsDisplay from './components/results/ResultsDisplay';
import ComparisonChart from './components/charts/ComparisonChart';
import Recommendations from './components/recommendations/Recommendations';
import { calculateCdReturn, calculateLoanCost } from './logic/financialCalculations';
import './App.css';

// Placeholder data for different financial products
const financialProducts = {
  cd: {
    fixed_3y: { rate: 0.05, years: 3 },
    fixed_5y: { rate: 0.055, years: 5 },
    variable_1y: { rate: 0.04, years: 1 },
  },
  loan: {
    personal_5y: { rate: 0.07, fees: 200 },
    auto_3y: { rate: 0.06, fees: 100 },
    mortgage_15y: { rate: 0.05, fees: 1000 },
  },
};

function App() {
  const [results, setResults] = useState(null);
  const [chartData, setChartData] = useState([]);

  const handleCalculate = ({ amount, cdType, loanType, loanTerm }) => {
    const selectedCd = financialProducts.cd[cdType];
    const selectedLoan = financialProducts.loan[loanType];

    const cdReturn = calculateCdReturn(amount, selectedCd.rate, selectedCd.years);
    const loanResult = calculateLoanCost(amount, selectedLoan.rate, loanTerm, selectedLoan.fees);

    setResults({
      cdReturn,
      loanCost: loanResult.totalCost,
      netImpact: cdReturn - loanResult.totalCost,
    });

    // Generate data for the chart
    const data = [];
    for (let i = 0; i <= Math.max(selectedCd.years, loanTerm); i++) {
      const yearlyLoanResult = calculateLoanCost(amount, selectedLoan.rate, i, 0);
      data.push({
        year: i,
        investment: calculateCdReturn(amount, selectedCd.rate, i),
        loan: amount + yearlyLoanResult.totalInterest,
      });
    }
    setChartData(data);
  };

  return (
    <div>
      <Header />
      <Container style={{ marginTop: 16 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <InputForm onCalculate={handleCalculate} />
          </Grid>
          {results && (
            <>
              <Grid item xs={12}>
                <ResultsDisplay results={results} />
              </Grid>
              <Grid item xs={12}>
                <ComparisonChart data={chartData} />
              </Grid>
              <Grid item xs={12}>
                <Recommendations netImpact={results.netImpact} />
              </Grid>
            </>
          )}
        </Grid>
      </Container>
    </div>
  );
}

export default App;
