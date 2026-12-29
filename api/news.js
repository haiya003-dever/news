async function handler(req, res) {
  const API_KEY = process.env.VITE_APIKEY;
  const { category } = req.query;

  const response = await fetch(
    `https://gnews.io/api/v4/top-headlines?category=${category || "general"}&lang=ko&apikey=${API_KEY}`,
  );

  const data = await response.json();

  res.status(response.status).json(data);
}

export default handler;
