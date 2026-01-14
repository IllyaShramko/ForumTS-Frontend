import styles from './comments-item.module.css';
import { Comment } from '../../../shared/types/comment';
import { IMAGES } from '../../../shared/images';

interface CommentsItemProps {
    comment: Comment;
}

export function CommentsItem({ comment }: CommentsItemProps) {
    return <div className={styles.commentItem}>
        <div className={styles.commentHeader}>
            <div className={styles.author}>
                <img 
                    className={styles.authorAvatar} 
                    src={comment.user.avatar || IMAGES.defAvatar} 
                    alt="avatar"
                />
                <span className={styles.authorName}>
                    {comment.user.firstName} {comment.user.secondName}
                </span>
            </div>
        </div>
        <div className={styles.commentBody}>
            <p className={styles.commentText}>{comment.body}</p>
        </div>
    </div>
}