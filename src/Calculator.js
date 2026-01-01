import React, { useEffect, useState } from 'react'

const Calculator = () => {

    const [loanAmount, setLoanAmount] = useState('');
    const [annualInterestRate, setAnnualInterestRate] = useState('');
    const [loanTerm, setLoanTerm] = useState('');

    // calculate results
    const [monthlyEmiPayment, setMonthlyEmiPayment] = useState(0);
    const [totalPaymentAmount, setTotalPaymentAmount] = useState(0);
    const [totalInterestPaid, setTotalInterestPaid] = useState(0);

    // error handling
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        calculateValues();
    }, [loanAmount, annualInterestRate, loanTerm, error]);

    const handleFormSubmit = (e) => {
        e.preventDefault();
        calculateValues();
    }

    const calculateValues = () => {
        const monthlyEMICalculation = Number(loanAmount / loanTerm);
        setMonthlyEmiPayment(monthlyEMICalculation);
    }

    const handleChangeEvent = (e, type) => {
        const value = e.target.value;
        if (!/^\d+$/.test(value) && value) {
            setError(true);
            setErrorMessage('Only numeric values are allowed!');
        } else {
            setError(false);
            setErrorMessage('');
        }
        switch (type) {
            case 'loanAmount':
                setLoanAmount(value);
                break;

            case 'annualInterestRate':
                setAnnualInterestRate(value);
                break;

            case 'loanTerm':
                setLoanTerm(value);
                break;

            default:
                break;
        }
    }
    return (
        <div className='bg-white p-5 text-[#deddd9] rounded-md flex flex-col mt-10 h-[500px] w-[500px]'>
            <span className='font-semibold flex items-start justify-center text-2xl'>EMI Calculator</span>
            <form onSubmit={handleFormSubmit}>
                <div className='flex flex-col pt-4'>
                    <span>Loan Amount (Rs.)</span>
                    <input
                        key={'loanAmount'}
                        value={loanAmount}
                        onChange={(e) => handleChangeEvent(e, 'loanAmount')}
                        placeholder='e.g., 250000'
                        className='border border-gray-200 p-2 rounded-md'
                    />
                </div>

                <div className='flex flex-col pt-4'>
                    <span>Annual Interest Rate (%)</span>
                    <input
                        key={'annualInterestRate'}
                        value={annualInterestRate}
                        onChange={(e) => handleChangeEvent(e, 'annualInterestRate')}
                        placeholder='e.g.,6.5'
                        className='border border-gray-200 p-2 rounded-md'
                    />
                </div>

                <div className='flex flex-col pt-4'>
                    <span>Loan Term (Years)</span>
                    <input
                        key={'loanTerm'}
                        value={loanTerm}
                        onChange={(e) => handleChangeEvent(e, 'loanTerm')}
                        placeholder='e.g., 30'
                        className='border border-gray-200 p-2 rounded-md'
                    />
                </div>

                {error &&
                    <span className='text-red-500'>{errorMessage}</span>
                }

                <div className='pt-5'>
                    <button
                        type='submit'
                        className='bg-blue-500 w-full p-3 text-white rounded-md'>Calculate</button>
                </div>
            </form>

            <div className='pt-5 flex flex-col'>
                <span>Monthly EMI Payment: Rs.{monthlyEmiPayment.toFixed(2)}</span>
                <span>Total payment amount: Rs.{totalPaymentAmount.toFixed(2)}</span>
                <span>Total interest paid: Rs.{totalInterestPaid.toFixed(2)}</span>
            </div>
        </div>
    )
}

export default Calculator