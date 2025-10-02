// File: app/api/properties/upload/route.js

import { writeFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Property from '@/models/Property';
import { v4 as uuidv4 } from 'uuid';
import { getUserFromToken } from '@/utils/verifyToken';
import User from '@/models/User'; 

export const config = {
    api: {
        bodyParser: false,
    },
};

export async function POST(req) {
    await connectDB();

    let userId;
    try {
        const decoded = getUserFromToken(req); 
        userId = decoded.userId;           
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 401 });
    }

    const userData = await User.findById(userId).select('name');
    if (!userData) {
        return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const formData = await req.formData();
    const title = formData.get('title');
    const description = formData.get('description');
    const price = formData.get('price');
    const location = formData.get('location');
    const type = formData.get('type');
    const image = formData.get('images');

    if (!image || !image.name) {
        return NextResponse.json({ message: 'No image uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await image.arrayBuffer());
    const filename = `${uuidv4()}-${image.name}`;
    const uploadPath = path.join(process.cwd(), 'public/uploads', filename);
    await writeFile(uploadPath, buffer);

    const newProperty = await Property.create({
        title,
        description,
        price,
        location,
        type,
        images: [filename],
        listedBy: userId,
        listedByName: userData.name,
    });

    return NextResponse.json({
        message: 'Property uploaded successfully',
        property: newProperty,
    }, { status: 201 });
}


