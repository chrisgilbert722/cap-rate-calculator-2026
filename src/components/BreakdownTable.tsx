import { CapRateResult, CapRateInput } from '../logic/capRateCalculations';

interface BreakdownTableProps {
    result: CapRateResult;
    inputs: CapRateInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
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

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Investment Analysis
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Metric</th>
                        <th style={{ textAlign: 'right' }}>Value</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style={{ color: 'var(--color-positive)' }}>
                        <td>Annual Rental Income</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(inputs.annualRentalIncome)}</td>
                    </tr>
                    <tr style={{ color: 'var(--color-negative)' }}>
                        <td>Less: Operating Expenses</td>
                        <td style={{ textAlign: 'right' }}>-{formatCurrency(inputs.operatingExpenses)}</td>
                    </tr>
                    <tr style={{ fontWeight: 600, borderBottom: '2px solid var(--color-border)' }}>
                        <td>Net Operating Income (NOI)</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.netOperatingIncome)}</td>
                    </tr>
                    <tr>
                        <td>Property Purchase Price</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(inputs.purchasePrice)}</td>
                    </tr>
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.isViable ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Capitalization Rate</td>
                        <td style={{ textAlign: 'right' }}>{formatPercent(result.capRate)}</td>
                    </tr>
                    <tr>
                        <td>Expense Ratio</td>
                        <td style={{ textAlign: 'right' }}>{formatPercent(result.expenseRatio)}</td>
                    </tr>
                    <tr>
                        <td>Income to Price Ratio (Gross Yield)</td>
                        <td style={{ textAlign: 'right' }}>{formatPercent(result.incomeToPriceRatio)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
