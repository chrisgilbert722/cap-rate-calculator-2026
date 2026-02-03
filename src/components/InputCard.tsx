import { CapRateInput } from '../logic/capRateCalculations';

interface InputCardProps {
    inputs: CapRateInput;
    onInputChange: (name: keyof CapRateInput, value: number) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    const handleChange = (name: keyof CapRateInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value) || 0;
        onInputChange(name, value);
    };

    return (
        <div className="card">
            <div className="input-group">
                <label htmlFor="annualRentalIncome">Annual Rental Income ($)</label>
                <input
                    type="number"
                    id="annualRentalIncome"
                    value={inputs.annualRentalIncome || ''}
                    onChange={handleChange('annualRentalIncome')}
                    placeholder="60000"
                />
                <div className="input-hint">Total gross rental income for the year</div>
            </div>
            <div className="input-group">
                <label htmlFor="operatingExpenses">Annual Operating Expenses ($)</label>
                <input
                    type="number"
                    id="operatingExpenses"
                    value={inputs.operatingExpenses || ''}
                    onChange={handleChange('operatingExpenses')}
                    placeholder="18000"
                />
                <div className="input-hint">Taxes, insurance, maintenance, management, utilities (exclude mortgage)</div>
            </div>
            <div className="input-group">
                <label htmlFor="purchasePrice">Property Purchase Price ($)</label>
                <input
                    type="number"
                    id="purchasePrice"
                    value={inputs.purchasePrice || ''}
                    onChange={handleChange('purchasePrice')}
                    placeholder="500000"
                />
                <div className="input-hint">Total acquisition price of the property</div>
            </div>
        </div>
    );
}
