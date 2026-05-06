// https://developers.binance.com/docs/derivatives/usds-margined-futures/websocket-market-streams/Individual-Symbol-Ticker-Streams
export interface BinanceRawTicker {
    e: string;   // Event type
    E: number;   // Event time
    s: string;   // Symbol (e.g. "BTCUSDT")
    p: string;   // Price change
    P: string;   // Price change percent
    c: string;   // Last price (Current Price) <--- This is what you show
    h: string;   // High price
    l: string;   // Low price
    v: string;   // Volume
}

export interface Ticker {
    symbol: string;
    price: string;
    percentChange: string;
    isPositive: boolean;
}