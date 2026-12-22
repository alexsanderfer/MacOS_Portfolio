import React from 'react'
import WindowWrapper from "#hoc/WindowWrapper.jsx"
import {Search} from "lucide-react"
import {Share, Plus, Copy} from "lucide-react"
import {WindowControls} from "#components"

const Safari = () => {
    return (
        <>
            <div id="window-header">
                <WindowControls target="safari"/>

                <div className="flex items-center gap-1 ml-5">
                    <button className="icon"><span className="sr-only">Back</span>←</button>
                    <button className="icon"><span className="sr-only">Forward</span>→</button>
                </div>

                <div className="flex-1 flex-center gap-3">
                    <div className="search">
                        <Search className="icon"/>
                        <input
                            type="text"
                            placeholder="Search or enter website name"
                            className="flex-1"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-5">
                    <Share className="icon"/>
                    <Plus className="icon"/>
                    <Copy className="icon"/>
                </div>
            </div>

            <div className="blog">
                <h2>My Developer Blog</h2>
                <div className="space-y-8">
                    {/* Blog posts hidden — blogPosts is now an empty array in constants */}
                    <p className="text-center text-gray-500 py-10">No blog posts yet. Check back later.</p>
                </div>
            </div>
        </>
    )
}

const SafariWindow = WindowWrapper(Safari, "safari")

export default SafariWindow