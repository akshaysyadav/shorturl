import { createShortUrlService } from "../services/shortUrl.service.js";
import { generateNanoId } from "../utils/helper.js";

export const createShortUrl = async(req, res) => {
  const { url } = req.body;
  const shortId = await createShortUrlService(url)
  res.send(shortId);  
};

