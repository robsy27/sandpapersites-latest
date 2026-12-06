import { site } from "@/content/site";

/**
 * "Save my details to your phone": a contact card (vCard) with the same
 * details as the printed business card. Tapping it on a phone offers to
 * add Tom to the address book.
 *
 * Only details already published on the site: name, title, business,
 * phone, email, website and town. No home address.
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Robinson;Tom;;;",
    "FN:Tom Robinson",
    `ORG:${site.name}`,
    "TITLE:Founder & Web Designer",
    `TEL;TYPE=WORK,VOICE:${site.phone}`,
    `EMAIL;TYPE=WORK,INTERNET:${site.email}`,
    `URL:${site.url}`,
    "ADR;TYPE=WORK:;;;Whitchurch;Shropshire;;United Kingdom",
    `NOTE:Websites for local businesses. Build, host, edit.`,
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="tom-robinson-sandpaper-sites.vcf"',
    },
  });
}
