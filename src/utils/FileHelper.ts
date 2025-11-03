import XLSX from 'assets/file-extention/xls.svg';
import DOCX from 'assets/file-extention/doc.svg';
import IMG from 'assets/file-extention/img.svg';
import PDF from 'assets/file-extention/pdf.svg';
export const createImageJson = (
  id: string,
  url: string,
  name: string,
  extension?: string,
  typeUpload?: string,
  status = 'done',
  percent = 100,
) => {
  return {
    uid: id,
    url,
    name,
    extension,
    typeUpload,
    status,
    percent,
  };
};

export const getFileExtension = (filename: string) => {
  const extension = filename?.split('.').pop();
  return extension?.toLowerCase();
};

export const getExtensionFileIcon = (fileName: string) => {
  const extension = getFileExtension(fileName);
  switch (extension) {
    case 'png':
      return IMG.src;
    case 'jpg':
      return IMG.src;
    case 'jpeg':
      return IMG.src;
    case 'xlsx':
      return XLSX.src;
    case 'docx':
      return DOCX.src;
    case 'xls':
      return XLSX.src;
    case 'pdf':
      return PDF.src;
    default:
      return '';
  }
};

const base64ToBlob = (base64String: string): Blob => {
  const [metadata, base64Data] = base64String.split(',');
  const mimeType = metadata.match(/:(.*?);/)?.[1] || 'image/png';
  const binaryString = atob(base64Data);
  const byteNumbers = new Uint8Array(binaryString.length);

  for (let i = 0; i < binaryString.length; i++) {
    byteNumbers[i] = binaryString.charCodeAt(i);
  }

  return new Blob([byteNumbers], { type: mimeType });
};

export const base64ToFile = (
  base64String: string,
  fileName: string = 'upload_file.png',
): File => {
  const blob = base64ToBlob(base64String);
  return new File([blob], fileName, { type: blob.type });
};
