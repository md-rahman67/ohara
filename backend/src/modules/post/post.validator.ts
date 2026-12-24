import Joi from "joi";

const objectId = Joi.string().hex().length(24);
const httpUrl = Joi.string().trim().uri({ scheme: ["http", "https"] });

export const postValidator = Joi.object({
    type: Joi.string().valid("thought", "link", "confession", "meme").required(),
    author: objectId.required(),
    universityId: objectId.required(),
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
