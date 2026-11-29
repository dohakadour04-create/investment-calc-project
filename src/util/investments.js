export const formatter = (currency) =>
    new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: currency
    });

export function calculateInvestmentResults(
    {
        initialInvestment,
        annualInvestment,
        expectedReturn,
        duration,
        frequency = 'yearly'
    }
){
    const annualData = [];

    const periods = frequency === 'monthly' ? duration * 12 : duration;

    const interestRate = frequency === 'monthly'
        ? expectedReturn / 100 / 12
        : expectedReturn / 100;

    const investmentPerPeriod = frequency === 'monthly'
        ? annualInvestment / 12
        : annualInvestment;

    let investmentValue=initialInvestment;
    let totalInterest = 0;
    let investedCap = initialInvestment;

    for (let i = 0; i < periods; i++) {
        const interestEarnedInYear = investmentValue * interestRate;
        totalInterest += interestEarnedInYear;
        investedCap += investmentPerPeriod;
        investmentValue += interestEarnedInYear + investmentPerPeriod;
        annualData.push({
            year: i + 1,
            period: frequency === 'monthly'
                ? `Month ${i + 1}`
                : `Year ${i + 1}`,
            interest: interestEarnedInYear,
            investmentValue: investmentValue,
            totalInterest: totalInterest,
            investedCapital: investedCap,
        });
    }
return annualData;
}