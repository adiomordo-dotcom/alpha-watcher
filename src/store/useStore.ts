import { create } from 'zustand';
import { Ticker } from '../types';

interface MarketState {
  // HashMap for O(1) performance
  tickers: Record<string, Ticker>;
  isConnected: boolean;
  setConnected: (status: boolean) => void;
  updateTicker: (symbol: string, data: Ticker) => void;
  selectedSymbol: string | null;
  setSelectedSymbol: (symbol: string | null) => void;
}

const useStore = create<MarketState>(set => ({
  tickers: {},
  isConnected: false,
  setConnected: status => set({ isConnected: status }),
  updateTicker: (symbol, data) =>
    set(state => ({
      tickers: {
        ...state.tickers,
        [symbol]: data,
      },
    })),
  selectedSymbol: null,
  setSelectedSymbol: symbol => set({ selectedSymbol: symbol }),
}));

export default useStore;
