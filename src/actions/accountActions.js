
export const CHANGE_URL = 'changeURL';
export const CHANGE_NAME = 'changeName';
export const CHANGE_STATS = 'changeStats';

export const changeURL = url => ({
    type: CHANGE_URL,
    payload: url
});

export const changeName = name => ({
    type: CHANGE_NAME,
    payload: name
});

export const changeStats = (value, stats) => ({
    type: CHANGE_STATS,
    value: value,
    payload: stats
})