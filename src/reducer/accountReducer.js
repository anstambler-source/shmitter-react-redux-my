import {CHANGE_NAME, CHANGE_STATS, CHANGE_URL} from "../actions/accountActions.js";

export const accountReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_URL:
            return {...state, url: action.payload}
        case CHANGE_NAME:
            return {...state, name: action.payload}
        case CHANGE_STATS:
            return {...state, [action.value]: state[action.value] + action.payload}
        default:
            return state
    }
}