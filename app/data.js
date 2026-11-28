// China in Numbers — indicator data.
// Figures are from the National Bureau of Statistics of China (NBS)
// annual statistical communiques and the China Statistical Yearbook.
// Every indicator carries its year and source so a reader can check it.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const INDICATORS = [
  { id: 'gdp', name: 'Gross domestic product', value: '¥134.91 trillion', change: '+5.0% on 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'gdp_pc', name: 'GDP per capita', value: '¥95,749', change: '+5.1% on 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'pop', name: 'Population (year-end)', value: '1,408.28 million', change: '−1.39 million on 2023', year: 2024, group: 'people', source: 'NBS Statistical Communiqué 2024' },
  { id: 'cpi', name: 'Consumer prices (CPI)', value: '+0.2%', change: 'same as 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'income', name: 'Disposable income per capita', value: '¥41,314', change: '+5.3% nominal', year: 2024, group: 'people', source: 'NBS Statistical Communiqué 2024' },
  { id: 'unemp', name: 'Urban surveyed unemployment', value: '5.1%', change: 'annual average', year: 2024, group: 'people', source: 'NBS Statistical Communiqué 2024' },
  { id: 'retail', name: 'Retail sales of consumer goods', value: '¥48.79 trillion', change: '+3.5% on 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'invest', name: 'Fixed-asset investment', value: '¥51.44 trillion', change: '+3.2% on 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'exports', name: 'Exports of goods', value: '$3.58 trillion', change: '+5.9% on 2023', year: 2024, group: 'trade', source: 'General Administration of Customs' },
  { id: 'imports', name: 'Imports of goods', value: '$2.59 trillion', change: '+1.1% on 2023', year: 2024, group: 'trade', source: 'General Administration of Customs' },
  { id: 'grain', name: 'Grain output', value: '706.5 million tonnes', change: '+1.6% on 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'urban', name: 'Urbanisation rate', value: '67.00%', change: '+0.84 points on 2023', year: 2024, group: 'people', source: 'NBS Statistical Communiqué 2024' },
  { id: 'rnd', name: 'R&D expenditure', value: '¥3.61 trillion', change: '2.68% of GDP', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'nev', name: 'New-energy vehicle output', value: '12.89 million', change: '+34.4% on 2023', year: 2024, group: 'economy', source: 'NBS Statistical Communiqué 2024' },
  { id: 'life', name: 'Life expectancy at birth', value: '78.6 years', change: 'latest published', year: 2023, group: 'people', source: 'NBS / National Health Commission' },
];

export const SERIES = {
  gdp: { label: 'GDP, trillion yuan', unit: '¥tn', values: [68.9, 74.6, 83.2, 91.9, 98.7, 101.4, 114.9, 121.0, 126.1, 134.9] },
  pop: { label: 'Population, million', unit: 'm', values: [1374.6, 1382.7, 1390.1, 1395.4, 1400.1, 1411.8, 1412.6, 1411.8, 1409.7, 1408.3] },
  cpi: { label: 'CPI change, %', unit: '%', values: [1.4, 2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2] },
  income: { label: 'Disposable income per capita, yuan', unit: '¥', values: [21966, 23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314] },
};

export const PROVINCES = [
  { name: 'Guangdong', gdp: 14.16, pop: 127.8, capital: 'Guangzhou' },
  { name: 'Jiangsu', gdp: 13.70, pop: 85.3, capital: 'Nanjing' },
  { name: 'Shandong', gdp: 9.86, pop: 101.6, capital: 'Jinan' },
  { name: 'Zhejiang', gdp: 9.01, pop: 66.3, capital: 'Hangzhou' },
  { name: 'Sichuan', gdp: 6.47, pop: 83.7, capital: 'Chengdu' },
  { name: 'Henan', gdp: 6.36, pop: 98.2, capital: 'Zhengzhou' },
  { name: 'Hubei', gdp: 6.00, pop: 58.5, capital: 'Wuhan' },
  { name: 'Fujian', gdp: 5.77, pop: 41.9, capital: 'Fuzhou' },
  { name: 'Shanghai', gdp: 5.39, pop: 24.8, capital: 'Shanghai' },
  { name: 'Hunan', gdp: 5.33, pop: 65.7, capital: 'Changsha' },
];

export const GROUPS = { economy: 'Economy', people: 'People', trade: 'Trade' };
