'use client'

import { ThumbsUp, ThumbsDown} from "lucide-react";
import { useState } from "react";

export function LikeButton({likes} : {likes: number}) {

    const [nmrLikes, setNmrLikes] = useState(likes)
    const [liked, setLiked] = useState(false)

    const handleOnClick = () => {
        
        if(liked) {
            setLiked(false)
            setNmrLikes(nmrLikes - 1)
            return;
        } 

        setLiked(true)
        setNmrLikes(nmrLikes + 1)

    }

    return(
        <div className="cursor-pointer" onClick={handleOnClick}>
            <div className="flex justify-center rounded-2xl">
                <ThumbsUp fill={liked ? "#4ade80" : "none"}/>
            </div>
            <span> {nmrLikes} </span>
        </div>
    )
}

export function DislikeButton({dislikes} : {dislikes: number}) {

    const [nmrDislikes, setNmrDislikes] = useState(dislikes)
    const [disliked, setDisliked] = useState(false)

    const handleOnClick = () => {
        
        if(disliked) {
            setDisliked(false)
            setNmrDislikes(nmrDislikes - 1)
            return;
        } 

        setDisliked(true)
        setNmrDislikes(nmrDislikes + 1)

    }

    return(
        <div className="cursor-pointer" onClick={handleOnClick}>
            <div className="flex justify-center rounded-2xl">
                <ThumbsDown fill={disliked ? "#ec4630ff" : "none"}/>
            </div>
            <span> {nmrDislikes} </span>
        </div>
    )
}