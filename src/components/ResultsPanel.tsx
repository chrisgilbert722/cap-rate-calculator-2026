import { CapRateResult } from '../logic/capRateCalculations';

interface ResultsPanelProps {
    result: CapRateResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const formatPercent = (value: number) => {
        return value.toFixed(2) + '%';
    };

    const bgColor = result.isViable ? 'var(--color-positive)' : 'var(--color-negative)';

    return (
        <div className="results-panel" style={{ background: bgColor }}>
            <h2>Capitalization Rate</h2>
            <div className="hero-number">{formatPercent(result.capRate)}</div>
            <div className="hero-label">
                {result.isViable ? 'Positive Cap Rate' : 'Negative Cap Rate'}
            </div>
            <div className="secondary-results">
                <div className="secondary-stat">
                    <div className="stat-value">{formatCurrency(result.netOperatingIncome)}</div>
                    <div className="stat-label">Net Operating Income</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatPercent(result.expenseRatio)}</div>
                    <div className="stat-label">Expense Ratio</div>
                </div>
                <div className="secondary-stat">
                    <div className="stat-value">{formatPercent(result.incomeToPriceRatio)}</div>
                    <div className="stat-label">Income to Price Ratio</div>
                </div>
            </div>
        </div>
    );
}
