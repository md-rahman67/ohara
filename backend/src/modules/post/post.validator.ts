import Joi from "joi";


const httpUrl = Joi.string().trim().uri({ scheme: ["http", "https"] });

export const postValidator = Joi.object({
    postType: Joi.string().valid("thought", "link", "confession", "meme").required(),

    text: Joi.string().trim().max(2000).when("postType", {
        is: Joi.valid("confession", "thought", "link"),
        then: Joi.required(),
        otherwise: Joi.allow("")
    }),
    link: Joi.when("postType", {
        is: "link",
        then: httpUrl.required(),
        otherwise: Joi.forbidden(),
    }),

    images: Joi.when("postType", {
        is: "meme",
        then: Joi.array()
            .items(
                Joi.object({
                    url: httpUrl.required(),
                })
            )
            .min(1).max(3).required(),
        otherwise: Joi.forbidden(),
    }),
}).required().unknown(false);

export const editPostValidator = Joi.object({
    text: Joi.string().trim().min(1).max(2000),
    link: httpUrl
}).min(1).required().unknown(false);