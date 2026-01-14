import { User } from "./user";
import { PostTag } from "./tag";
import { Comment } from "./comment";

export interface Post {
    id: number,
    name: string,
    imageUrl?: string,
    description: string,
    tags: PostTag[],
    createdBy: User,
    likes: number[],
    comments: Comment[]
}
