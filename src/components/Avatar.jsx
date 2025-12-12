import {useDispatch, useSelector} from "react-redux";
import {changeName, changeURL} from "../actions/accountActions.js";

const Avatar = ({size}) => {
    const url = useSelector(state => state.url)
    const name = useSelector(state => state.name)
    const dispatch = useDispatch();

    return (
        <img
            onClick={() => {
                const newUrl = prompt('Enter a new avatar URL') || url
                dispatch(changeURL(newUrl))}}
            onContextMenu={(e) => {
                e.preventDefault();
                const newName = prompt('Enter a new Name') || name
                dispatch(changeName(newName))
            }}
            className={`user-avatar ${size ?? ''}`}
            src={url}
            alt={name}/>
    )
}

export default Avatar;