import jwt from 'jsonwebtoken';

export const generateToken = (userId) => {
    let token = jwt.sign({ id: userId }, process.env.JWT_SECRET);
    return token;
}