import { NextResponse } from 'next/server';
import { getUnifiedDocuments } from '../../../lib/documents';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const vin = searchParams.get('vin');

  if (!vin) {
    return NextResponse.json({ error: 'VIN is required' }, { status: 400 });
  }

  const documents = await getUnifiedDocuments(vin);
  return NextResponse.json({ vin, count: documents.length, documents });
}
