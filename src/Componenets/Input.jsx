


function Input({labelText,placeHolderValue,inputIdValue,intitalStateValue,setStateFunction,handelInputValue}) {
 
   


  return (
    <p >
        <label htmlFor={inputIdValue} >{labelText}</label>
        <input type="number"  min={Number(0)} placeholder={placeHolderValue} id={inputIdValue} value={intitalStateValue} 
        onChange={
            (e)=>{
                const val=e.currentTarget.value
                console.log(typeof(val))
                    if( Number(val)>=0){

                        handelInputValue(val,setStateFunction)
                    }
            }
            }
            onKeyDown={(e)=>{
                if(e.key ==='-' || e.key ==='+'){
                    alert("Negative values are not allowed!")
                   e.preventDefault();
                }
            }}
            />

    </p>
    
  )
}

export default Input