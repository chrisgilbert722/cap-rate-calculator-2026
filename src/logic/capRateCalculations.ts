export interface CapRateInput {
    annualRentalIncome: number;
    operatingExpenses: number;
    purchasePrice: number;
}

export interface CapRateResult {
    netOperatingIncome: number;
    capRate: number;
    expenseRatio: number;
    incomeToPriceRatio: number;
    isViable: boolean;
}

export const defaultValues: CapRateInput = {
    annualRentalIncome: 60000,
    operatingExpenses: 18000,
    purchasePrice: 500000
};

export function calculateCapRate(input: CapRateInput): CapRateResult {
    const { annualRentalIncome, operatingExpenses, purchasePrice } = input;

    // Net Operating Income (NOI) = Annual Rental Income - Operating Expenses
    const netOperatingIncome = annualRentalIncome - operatingExpenses;

    // Cap Rate = (NOI / Purchase Price) × 100
    const capRate = purchasePrice > 0
        ? Math.round((netOperatingIncome / purchasePrice) * 10000) / 100
        : 0;

    // Expense Ratio = (Operating Expenses / Annual Rental Income) × 100
    const expenseRatio = annualRentalIncome > 0
        ? Math.round((operatingExpenses / annualRentalIncome) * 10000) / 100
        : 0;

    // Income to Price Ratio = (Annual Rental Income / Purchase Price) × 100
    const incomeToPriceRatio = purchasePrice > 0
        ? Math.round((annualRentalIncome / purchasePrice) * 10000) / 100
        : 0;

    // Property is considered viable if cap rate is positive
    const isViable = capRate > 0;

    return {
        netOperatingIncome,
        capRate,
        expenseRatio,
        incomeToPriceRatio,
        isViable
    };
}
