import React from 'react'

import { useState } from 'react'
import "./CounterApp.css"

const CounterApp = () => {

    let [count, setCount] = useState(0)

    const increase = () => {
        setCount(count = count + 1);
    }
    const reset = () => {
        setCount(count = 0);
    }
    const decrease = () => {
        setCount(count = count - 1);
    }
    return (
        <div className='main'>
            <div className="counter">
                <h1>Counter App </h1>
                <div className="display">{count}</div>
                <div className="button-group">
                    <button onClick={increase} className='btn increase'>Incraese</button>
                    <button onClick={reset} className='btn reset'>Reset</button>
                    <button onClick={decrease} className='btn decrease'>Decrease</button>
                </div>
            </div>
        </div>
    )
}

export default CounterApp