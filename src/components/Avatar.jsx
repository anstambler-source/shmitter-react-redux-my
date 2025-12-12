import {ShmitterContext} from "../utils/context.js";
import {useContext} from "react";

const Avatar = ({size}) => {
    const {user, changeAvatar} = useContext(ShmitterContext)

    return (
        <img
            onClick={() => {
                const url = prompt('Enter a new avatar URL')
                changeAvatar(url)
            }}
            className={`user-avatar ${size ?? ''}`}
            src={user.avatar}
            alt={user.name}/>
    )
}

export default Avatar;