import { generateNanoId } from "../utils/helper";

export const createShortUrlService = (url) =>{
    const shortUrl = generateNanoId(7)
    const newUrl = new ShortUrl({
    full_url: url,
    short_url: shortId,
  });
  newUrl.save();
  return shortUrl ;
}