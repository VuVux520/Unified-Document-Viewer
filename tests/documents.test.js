import { describe, expect, it } from 'vitest';
import { GET } from '../app/api/documents/route';
import { getUnifiedDocuments } from '../lib/documents';

describe('getUnifiedDocuments', () => {
  it('merges documents from both systems and sorts by newest first', async () => {
    const docs = await getUnifiedDocuments('1HGBH41JXMN109186');
    expect(docs).toHaveLength(4);
    expect(docs[0].sourceSystem).toBe('Service System');
    expect(docs[0].title).toBe('Service Inspection Report');
  });

  it('returns an empty list for unknown VINs', async () => {
    const docs = await getUnifiedDocuments('UNKNOWN');
    expect(docs).toEqual([]);
  });

  it('returns a 400 response when VIN is missing', async () => {
    const request = new Request('http://localhost/api/documents');
    const response = await GET(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: 'VIN is required' });
  });

  it('returns a consolidated payload for a valid VIN', async () => {
    const request = new Request('http://localhost/api/documents?vin=1HGBH41JXMN109186');
    const response = await GET(request);
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.vin).toBe('1HGBH41JXMN109186');
    expect(payload.count).toBe(4);
    expect(payload.documents[0]).toHaveProperty('sourceSystem');
  });
});
