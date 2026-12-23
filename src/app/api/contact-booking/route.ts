import { Resend } from "resend";
import { NextResponse } from "next/server";

const resendApiKey = process.env.RESEND_API_KEY?.trim();
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const resendFrom =
  process.env.RESEND_FROM_EMAIL?.trim() || "onboarding@resend.dev";
const adminRecipient =
  process.env.ADMIN_EMAIL?.trim() || "info@fixmastermobiles.com";
const testRecipient =
  process.env.RESEND_TEST_RECIPIENT?.trim() || adminRecipient;

export async function POST(req: Request) {
  try {
    if (!resend) {
      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const body = await req.json();

    const {
      fullName,
      phoneNumber,
      email,
      brand,
      model,
      issue,
    } = body;

    // VALIDATION
    if (
      !fullName ||
      !phoneNumber ||
      !email ||
      !brand ||
      !model ||
      !issue
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required",
        },
        {
          status: 400,
        }
      );
    }

    // =========================
    // EMAIL TO CUSTOMER
    // =========================

    const customerEmail = await resend.emails.send({
      from: `FixMaster <${resendFrom}>`,
      to: resendFrom === "onboarding@resend.dev" ? testRecipient : email,
      subject: "Repair Request Received - FixMaster Mobiles",

     html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Repair Request Confirmation</title>
</head>

<body style="margin:0;padding:30px;background:#f5f3ff;font-family:Arial,Helvetica,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0" border="0"
          style="background:#ffffff;border-radius:20px;overflow:hidden;">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding:35px 20px 15px;">
              <img
                src="https://fixmastermobiles.com/logo.png"
                alt="FixMaster Mobiles"
                width="180"
                style="display:block;"
              />
            </td>
          </tr>

          <!-- Success Icon -->
          <tr>
            <td align="center">

              <div style="
                width:90px;
                height:90px;
                background:#7c3aed;
                border-radius:50%;
                line-height:90px;
                font-size:42px;
                color:#ffffff;
                text-align:center;
                margin:auto;
              ">
                ✓
              </div>

            </td>
          </tr>

          <!-- Heading -->
          <tr>
            <td align="center" style="padding:25px 30px 15px;">

              <h1 style="
                margin:0;
                font-size:40px;
                color:#2e1065;
                font-weight:700;
              ">
                Mobile Repair Confirmed!
              </h1>

              <p style="
                margin:20px 0 0;
                color:#4b5563;
                font-size:16px;
                line-height:28px;
              ">
                Hello <Strong>${fullName}</strong>,
              </p>

              <p style="
                margin:10px 0 0;
                color:#4b5563;
                font-size:16px;
                line-height:28px;
              ">
                We have successfully received your repair request.
                Our team will contact you soon.
              </p>

            </td>
          </tr>

          <!-- Details Card -->
          <tr>
            <td style="padding:0 30px 30px;">

              <table width="100%" cellpadding="0" cellspacing="0" border="0"
                style="
                  background:#faf7ff;
                  border:1px solid #e9ddff;
                  border-radius:16px;
                ">

                <tr>
                  <td colspan="2"
                    style="
                      padding:22px;
                      text-align:center;
                      font-size:24px;
                      font-weight:700;
                      color:#5b21b6;
                      border-bottom:1px solid #e9ddff;
                    ">
                    Repair Request Details
                  </td>
                </tr>

                <tr>
                  <td style="
                    padding:18px 24px;
                    font-weight:600;
                    color:#6b7280;
                    border-bottom:1px solid #e9ddff;
                  ">
                    Brand
                  </td>

                  <td style="
                    padding:18px 24px;
                    color:#111827;
                    border-bottom:1px solid #e9ddff;
                  ">
                    ${brand}
                  </td>
                </tr>

                <tr>
                  <td style="
                    padding:18px 24px;
                    font-weight:600;
                    color:#6b7280;
                    border-bottom:1px solid #e9ddff;
                  ">
                    Model
                  </td>

                  <td style="
                    padding:18px 24px;
                    color:#111827;
                    border-bottom:1px solid #e9ddff;
                  ">
                    ${model}
                  </td>
                </tr>

                <tr>
                  <td style="
                    padding:18px 24px;
                    font-weight:600;
                    color:#6b7280;
                  ">
                    Issue
                  </td>

                  <td style="
                    padding:18px 24px;
                    color:#111827;
                  ">
                    ${issue}
                  </td>
                </tr>

              </table>

            </td>
          </tr>

          <!-- Thank You -->
          <tr>
            <td align="center" style="padding:0 30px 25px;">

              <p style="
                margin:0;
                color:#374151;
                font-size:16px;
                line-height:28px;
              ">
                Thank you for choosing <Strong>FixMaster Mobiles</strong>.
              </p>

            </td>
          </tr>

          <!-- Help Section -->
          <tr>
            <td align="center"
              style="
                border-top:1px solid #ede9fe;
                padding:25px;
              ">

              <h3 style="
                margin:0;
                color:#5b21b6;
                font-size:22px;
              ">
                Need Help?
              </h3>

              <p style="
                margin-top:10px;
                color:#4b5563;
                font-size:15px;
              ">
                Contact us at info@fixmastermobiles.com
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center"
              style="
                background:#5b21b6;
                color:#ffffff;
                padding:20px;
                font-size:14px;
              ">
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
      console.error("Failed to send contact confirmation email:", customerEmail.error);
    }

    // =========================
    // EMAIL TO ADMIN
    // =========================

    const adminEmail = await resend.emails.send({
      from: `FixMaster <${resendFrom}>`,
      to: adminRecipient,
      subject: "New Repair Request",

     html: `
<div style="font-family:Arial,Helvetica,sans-serif;background:#f4f6f9;padding:20px;">

  <div style="
    max-width:650px;
    margin:auto;
    background:#ffffff;
    border-radius:12px;
    overflow:hidden;
    border:1px solid #e5e7eb;
  ">

    <div style="
      background:#5b21b6;
      padding:20px 30px;
      color:#ffffff;
    ">
      <h2 style="margin:0;">
        New Repair Request
      </h2>

      <p style="margin:8px 0 0;font-size:14px;">
        A new repair request has been submitted.
      </p>
    </div>

    <div style="padding:25px 30px;">

      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">

        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">
            Name
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
            ${fullName}
          </td>
        </tr>

        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">
            Phone
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
            ${phoneNumber}
          </td>
        </tr>

        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">
            Email
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
            ${email}
          </td>
        </tr>

        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">
            Brand
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
            ${brand}
          </td>
        </tr>

        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;font-weight:bold;color:#6b7280;">
            Model
          </td>
          <td style="padding:12px 0;border-bottom:1px solid #e5e7eb;">
            ${model}
          </td>
        </tr>

        <tr>
          <td style="padding:12px 0;font-weight:bold;color:#6b7280;vertical-align:top;">
            Issue
          </td>
          <td style="padding:12px 0;">
            ${issue}
          </td>
        </tr>

      </table>

    </div>

    <div style="
      background:#f9fafb;
      padding:15px;
      text-align:center;
      font-size:13px;
      color:#6b7280;
      border-top:1px solid #e5e7eb;
    ">
      FixMaster Mobiles • New Repair Request Notification
    </div>

  </div>

</div>
`,
    });

    if (adminEmail.error) {
      console.error("Failed to send contact notification email:", adminEmail.error);
      return NextResponse.json(
        {
          success: false,
          message: "Your request was received, but we couldn't notify our team by email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: customerEmail.error
        ? "Request received. The team notification was sent, but the confirmation email could not be sent."
        : "Emails sent successfully",
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}