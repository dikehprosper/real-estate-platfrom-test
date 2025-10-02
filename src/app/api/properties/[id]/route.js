import connectDB from '@/lib/db';
import Property from '@/models/Property';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
    await connectDB();
    const { id } = params;

    const property = await Property.findById(id);
    if (!property) {
        return NextResponse.json({ message: 'Property not found' }, { status: 404 });
    }

    let listedByEmail = 'Not available';
    if (property.listedBy) {
        const user = await User.findById(property.listedBy).select('email');
        if (user) listedByEmail = user.email;
    }

    return NextResponse.json({
        property: {
            ...property.toObject(),
            listedByEmail,
        },
    }, { status: 200 });
}
