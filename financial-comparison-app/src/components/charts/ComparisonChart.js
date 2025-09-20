import React from 'react';
import { Paper, Typography } from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useTranslation } from 'react-i18next';

const ComparisonChart = ({ data }) => {
  const { t } = useTranslation();

  return (
    <Paper style={{ padding: 16, marginTop: 16 }}>
      <Typography variant="h6" gutterBottom>
        {t('Financial Growth/Debt Over Time')}
      </Typography>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" label={{ value: t('year'), position: 'insideBottomRight', offset: 0 }} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="investment"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
            name={t('investment')}
          />
          <Line type="monotone" dataKey="loan" stroke="#82ca9d" name={t('loan')} />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
};

export default ComparisonChart;
