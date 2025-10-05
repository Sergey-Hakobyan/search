import styles from "./Search.module.css"
import { useState } from "react"

const Search = () => {
    const value = 0
    return <div>
        <input placeholder="запрос" value={value}></input>
    </div>
}
export default Search