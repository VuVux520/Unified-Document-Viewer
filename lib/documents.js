import { salesDocuments, serviceDocuments } from './mockData';

const normalizeDocument = (document, sourceSystem, vin) => ({
  ...document,
  vin,
  sourceSystem
});

export async function fetchSalesDocuments(vin) {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return salesDocuments[vin] ?? [];
}

export async function fetchServiceDocuments(vin) {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return serviceDocuments[vin] ?? [];
}

export async function getUnifiedDocuments(vin) {
  const [sales, service] = await Promise.all([
    fetchSalesDocuments(vin),
    fetchServiceDocuments(vin)
  ]);

  return [
    ...sales.map((doc) => normalizeDocument(doc, 'Sales System', vin)),
    ...service.map((doc) => normalizeDocument(doc, 'Service System', vin))
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
