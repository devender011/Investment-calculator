import React from 'react'
import { formatter } from '../util/investment'
function Result({res,initialInvestment}) {
  return (
    <>
    <table id='result'>
           <thead>
            <tr> 
                <th> Year</th>
                <th> Investment Value</th>
                <th> Intrest (Year)</th>
                <th> Total Intrest</th>
                <th> Invested Capital</th>
            </tr>
           </thead>
           <tbody>
            {res.map((obj,objIndex)=>{
              const totalIntrest=obj.valueEndOfYear-obj.annualInvestment*obj.year-initialInvestment;
              const totalInvestedCap=obj.valueEndOfYear-totalIntrest
                return(
                    
                    <tr key={objIndex}>
                   <td >{obj.year}</td>
                   <td>{formatter.format(obj.valueEndOfYear)}</td>
                   <td>{formatter.format(obj.interest)}</td>
                   <td>{formatter.format(totalIntrest)}</td>
                   <td>{(formatter.format(totalInvestedCap))}</td>
                </tr>
                    
                )
                
            })}
           </tbody>
        </table>
    </>
  )
}

export default Result