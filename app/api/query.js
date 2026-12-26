import dbConnect from './db';
import Course from './models/course';
import buildQuery from './buildQuery';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        await dbConnect();
        const courses = await Course.find(buildQuery(req.query));
        res.status(200).json(courses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error querying courses' });
    }
}
