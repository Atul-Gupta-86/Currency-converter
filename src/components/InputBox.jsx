import React, { useId } from 'react'

function InputBox( 
        {
            label,                          //
            amount,                         //
            onAmountChange,                 //
            onCurrencyChange,               //
            currencyOptions = [],
            selectCurrency = "usd",         //
            amountDisable = false,          //
            currencyDisable = false,        //
            className = "",                 //
        }
    ) {
        const amountInputId = useId()
        return (
            <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
                <div className="w-1/2">
                    <label htmlFor={amountInputId} className="text-black/40  mb-2 inline-block"> {label} </label>
                    <input id={amountInputId} className="outline-none  p-3 w-full   py-1.5" type="number" placeholder="Amount" 
                            value={amount} 
                            disabled={amountDisable} 
                            onChange={ (e) =>  onAmountChange(Number(e.target.value)) } />
                </div>
                <div className="w-1/2   text-end">
                    <p className="text-black/40 mb-2 w-full">Currency Type</p>
                    <select className="rounded-lg  px-1 py-1  cursor-pointer outline-none" 
                            value={selectCurrency} 
                            disabled={currencyDisable} 
                            onChange={ (e) =>  onCurrencyChange(e.target.value) }  >
                        {currencyOptions.map(
                                (currency) => (
                                    <option key={currency} value={currency}> {currency} </option> 
                                )
                            )
                        }
                    </select>
                </div>
            </div>
        );
}

export default InputBox;