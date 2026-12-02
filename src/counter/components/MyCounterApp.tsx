import { useState } from 'react';
const MyCounterApp = () => {
    const [counter, setCounter] = useState(5)

    const handleAdd = () => {
        setCounter(counter + 1);
    }
    const handleSubtract = () => {
        setCounter((prevState) => prevState - 1)
    }
    const handleReset = () => {
        setCounter(5);
    }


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