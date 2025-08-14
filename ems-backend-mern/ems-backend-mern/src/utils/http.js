import createError from 'http-errors';

export const BadRequest = (msg) => new createError.BadRequest(msg);
export const Unauthorized = (msg) => new createError.Unauthorized(msg);
export const Forbidden = (msg) => new createError.Forbidden(msg);
export const NotFound = (msg) => new createError.NotFound(msg);
