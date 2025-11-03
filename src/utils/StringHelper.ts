export const getShortUrlFromUrl = (urls: string[]): string[] | null => {
  // Define the regex pattern to match the desired URL format
  const regex = /\/task\/\d{4}\/\d{2}\/\d{2}\/[\w-]+\.(png|jpeg|jpg)/;

  // Array to store matched URLs
  const matches: string[] = [];

  // Iterate through each URL and check if it matches the regex pattern
  urls?.forEach((url) => {
    const match = url.match(regex);
    if (match) {
      matches.push(match[0]); // Push the matched URL into the matches array
    }
  });
  // Return the array of matched URLs, or null if no matches were found
  return matches.length > 0 ? matches : null;
};

export const getUrlFromEditorHtml = (html: string): string[] | null => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Select all img elements and extract their src attributes into an array
  const urls: string[] = Array.from(doc.querySelectorAll('img'))
    .map((img) => img.getAttribute('src'))
    .filter(Boolean) as string[];
  return urls;
};
