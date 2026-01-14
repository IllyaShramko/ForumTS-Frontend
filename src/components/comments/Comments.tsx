import { useEffect, useState } from "react";
import styles from './comments.module.css';
import { useGetCommentsByPostId } from "../../hooks";
import { CommentsProps } from "./comment.types";
import ReactQuill from "react-quill-new";
import 'react-quill-new/dist/quill.snow.css';
import { CommentsItem } from "./comments-item/CommentsItem";

export function Comments({ comments }: CommentsProps) {
    const [content, setContent] = useState<string>("");
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setContent("")
        console.log(content)
    };
    return <div className={styles.commentsSection}>
            <form onSubmit={handleSubmit} className={styles.commentForm}>
                <ReactQuill 
                    className={styles.quillEditor}
                    theme="snow" 
                    value={content} 
                    onChange={setContent}
                    placeholder="Введіть ваше повідомлення тут..." 
                />
                <button type="submit" className={styles.submitButton}>
                    Надіслати <span>→</span>
                </button>
            </form>
            <div className={styles.commentsList}>
                {comments.map(comment => (
                    <CommentsItem key={comment.id} comment={comment} />
                ))}
            </div>
        </div>
}