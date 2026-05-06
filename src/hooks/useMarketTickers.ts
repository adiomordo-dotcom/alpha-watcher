import React, { useEffect, useRef } from 'react';
import useStore from '../store/useStore';
import { BinanceRawTicker, Ticker } from '../types';
import { BASE_URL } from '../constants';

const useMarketTickers = (symbols: string[]) => {
  const ws = useRef<WebSocket | null>(null);
  const setConnected = useStore(state => state.setConnected);
  const updateTicker = useStore(state => state.updateTicker);

  useEffect(() => {
    // Connect to Binance WebSocket for all tickers
    ws.current = new WebSocket(BASE_URL);
    ws.current.onopen = () => {
      console.log('WebSocket connected');
      setConnected(true);

      const subscribePayload = {
        method: 'SUBSCRIBE',
        params: symbols.map(s => `${s.toLowerCase()}@ticker`),
        id: 1,
      };

      ws.current?.send(JSON.stringify(subscribePayload));
    };

    ws.current.onmessage = event => {
      const rawData: BinanceRawTicker = JSON.parse(event.data);
      if (rawData.s) {
        const changePercent = parseFloat(rawData.P);

        const cleanTicker: Ticker = {
          symbol: rawData.s,
          price: rawData.c,
          percentChange: rawData.P,
          isPositive: changePercent >= 0,
        };
        updateTicker(rawData.s, cleanTicker);
      }
    };

    ws.current.onclose = () => {
      console.log('WebSocket disconnected');
      setConnected(false);
    };

    return () => {
      ws.current?.close();
    };
  }, [JSON.stringify(symbols)]);
};

export default useMarketTickers;
