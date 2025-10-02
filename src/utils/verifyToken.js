import jwt from 'jsonwebtoken';

export function getUserFromToken(req) {
    const JWT_SECRET = process.env.JWT_SECRET;

    const cookieHeader = req.headers.get('cookie') || '';
    const token = cookieHeader
        .split(';')
        .find((c) => c.trim().startsWith('token='))
        ?.split('=')[1];

    if (!token) {
        throw new Error('Unauthorized: No token provided');
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        return decoded;
    } catch (err) {
        throw new Error('Invalid or expired token');
    }
}
