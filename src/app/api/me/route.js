import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import jwt from 'jsonwebtoken';
import Property from '@/models/Property';
const JWT_SECRET = process.env.JWT_SECRET; 


const getUserFromToken = (req) => {
    const token = req.cookies.get('token')?.value;
    if (!token) return null;

    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null;
    }
};

export async function GET(req) {
    await connectDB();

    try {
        let user = null;

        try {
            const decoded = getUserFromToken(req);
            if (decoded) {
                user = await User.findById(decoded.userId).select('name email role');
            }
        } catch (err) {
            console.error('Error decoding token:', err);
            user = null;
        }

        const properties = await Property.find().sort({ createdAt: -1 });
        console.log(properties, "properties")
        return NextResponse.json({ user, properties }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: err.message }, { status: 401 });
    }
}