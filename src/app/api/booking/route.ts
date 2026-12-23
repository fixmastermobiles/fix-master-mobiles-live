import { Resend } from "resend";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = "FixMaster <info@fixmastermobiles.com>";
const ADMIN_EMAIL = "info@fixmastermobiles.com";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      customerName,
      mobileNumber,
      emailAddress,
      selectedBrand,
      selectedModel,
    } = body;

    if (
      !customerName ||
      !mobileNumber ||
      !emailAddress ||
      !selectedBrand ||
      !selectedModel
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(customerName);
    const safePhone = escapeHtml(mobileNumber);
    const safeEmail = escapeHtml(emailAddress);
    const safeBrand = escapeHtml(selectedBrand);
    const safeModel = escapeHtml(selectedModel);

    // 1. EMAIL TO CUSTOMER
    const customerEmail = await resend.emails.send({
      from: FROM_EMAIL,
      to: String(emailAddress).trim(),
      replyTo: ADMIN_EMAIL,
      subject: "Appointment Confirmed - FixMaster Mobiles",
      html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:30px;background:#f5f3ff;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;border-radius:20px;overflow:hidden;">
          <tr>
            <td align="center" style="padding:35px 20px 15px;">
              <img src="https://fixmastermobiles.com/logo.png" alt="FixMaster Mobiles" width="180" style="display:block;" />
            </td>
          </tr>
          <tr>
            <td align="center">
              <div style="width:90px;height:90px;background:#7c3aed;border-radius:50%;line-height:90px;font-size:42px;color:#ffffff;text-align:center;margin:auto;">✓</div>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:25px 30px 15px;">
              <h1 style="margin:0;font-size:40px;color:#2e1065;font-weight:700;">Appointment Confirmed!</h1>
              <p style="margin:20px 0 0;color:#4b5563;font-size:16px;line-height:28px;">Hello <strong>${safeName}</strong>,</p>
              <p style="margin:10px 0 0;color:#4b5563;font-size:16px;line-height:28px;">
                Your appointment has been successfully confirmed. Our team will contact you soon.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:0 30px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#faf7ff;border:1px solid #e9ddff;border-radius:16px;">
                <tr>
                  <td colspan="2" style="padding:22px;text-align:center;font-size:24px;font-weight:700;color:#5b21b6;border-bottom:1px solid #e9ddff;">Appointment Details</td>
                </tr>
                <tr>
                  <td style="padding:18px 24px;font-weight:600;color:#6b7280;border-bottom:1px solid #e9ddff;">Brand</td>
                  <td style="padding:18px 24px;color:#111827;border-bottom:1px solid #e9ddff;">${safeBrand}</td>
                </tr>
                <tr>
                  <td style="padding:18px 24px;font-weight:600;color:#6b7280;border-bottom:1px solid #e9ddff;">Model</td>
                  <td style="padding:18px 24px;color:#111827;border-bottom:1px solid #e9ddff;">${safeModel}</td>
                </tr>
                <tr>
                  <td style="padding:18px 24px;font-weight:600;color:#6b7280;border-bottom:1px solid #e9ddff;">Phone</td>
                  <td style="padding:18px 24px;color:#111827;border-bottom:1px solid #e9ddff;">${safePhone}</td>
                </tr>
                <tr>
                  <td style="padding:18px 24px;font-weight:600;color:#6b7280;">Email</td>
                  <td style="padding:18px 24px;color:#111827;">${safeEmail}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:0 30px 25px;">
              <p style="margin:0;color:#374151;font-size:16px;line-height:28px;">
                Thank you for choosing <strong>FixMaster Mobiles</strong>.
              </p>
            </td>
          </tr>
          <tr>
            <td align="center" style="border-top:1px solid #ede9fe;padding:25px;">
              <h3 style="margin:0;color:#5b21b6;font-size:22px;">Need Help?</h3>
              <p style="margin-top:10px;color:#4b5563;font-size:15px;">Contact us at ${ADMIN_EMAIL}</p>
            </td>
          </tr>
          <tr>
            <td align="center" style="background:#5b21b6;color:#ffffff;padding:20px;font-size:14px;">
              We appreciate your trust in FixMaster Mobiles.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`,
    });

    if (customerEmail.error) {
      console.error("Failed to send booking confirmation email:", customerEmail.error);
      return NextResponse.json(
        { success: false, message: "We couldn't send your confirmation email. Please try again." },
        { status: 502 }
      );
    }

    // 2. EMAIL TO ADMIN
    const adminEmail = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      replyTo: String(emailAddress).trim(),
      subject: "New Appointment Booking",
      html: `
<div style="font-family:Arial,Helvetica,sans-serif;background:#f4f6f9;padding:20px;">
  <div style="max-width:650px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
    <div style="background:#5b21b6;padding:20px 30px;color:#ffffff;">
      <h2 style="margin:0;">New Appointment Received</h2>
      <p style="margin:8px 0 0;font-size:14px;">A new appointment request has been submitted.</p>
    </div>
    <div style="padding:25px 30px;">
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        <tr><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">Customer Name</td><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">${safeName}</td></tr>
        <tr><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">Phone Number</td><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">${safePhone}</td></tr>
        <tr><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">Email Address</td><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">${safeEmail}</td></tr>
        <tr><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">Device Brand</td><td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">${safeBrand}</td></tr>
        <tr><td style="padding:12px 0;font-weight:bold;color:#6b7280;">Device Model</td><td style="padding:12px 0;">${safeModel}</td></tr>
      </table>
    </div>
    <div style="background:#f9fafb;padding:15px;text-align:center;font-size:13px;color:#6b7280;border-top:1px solid #e5e7eb;">
      FixMaster Mobiles • New Appointment Notification
    </div>
  </div>
</div>
`,
    });

    if (adminEmail.error) {
      console.error("Failed to send booking notification email:", adminEmail.error);
      return NextResponse.json(
        { success: false, message: "Your booking was received, but we couldn't notify our team by email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, message: "Emails sent successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 });
  }
}