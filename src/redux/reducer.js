

// Define the initial State
const initialState = {
    counter : 0,
}

// Reducer function : Logic to update state based on action 
export const counterReducer = (state = initialState , action) => {
    switch (action.type) {
        case "INCREMENT":
            return {
                counter : state.counter + 1
            }
        case "DECREMENT":
            return {
                counter : state.counter - 1
            }
        case "RESET":
            return {
                counter : 0
            }
        default:
           return state 
    }
}


// Reducers are function that take (state , action) and return a new state 