import BCRED from '@/assets/BCRED.svg';
import Spacx from '@/assets/Spacx.svg';
import XAI from '@/assets/XAI.svg';
import STRP from '@/assets/STRP.svg';
import CRSR from '@/assets/CRSR.svg';
import { ChainConfigI } from '@/utils/types';
import { ChainId } from '@dodoex/api';
import type { WidgetProps } from '@dodoex/widgets';
import BigNumber from 'bignumber.js';

export const TITLE = 'Paimon';
export const DESCRIPTION = 'Paimon';

export const MESSAGE_SOURCE = '';
export const ERC20_DOMAIN = '';
export const LOGO_URL = `https://${ERC20_DOMAIN}favicon.svg`;
export const TWITTER_URL = '';
export const COMMUNITY_URL = '';
export const DOCUMENT_URL = '';
export const SAFE_URL = '';
export const SHOW_AIRDROP = false;
export const API_DOMAIN = process.env.NEXT_PUBLIC_API_DOMAIN ?? 'dodoex.io';
export const isDev = API_DOMAIN.includes('gcp.dxd.ink');
const LimitUSDCAmount = new BigNumber(process.env.NEXT_PUBLIC_LIMIT_AMOUNT ?? 5000)
export const ProductName = {
  BCRED: 'BCRED',
  SpaceX: 'SpaceX',
  XAI: 'XAI',
  STRP: 'STRP', 
  CRSR: 'CRSR'
};

export const ProductTermsOfUseUrl = {
  [ProductName.BCRED]:
    'https://drive.google.com/file/d/1lmGupoUdcmWz_Q0RF7kXNgWDrA_7_SR5/view',
  [ProductName.SpaceX]:
    'https://drive.google.com/file/d/1T1LJ4KHR4M99Ve0sEOfvE-YAP-GQYl8B/view',
  [ProductName.XAI]:
    'https://drive.google.com/file/d/1sckSxMG4x60PPYvjPTowqvFD1IFQSWKa/view',
  [ProductName.STRP]:
    'https://drive.google.com/file/d/1T82mNkDAkTFZaKdJ74my55eusDVARq8o/view',
  [ProductName.CRSR]:
    'https://drive.google.com/file/d/1hTML2vIqOEqBWgc2pem9MsLk4vHRP9ma/view',
};

export const WIDGET_CURRENT_CONFIG = {
  supportAMMV2: false,
  supportAMMV3: false,
} as Partial<WidgetProps>;

const SepoliaChainConfig: ChainConfigI = {
  name: 'Sepolia',
  shortName: 'sepolia',
  chainId: ChainId.SEPOLIA,
  logo: 'https://images.dodoex.io/LFqCKk8miFwhyTUGfvFVQtE-AUW_jiBFf595A95C-JE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ1NjYwMjBfMjAyMzA4MTUwODEzNDg0NjEud2VicA.webp',
  minDepositAmount: LimitUSDCAmount,
  RWAManagerConfig: {
    '0xAc69b52136e1BBA99cB2612f182BA5e601AdF404': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0xcbF9D06330dAfE263DFFc69f5eb037771195c055',
        symbol: 'USDC',
        chainId: ChainId.SEPOLIA,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'Paimon BCRED',
        address: '0xAD89fF8a88635911783DaA704b7985b601EfF738',
        symbol: 'PAIBX',
        chainId: ChainId.SEPOLIA,
      },
    },
    '0x4F40F6547b4636CD20D8e2E3AebBCbe51eCfEa17': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0xcbF9D06330dAfE263DFFc69f5eb037771195c055',
        symbol: 'USDC',
        chainId: ChainId.SEPOLIA,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/sTzVNN7N34ORCA4Em5106u067MDPZ6Na73nU-4CSw0c/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzc1MzEwNTNfMjAyNTA2MTYwMTQ4MTc2MDEuc3Zn.webp',
        name: 'Paimon SpaceX SPV Token',
        address: '0x91E25b1dC163aa523a41A29d2CcDE71Ee0bEaAe2',
        symbol: 'SPCX',
        chainId: ChainId.SEPOLIA,
      },
    },
  },
};

const ETHChainConfig: ChainConfigI = {
  name: 'Ethereum',
  shortName: 'ethereum',
  chainId: ChainId.MAINNET,
  logo: 'https://images.dodoex.io/LFqCKk8miFwhyTUGfvFVQtE-AUW_jiBFf595A95C-JE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ1NjYwMjBfMjAyMzA4MTUwODEzNDg0NjEud2VicA.webp',
  minDepositAmount: LimitUSDCAmount,
  RWAManagerConfig: {
    '0x51df1eee18cC6280B43C628eF014eAad2f2162c7': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0xcbF9D06330dAfE263DFFc69f5eb037771195c055',
        symbol: 'USDC',
        chainId: ChainId.MAINNET,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'Paimon BCRED',
        address: '0xc3cc903e9E8D7fAe14192fc445E14D03fd5fDC09',
        symbol: 'PAIBX',
        chainId: ChainId.MAINNET,
      },
    },
  },
};

const HashkeyConfig: ChainConfigI = {
  name: 'HashKey Chain',
  shortName: 'hashkey',
  chainId: ChainId.HASHKEY,
  logo: 'https://images.dodoex.io/XvhCwcoL2e27AEQY8JnHZ_A8YjJvPBPdS4oMZDTyu2o/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ5MTk3MDBfMjAyNTA1MDcwNjE3NTk0MjMud2VicA.webp',
  minDepositAmount: LimitUSDCAmount,
  RWAManagerConfig: {
    '0xBE4bC1b687c79eD45fed5d8E727bFc92B42797D0': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x054ed45810DbBAb8B27668922D110669c9D88D0a',
        symbol: 'USDC.e',
        chainId: ChainId.HASHKEY,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'paimontest1',
        address: '0xAA580aEb63Fbe79138d6349a835505414904D3Bc',
        symbol: 'paimontest1',
        chainId: ChainId.HASHKEY,
      },
    },
    '0xc241c9c7b3C24a2E80D053F6C3BEe2A6c174E823': {
      USDCMock: {
        decimals: 6,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x054ed45810DbBAb8B27668922D110669c9D88D0a',
        symbol: 'USDC.e',
        chainId: ChainId.HASHKEY,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'Paimon SpaceX SPV Token',
        address: '0x1c78A4Cd272fbe968b77231A2B60D52c0E1cB9d3',
        symbol: 'SPCX',
        chainId: ChainId.HASHKEY,
      },
    },
  },
};
export const BSCChainConfig: ChainConfigI = {
  name: 'BNBChain',
  shortName: 'bsc',
  chainId: ChainId.BSC,
  logo: 'https://images.dodoex.io/jCzuyzrErvaMsBoyNuXbYcG8_qlcLa3bkmD0BII_iHo/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzQ2Njg3MTlfMjAyMzA4MTUwODE0MzMyMzUud2VicA.webp',
  minDepositAmount: LimitUSDCAmount,
  RWAManagerConfig: {
    '0xB411E9918FD4563524AC75aC52f5901Ac70445d5': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/doN3eZQDTDzEVbvj9fcoIw9r9Ck5SepPYVH3HfScHz4/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzMyMDM3MV8yMDI1MDcxNzAxNTQ0MzkyOC5zdmc.webp',
        name: 'xAI SPV Token',
        address: '0x43fF4cF60F75fBcc91be7d5036710FFcF2A80459',
        symbol: 'XAI',
        chainId: ChainId.BSC,
      },
    },
    '0x56Aa619716ceb873D646777bED5f0f2A6f1c449f': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/pb0UX1ibDgRN4lPs_2xf2m46WHhIaySoK-r4S2djFkM/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzIwNDkyNDRfMjAyNTA3MTcwMTU2MTI1NzUuc3Zn.webp',
        name: 'Cursor SPV Token',
        address: '0x8d52F97aB2803E9c23d949D377c019770dBF1fF3',
        symbol: 'CRSR',
        chainId: ChainId.BSC,
      },
    },
    '0x43eac8a8C7cB0EE5D0877731F31c48Ee5C4a6974': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/OYJ7V3DrI21hQXxPFpgIm6teOGASc6NIGVKsSPk3CbI/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzYxNzk3MTdfMjAyNTA3MTcwMTU1NDUxMTcuc3Zn.webp',
        name: 'Stripe SPV Token',
        address: '0x13578C16e3Dc631737e93Ed6BBeF428faA9BBAF7',
        symbol: 'STRP',
        chainId: ChainId.BSC,
      },
    },
    '0x37513b4B9a035Aca78BC2D46BFb8bDf5C6667B69': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/sTzVNN7N34ORCA4Em5106u067MDPZ6Na73nU-4CSw0c/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzc1MzEwNTNfMjAyNTA2MTYwMTQ4MTc2MDEuc3Zn.webp',
        name: 'Paimon SpaceX SPV Token',
        address: '0x872109274218cB50F310E2bFb160D135B502A9d5',
        symbol: 'SPCX',
        chainId: ChainId.BSC,
      },
    },
    '0xF63D0a8E8c124d7c75e0E8aeeae6eF565b6ca703': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'Paimon High Yield Token',
        address: '0x66Cee901697538d2eD70FE829Ce45ED39CbD93E0',
        symbol: 'HYD',
        chainId: ChainId.BSC,
      },
    },
    '0xeA6253e3d1345bA7F318817E0a95AeA66ceDa7f4': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'paimontest2',
        address: '0xb72cBEBF7BaE3546F288d5632993bDC8648CF555',
        symbol: 'paimontest2',
        chainId: ChainId.BSC,
      },
    },
    '0xB3d30750dd8FB83e052446f4561FeAa60f5Ae10d': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'paimontest1',
        address: '0xB73414B989Da5cAE61F456da1D9c64eb88e0BBbB',
        symbol: 'paimontest1',
        chainId: ChainId.BSC,
      },
    },
    '0x79a0A160D3Ec0b8402f4F8d657B9a7e0a289663e': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'Paimon A320 Aircraft Leasing Fund',
        address: '0xAA580aEb63Fbe79138d6349a835505414904D3Bc',
        symbol: 'PA320',
        chainId: ChainId.BSC,
      },
    },
    '0xc241c9c7b3C24a2E80D053F6C3BEe2A6c174E823': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/DEBeLu0yv5D4DUPkL-DJyv1b_LA9Vyc4j83nGteTGwE/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy9kZXYvMTExNTUxMTEvMHhjM2NjOTAzZTllOGQ3ZmFlMTQxOTJmYzQ0NWUxNGQwM2ZkNWZkYzA5.webp',
        name: 'Paimon Blackstone Private Credit Fund',
        address: '0xF5058f000a902878D01DA64d2aE462E8D5613CD7',
        symbol: 'PBCR',
        chainId: ChainId.BSC,
      },
    },
    '0x91D3C4fc5806e3aEDde9c1e9a134A26746080eBd': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/doN3eZQDTDzEVbvj9fcoIw9r9Ck5SepPYVH3HfScHz4/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzMyMDM3MV8yMDI1MDcxNzAxNTQ0MzkyOC5zdmc.webp',
        name: 'xAI SPV Token',
        address: '0x43fF4cF60F75fBcc91be7d5036710FFcF2A80459',
        symbol: 'XAI',
        chainId: ChainId.BSC,
      },
    },
    '0x6ca4C9c91D34E7b3ff1a356Dd75DE7df09c80Cc2': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/pb0UX1ibDgRN4lPs_2xf2m46WHhIaySoK-r4S2djFkM/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzIwNDkyNDRfMjAyNTA3MTcwMTU2MTI1NzUuc3Zn.webp',
        name: 'Cursor SPV Token',
        address: '0x8d52F97aB2803E9c23d949D377c019770dBF1fF3',
        symbol: 'CRSR',
        chainId: ChainId.BSC,
      },
    },
    '0x5f3C94Bf71748524fDfa93cB4dB069659AF04167': {
      USDCMock: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/XbtxsPIscM6p5ClHbLO0JumFHA9U23eON8-MDh-Plkg/rs:fit:96:96:0/g:no/aHR0cHM6Ly9pbWFnZS1wcm94eS5kb2RvZXguaW8vaG1nM3hRa1BUTUtkcUNFVnd0LXU4S2lwTW5od1JCdGhLYWxENW9vSWlTZy9hSFIwY0hNNkx5OXpkRzl5WVdkbExtZHZiMmRzWldGd2FYTXVZMjl0TDJSdlpHOHRiV1ZrYVdFdGMzUmhaMmx1Wnk5MWNHeHZZV1JmYVcxblh6UXlNRFEyTkRaZk1qQXlNakEwTWpJd01UQTFNekF4TmpVdWNHNW4ucG5n.webp',
        name: 'USD Coin',
        address: '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d',
        symbol: 'USDC',
        chainId: ChainId.BSC,
      },
      RWAToken: {
        decimals: 18,
        logoURI:
          'https://images.dodoex.io/OYJ7V3DrI21hQXxPFpgIm6teOGASc6NIGVKsSPk3CbI/rs:fit:160:160:0/g:no/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2RvZG8tbWVkaWEtc3RhZ2luZy91cGxvYWRfaW1nXzYxNzk3MTdfMjAyNTA3MTcwMTU1NDUxMTcuc3Zn.webp',
        name: 'Stripe SPV Token',
        address: '0x13578C16e3Dc631737e93Ed6BBeF428faA9BBAF7',
        symbol: 'STRP',
        chainId: ChainId.BSC,
      },
    },
  },
};

export const SINGLE_CHAIN_ID: ChainId.MAINNET | ChainId.SEPOLIA | ChainId.BSC =
  Number(
    process.env.NEXT_PUBLIC_CHAIN_ID as unknown as
      | ChainId.MAINNET
      | ChainId.SEPOLIA
      | ChainId.BSC,
  ) ?? ChainId.SEPOLIA;

export const ChainConfigs: { [key: number]: ChainConfigI } = {
  [ChainId.SEPOLIA]: SepoliaChainConfig,
  // [ChainId.MAINNET]: ETHChainConfig,
  [ChainId.BSC]: BSCChainConfig,
  [ChainId.HASHKEY]: HashkeyConfig,
};

export const ChainConfig = ChainConfigs[SINGLE_CHAIN_ID];

export const SINGLE_CHAIN_NAME = ChainConfig.name;

export const RWAToken = Object.values(ChainConfig.RWAManagerConfig).map(
  (item) => item.RWAToken,
)[0];

export const PRODUCT_LOGO_LIST: Record<
  string,
  { ICON: React.FC<React.ComponentProps<'svg'>> }
> = {
  BCRED: {
    ICON: BCRED,
  },
  SpaceX: {
    ICON: Spacx,
  },
  XAI: {
    ICON: XAI,
  },
  STRP: {
    ICON: STRP,
  },
  CRSR: {
    ICON: CRSR,
  },
};

export const addChainParametersMap: any = {
  [ChainId.SEPOLIA]: {
    chainId: '0xaa36a7',
  },
  [ChainId.HASHKEY]: {
    chainId: '0xb1',
    chainName: 'HashKey Chain',
    rpcUrls: ['https://mainnet.hsk.xyz'],
    nativeCurrency: {
      name: 'HSK',
      symbol: 'HSK',
      decimals: 18,
    },
    blockExplorerUrls: ['https://hashkey.blockscout.com'],
  },
  [ChainId.BSC]: {
    chainId: '0x38',
    chainName: 'BNBChain',
    rpcUrls: ['https://bsc-dataseed1.binance.org'],
    nativeCurrency: {
      name: 'BNBChain',
      symbol: 'BNB',
      decimals: 18,
    },
    blockExplorerUrls: ['https://bscscan.com'],
  },
};
