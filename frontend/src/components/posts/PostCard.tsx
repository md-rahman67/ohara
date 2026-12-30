import { Card, CardActions, CardContent, CardMedia, IconButton, Link, Typography } from "@mui/material";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlined from "@mui/icons-material/ChatBubbleOutlined";
import BookmarkBorder from "@mui/icons-material/BookmarkBorder";

interface PostCardProps {
    postType: "meme" | "link" | "thought" | "confession";
    text?: string;
    link?: string;
    image?: string;
}

export default function PostCard({ postType, text, link, image }: PostCardProps) {
    return (
        <Card sx={{ maxWidth: 345, mb: 2 }}>
            {postType === "meme" && image && (
                <CardMedia component="img" height="194" image={image} alt="Post photo" />
            )}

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
            </CardActions>
        </Card>
    );
}