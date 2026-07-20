// Photo proxy: keeps GOOGLE_MAPS_API_KEY out of the visitor's browser.
export default async function handler(request, response) {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  const name = request.query?.name;
  if (!key || !name || !/^places\/[^/]+\/photos\/[^/]+$/.test(name)) {
    return response.status(400).end();
  }
  const upstream = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=900&key=${key}`);
  if (!upstream.ok) return response.status(upstream.status).end();
  response.setHeader('Content-Type', upstream.headers.get('content-type') || 'image/jpeg');
  response.setHeader('Cache-Control', 'public, max-age=3600');
  return response.status(200).send(Buffer.from(await upstream.arrayBuffer()));
}
