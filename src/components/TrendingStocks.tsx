import { ArrowUpRight, ArrowDownRight, Flame } from "lucide-react";
import { ThreatData } from "./ThreatPopup";

interface Stock {
  symbol: string;
  name: string;
  price: string;
  change: string;
  up: boolean;
  volume: string;
  threatType?: 'danger' | 'warning' | 'safe';
}

const STOCKS: Stock[] = [
  { symbol: "NVDA", name: "NVIDIA Corp", price: "$148.25", change: "+4.2%", up: true, volume: "52.3M", threatType: 'danger' },
  { symbol: "SMCI", name: "Super Micro", price: "$920.44", change: "+12.5%", up: true, volume: "18.7M", threatType: 'warning' },
  { symbol: "TSLA", name: "Tesla Inc", price: "$274.22", change: "-0.8%", up: false, volume: "98.2M", threatType: 'safe' },
  { symbol: "AAPL", name: "Apple Inc", price: "$192.10", change: "+0.4%", up: true, volume: "45.1M" },
  { symbol: "MSFT", name: "Microsoft", price: "$425.22", change: "+0.9%", up: true, volume: "22.8M", threatType: 'danger' },
  { symbol: "AMZN", name: "Amazon", price: "$180.12", change: "-0.3%", up: false, volume: "38.4M" },
];

interface TrendingStocksProps {
  getThreatData: (type: 'danger' | 'warning' | 'safe') => ThreatData;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onMouseMove: (e: React.MouseEvent) => void;
  setPopupData: (data: ThreatData) => void;
}

const TrendingStocks = ({
  getThreatData,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
  setPopupData,
}: TrendingStocksProps) => {
  return (
    <div className="stock-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-5 h-5 text-destructive" />
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
          Trending Stocks
        </h3>
      </div>

      <div className="space-y-3">
        {STOCKS.map((stock) => (
          <div
            key={stock.symbol}
            className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group"
            onMouseEnter={() => {
              if (stock.threatType) {
                setPopupData(getThreatData(stock.threatType));
                onMouseEnter();
              }
            }}
            onMouseLeave={onMouseLeave}
            onMouseMove={onMouseMove}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {stock.symbol.slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {stock.symbol}
                </p>
                <p className="text-xs text-muted-foreground">
                  {stock.name}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-mono-numbers font-semibold text-foreground">
                {stock.price}
              </p>
              <div className={`flex items-center justify-end gap-0.5 text-xs font-mono-numbers font-medium ${stock.up ? 'text-stock-up' : 'text-stock-down'}`}>
                {stock.up ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {stock.change}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingStocks;
