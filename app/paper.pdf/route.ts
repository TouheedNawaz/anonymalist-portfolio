import { PAPER_PDF_BASE64 } from "@/lib/pdf/paper-data";
import { pdfResponse } from "@/lib/pdf/serve";

/** Original research paper PDF, served byte-for-byte at /paper.pdf */
export function GET(request: Request) {
  return pdfResponse(
    request,
    PAPER_PDF_BASE64,
    "Detection_of_GAN-Generated_Images_Using_ML_DL.pdf",
  );
}
