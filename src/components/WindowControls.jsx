import React from 'react'
import useWindowStore from "#store/Window.jsx";

const WindowControls = ({target}) => {
    const {closeWindow} = useWindowStore()

    return (
        <div id="window-controls" className="flex">
            <div className="minimize"/>
            <div className="maximize"/>
            <div className="close" onClick={() => closeWindow(target)}/>
        </div>
    )
}

export default WindowControls
