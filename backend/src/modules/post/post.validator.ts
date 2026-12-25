import Joi from "joi";


const httpUrl = Joi.string().trim().uri({ scheme: ["http", "https"] });

export const postValidator = Joi.object({
    postType: Joi.string().valid("thought", "link", "confession", "meme").required(),
    text: Joi.string().trim().max(2000).required(),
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
            .min(1)
            .required(),
        otherwise: Joi.forbidden(),
    }),
}).required().unknown(false); // Disallow unknown fields

