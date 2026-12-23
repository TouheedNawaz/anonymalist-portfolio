import { RESUME_PDF_BASE64 } from "@/lib/pdf/resume-data";
import { pdfResponse } from "@/lib/pdf/serve";

/** Original resume PDF, served byte-for-byte at /resume.pdf */
export function GET(request: Request) {
  return pdfResponse(request, RESUME_PDF_BASE64, "Md_Touheed_Nawaz_CV.pdf");
}
