import { jsPDF } from "jspdf";

export interface ComplaintFormData {
  templateId: string;
  complainantName: string;
  complainantPhone: string;
  complainantAddress: string;
  districtState: string;
  recipientTitle: string;
  oppositeParty: string;
  incidentDate: string;
  incidentLocation: string;
  subject: string;
  facts: string;
  evidence: string;
  relief: string;
}

export function containsNonLatinScript(data: ComplaintFormData): boolean {
  const combined = Object.values(data).join(" ");
  return /[^\u0000-\u024F]/.test(combined);
}

export function formatTodayDate(): string {
  const now = new Date();
  return now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function buildComplaintLetterText(data: ComplaintFormData): string {
  const today = formatTodayDate();
  const lines: string[] = [];

  lines.push(`Date: ${today}`);
  if (data.districtState.trim()) {
    lines.push(`Place: ${data.districtState.trim()}`);
  }
  lines.push("");
  lines.push("To,");
  lines.push(data.recipientTitle.trim() || "The Concerned Authority");
  if (data.districtState.trim()) {
    lines.push(data.districtState.trim());
  }
  lines.push("");
  lines.push(`Subject: ${data.subject.trim() || "Formal Complaint / Representation"}`);
  lines.push("");
  lines.push("Respected Sir / Madam,");
  lines.push("");
  lines.push(
    `I, ${data.complainantName.trim() || "[Your Full Name]"}, residing at ${
      data.complainantAddress.trim() || "[Your Address]"
    }, hereby submit this formal complaint for your kind consideration and urgent action.`
  );
  lines.push("");

  const metaItems: string[] = [];
  if (data.incidentDate.trim()) metaItems.push(`Date of Incident: ${data.incidentDate.trim()}`);
  if (data.incidentLocation.trim()) metaItems.push(`Place / Platform: ${data.incidentLocation.trim()}`);
  if (data.oppositeParty.trim()) metaItems.push(`Opposite Party: ${data.oppositeParty.trim()}`);

  if (metaItems.length > 0) {
    lines.push("Incident Details:");
    for (const item of metaItems) {
      lines.push(`- ${item}`);
    }
    lines.push("");
  }

  lines.push("Facts of the Matter:");
  lines.push(data.facts.trim() || "[Describe the sequence of events clearly.]");
  lines.push("");

  if (data.evidence.trim()) {
    lines.push("Supporting Evidence / Enclosures:");
    lines.push(data.evidence.trim());
    lines.push("");
  }

  lines.push("Prayer / Relief Requested:");
  lines.push(
    data.relief.trim() ||
      "Kindly look into this matter at the earliest and take necessary legal action."
  );
  lines.push("");
  lines.push(
    "I declare that the facts stated above are true and correct to the best of my knowledge and belief."
  );
  lines.push("");
  lines.push("Yours faithfully,");
  lines.push("");
  lines.push(data.complainantName.trim() || "[Your Full Name]");
  if (data.complainantPhone.trim()) {
    lines.push(`Phone: ${data.complainantPhone.trim()}`);
  }
  if (data.complainantAddress.trim()) {
    lines.push(`Address: ${data.complainantAddress.trim()}`);
  }

  return lines.join("\n");
}

export function downloadComplaintPdf(data: ComplaintFormData): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;
  let y = 22;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 20) {
      doc.addPage();
      y = 22;
    }
  };

  // Document header bar
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  doc.setTextColor(24, 33, 43);
  doc.text("FORMAL COMPLAINT / REPRESENTATION", pageWidth / 2, y, { align: "center" });
  y += 5;

  doc.setDrawColor(55, 48, 163);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 9;

  // Body text
  doc.setFont("times", "normal");
  doc.setFontSize(11);
  doc.setTextColor(30, 30, 30);

  const paragraphs = buildComplaintLetterText(data).split("\n");
  for (const rawLine of paragraphs) {
    if (!rawLine.trim()) {
      y += 4;
      continue;
    }

    const isBoldHeading =
      rawLine.startsWith("Subject:") ||
      rawLine === "Incident Details:" ||
      rawLine === "Facts of the Matter:" ||
      rawLine === "Supporting Evidence / Enclosures:" ||
      rawLine === "Prayer / Relief Requested:";

    doc.setFont("times", isBoldHeading ? "bold" : "normal");
    const wrapped = doc.splitTextToSize(rawLine, maxWidth) as string[];
    ensureSpace(wrapped.length * 5.6 + 2);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 5.6;
  }

  // Footer note on last page
  doc.setFont("times", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(110, 110, 110);
  doc.text(
    "Drafted using Nyaya-Sathi (General legal awareness tool. Verify details before submission.)",
    margin,
    pageHeight - 10
  );

  const slug = (data.templateId || "complaint").replace(/[^a-z0-9-]+/gi, "-").toLowerCase();
  const dateStamp = new Date().toISOString().slice(0, 10);
  doc.save(`nyaya-sathi-${slug}-${dateStamp}.pdf`);
}
