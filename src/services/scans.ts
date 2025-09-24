
'use server';

import clientPromise from '@/lib/mongodb';
import type { ScanResult } from '@/lib/types';
import { Collection, ObjectId } from 'mongodb';

type ScanDocument = Omit<ScanResult, 'id'> & {
    userEmail: string;
    createdAt: Date;
};

async function getScansCollection(): Promise<Collection<ScanDocument>> {
    const client = await clientPromise;
    const db = client.db();
    return db.collection<ScanDocument>('scans');
}

export async function saveScanResult(
    userEmail: string, 
    imageDataUri: string, 
    results: ScanResult['results']
): Promise<string> {
    try {
        const scansCollection = await getScansCollection();
        const newScan: Omit<ScanDocument, '_id'> = {
            userEmail,
            date: new Date().toISOString(),
            imageUrl: imageDataUri, // For now, storing the data URI directly
            results,
            createdAt: new Date(),
        };

        const result = await scansCollection.insertOne(newScan as ScanDocument);
        return result.insertedId.toHexString();
    } catch (error) {
        console.error('Error saving scan result:', error);
        throw new Error('Failed to save scan result to the database.');
    }
}
