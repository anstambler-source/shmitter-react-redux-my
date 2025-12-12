import Avatar from "./Avatar.jsx";
import {useDispatch, useSelector} from "react-redux";
import {changeStats} from "../actions/accountActions.js";
import {valuesOfStats} from "../constans/constans.js";

const Stats = () => {
    const name = useSelector(state => state.name)
    const followers = useSelector(state => state.followers);
    const following = useSelector(state => state.following);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
           <div>
               <Avatar/>
               {name}
           </div>
            <div className={'stats'}>
                <div
                onClick={() => dispatch(changeStats(valuesOfStats[0],1))}
                onContextMenu={(e) => {
                    e.preventDefault();
                    dispatch(followers > 0 ? changeStats(valuesOfStats[0],-1) : changeStats());
                }}
                >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(changeStats(valuesOfStats[1],1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(following > 0 ? changeStats(valuesOfStats[1],-1) : changeStats());
                    }}
                >Following: {following}</div>
            </div>
        </div>
    )
}

export default Stats;