import React from 'react'
import {techStack} from "#constants/index.js";
import {Check, Flag} from "lucide-react";

const TerminalContent = () => {
    return (
        <div className="techstack p-5 font-roboto text-sm">
            <p>
                <span className="font-bold">@alexsanderfer ~ % </span>
                show tech stack
            </p>
            <div className="label mt-7 ms-10 flex items-center">
                <p className="w-32">Category</p>
                <p>Technologies</p>
            </div>

            <ul className="content my-5 space-y-1 border-y border-dashed py-5">
                {techStack.map(({category, items}) => (
                    <li className="flex items-center" key={category}>
                        <Check className="text-[#00A154] w-5" size={20}/>
                        <h3 className="font-semibold text-[#00A154] w-32 ms-5">{category}</h3>
                        <ul className="flex items-center gap-3">
                            {items.map((item, i) => (
                                <li key={i}>
                                    {item}
                                    {i < items.length - 1 ? "," : ""}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>

            <div className="footnote text-[#00A154] space-y-1">
                <p className="flex items-center">
                    <Check className="w-5 me-5" size={20}/>
                    {techStack.length} of {techStack.length} stacks loaded successfully (100%)
                </p>
                <p className="text-black flex items-center">
                    <Flag size={15} fill="black" className="me-5"/>
                    Render time: 6ms
                </p>
            </div>
        </div>
    )
}

export default TerminalContent
