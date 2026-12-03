import { useCounter } from "../hooks/useCounter"

const MyCounterApp = () => {

    const { counter, handleAdd, handleReset, handleSubtract } = useCounter(5);


    return (
        <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h1> Counter: {counter}</h1>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '5px' }}>
                <button onClick={handleAdd}>+1</button>
                <button onClick={handleSubtract}>-1</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </>
    )
}

export default MyCounterApp