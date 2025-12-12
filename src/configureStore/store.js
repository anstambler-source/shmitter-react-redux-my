import {createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";

export const initialState = {
    url: 'https://gravatar.com/avatar/000?d=monsterid',
    name: 'Monster',
    followers: 3,
    following: 5,
}

export const store = createStore(accountReducer, initialState);