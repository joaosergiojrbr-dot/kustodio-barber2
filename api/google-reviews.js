// Vercel serverless function. Configure GOOGLE_MAPS_API_KEY in the project settings.
// Enable "Places API (New)" and restrict the key to this site's server environment.
const query = 'Kustodio Barber, Porto, Portugal';

export default async function handler(request, response) {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return response.status(503).json({ error: 'Google Maps API ainda não configurada.' });

  try {
    const search = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.googleMapsUri'
      },
      body: JSON.stringify({ textQuery: query, languageCode: 'pt-PT' })
    });
    const found = await search.json();
    const place = found.places?.[0];
    if (!search.ok || !place) throw new Error('Local não encontrado no Google Maps.');

    const details = await fetch(`https://places.googleapis.com/v1/places/${place.id}`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews,photos,googleMapsUri'
      }
    });
    const data = await details.json();
    if (!details.ok) throw new Error(data.error?.message || 'Não foi possível obter os dados do Google.');

    const photos = (data.photos || []).slice(0, 6).map((photo) => ({
      url: `/api/google-photo?name=${encodeURIComponent(photo.name)}`,
      author: photo.authorAttributions?.[0]?.displayName || 'Google Maps',
      authorUrl: photo.authorAttributions?.[0]?.uri || data.googleMapsUri
    }));
    const reviews = (data.reviews || []).map((review) => ({
      name: review.authorAttribution?.displayName || 'Cliente Google',
      photo: review.authorAttribution?.photoUri || '',
      rating: review.rating,
      text: review.text?.text || '',
      when: review.relativePublishTimeDescription || '',
      url: review.googleMapsUri || data.googleMapsUri
    }));

    response.setHeader('Cache-Control', 'no-store');
    return response.status(200).json({
      name: data.displayName?.text || 'Kustodio Barber', rating: data.rating,
      total: data.userRatingCount, mapsUrl: data.googleMapsUri, reviews, photos
    });
  } catch (error) {
    return response.status(502).json({ error: error.message });
  }
}
