import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function POST(req) {
    await connectDB();

    const { email, password } = await req.json();

    const user = await User.findOne({ email });
    if (!user) {
        return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return NextResponse.json({ message: "Invalid password" }, { status: 401 });
    }

    const token = jwt.sign(
        { userId: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    const res = NextResponse.json({
        message: "Login successful",
        user: user
    });

    res.cookies.set('token', token, {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production', 
        path: '/',      
        maxAge: 60 * 60 * 24 * 7, 
        sameSite: 'lax', 
    });


    return res;
}
