import Joi from "joi";


const httpUrl = Joi.string().trim().uri({ scheme: ["http", "https"] });

export const postValidator = Joi.object({
    postType: Joi.string().valid("thought", "link", "confession", "meme").required(),
    text: Joi.string().trim().max(2000).required(),
    link: httpUrl.optional(),
    images: Joi.array()
        .items(
            Joi.object({
                url: httpUrl.required(),
            })
        )
        .default([]),
});

export default postValidator;
