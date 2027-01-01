import { Card, CardActions, CardContent, CardMedia, IconButton, Link, Typography } from "@mui/material";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlined from "@mui/icons-material/ChatBubbleOutlined";
import BookmarkBorder from "@mui/icons-material/BookmarkBorder";
import EditOutlined from "@mui/icons-material/EditOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";

export interface Post {
    _id: string;
    postType: "meme" | "link" | "thought" | "confession";
    text?: string;
    link?: string;
    images?: { url: string }[];
}

interface PostCardProps {
    post: Post;
    onEdit?: () => void;
    onDelete?: () => void;
}

export default function PostCard({ post, onEdit, onDelete }: PostCardProps) {
    const { postType, text, link, images } = post;

    return (
        <Card sx={{ maxWidth: 345, mb: 2 }}>
            {images?.map((img) => (
                <CardMedia key={img.url} component="img" height="194" image={img.url} alt="Post photo" />
            ))}

            <CardContent>
                {postType === "confession" && (
                    <Typography variant="subtitle2">Anonymous</Typography>
                )}
                <Typography variant="body2">{text}</Typography>
                {postType === "link" && link && (
                    <Link href={link} target="_blank" rel="noopener noreferrer">{link}</Link>
                )}
            </CardContent>

            <CardActions>
                <IconButton aria-label="Like"><FavoriteBorder /></IconButton>
                <IconButton aria-label="Comment"><ChatBubbleOutlined /></IconButton>
                <IconButton aria-label="Save" sx={{ marginLeft: "auto" }}><BookmarkBorder /></IconButton>
                {onEdit && postType !== "meme" && (
                    <IconButton aria-label="Edit post" onClick={onEdit}>
                        <EditOutlined />
                    </IconButton>
                )}
                {onDelete && (
                    <IconButton
                        aria-label="Delete post"
                        onClick={onDelete}
                    >
                        <DeleteOutlined />
                    </IconButton>
                )}
            </CardActions>
        </Card>
    );
}
