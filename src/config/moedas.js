export const MOEDAS = [
  { codigo: 'BRL', nome: 'Real (BRL)', descricao: 'Real brasileiro', tipo: 'fiat', fonte: 'PTAX BCB' },
  { codigo: 'USD', nome: 'Dólar (USD)', descricao: 'Dólar americano', tipo: 'fiat', fonte: 'PTAX BCB' },
  { codigo: 'EUR', nome: 'Euro (EUR)', descricao: 'Euro', tipo: 'fiat', fonte: 'PTAX BCB' },
  { codigo: 'BTC', nome: 'Bitcoin (BTC)', descricao: 'Bitcoin', tipo: 'cripto', fonte: 'CoinGecko' },
];

export const CODIGOS = MOEDAS.map((moeda) => moeda.codigo);

export const MOEDAS_POR_CODIGO = Object.fromEntries(MOEDAS.map((moeda) => [moeda.codigo, moeda]));

export const MOEDA_BASE = 'BRL';
