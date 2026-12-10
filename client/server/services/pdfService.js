import pdf from "pdf-parse-fork";

export const extractPdfText = async (fileBuffer) => {
  const data = await pdf(fileBuffer);

  return {
    text: data.text.trim(),
    pages: data.numpages
  };
};