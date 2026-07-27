import './bottom.style.css'

export function Bottom({children}) {
    return (
        <input className="bottom" type="submit" value={children} />
    )
}