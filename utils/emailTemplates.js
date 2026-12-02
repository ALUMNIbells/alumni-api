
export const emailVerificationTemplate = (fullName, code) => {
    return `
        <!DOCTYPE html>
        <html lang="en" style="margin: 0; padding: 0;">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Email Verification Code</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f5f8ff;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            "
        >
            <table
            width="100%"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background-color: #f5f8ff; padding: 40px 0;"
            >
            <tr>
                <td align="center">
                <table
                    width="480"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    "
                >
                    <!-- Header -->
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #0a66c2;
                        color: #ffffff;
                        padding: 24px 0;
                        font-size: 22px;
                        font-weight: bold;
                        letter-spacing: 0.5px;
                        "
                    >
                        Verify Your Email
                    </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                    <td style="padding: 32px 24px; color: #333333;">
                        <p style="font-size: 16px; margin: 0 0 12px;">
                        Hello ${fullName},
                        </p>
                        <p style="font-size: 16px; margin: 0 0 24px;">
                        Please use the following verification code to complete your sign-up process:
                        </p>

                        <!-- Verification Code Box -->
                        <div
                        style="
                            text-align: center;
                            background-color: #f0f6ff;
                            border: 2px dashed #0a66c2;
                            color: #0a66c2;
                            font-size: 28px;
                            font-weight: bold;
                            letter-spacing: 6px;
                            padding: 16px 0;
                            border-radius: 8px;
                            margin: 0 auto 24px;
                        "
                        >
                            ${code}
                        </div>

                        <p style="font-size: 15px; margin: 0 0 12px; color: #555;">
                        This code will expire in <strong>5 minutes</strong>. If you didn’t request this, you can safely ignore this email.
                        </p>
                    </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #f5f8ff;
                        padding: 20px;
                        font-size: 13px;
                        color: #777;
                        "
                    >
                        &copy; ${new Date().getFullYear()} BELLSTECH ALUMNI. All rights reserved.
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
        </body>
        </html>

    `
}

export const passwordResetTemplate = ( code) => {
    return `
        <!DOCTYPE html>
        <html lang="en" style="margin: 0; padding: 0;">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Password Reset</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f5f8ff;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            "
        >
            <table
            width="100%"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background-color: #f5f8ff; padding: 40px 0;"
            >
            <tr>
                <td align="center">
                <table
                    width="480"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    "
                >
                    <!-- Header -->
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #0a66c2;
                        color: #ffffff;
                        padding: 24px 0;
                        font-size: 22px;
                        font-weight: bold;
                        letter-spacing: 0.5px;
                        "
                    >
                        Password Reset Request
                    </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                    <td style="padding: 32px 24px; color: #333333;">
                        <p style="font-size: 16px; margin: 0 0 12px;">
                        Hello,
                        </p>
                        <p style="font-size: 16px; margin: 0 0 24px;">
                        Please use the following  code to reset your password:
                        </p>

                        <!-- Verification Code Box -->
                        <div
                        style="
                            text-align: center;
                            background-color: #f0f6ff;
                            border: 2px dashed #0a66c2;
                            color: #0a66c2;
                            font-size: 28px;
                            font-weight: bold;
                            letter-spacing: 6px;
                            padding: 16px 0;
                            border-radius: 8px;
                            margin: 0 auto 24px;
                        "
                        >
                            ${code}
                        </div>

                        <p style="font-size: 15px; margin: 0 0 12px; color: #555;">
                        This code will expire in <strong>5 minutes</strong>. If you didn’t request this, you can safely ignore this email.
                        </p>
                    </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #f5f8ff;
                        padding: 20px;
                        font-size: 13px;
                        color: #777;
                        "
                    >
                        &copy; ${new Date().getFullYear()} BELLSTECH ALUMNI. All rights reserved.
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
        </body>
        </html>

    `
}

export const welcomeEmailTemplate = (fullName, temporaryPassword) => {
    return `
        <!DOCTYPE html>
        <html lang="en" style="margin: 0; padding: 0;">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Welcome to Bells University Alumni Community</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f5f8ff;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            color: #333;
            "
        >
            <table
            width="100%"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background-color: #f5f8ff; padding: 40px 0;"
            >
            <tr>
                <td align="center">
                <table
                    width="520"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    "
                >
                    <!-- Header -->
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #0a66c2;
                        color: #ffffff;
                        padding: 32px 20px;
                        "
                    >
                        <h1 style="margin: 0; font-size: 26px; font-weight: 700;">
                        🎉 Congratulations, Bells University Graduate! 🎓
                        </h1>
                    </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                    <td style="padding: 32px 24px;">
                        <p style="font-size: 16px; line-height: 1.6; margin-top: 0;">
                        We are thrilled to welcome you to the
                        <strong>Bells University Alumni Community</strong> — a network
                        of achievers, innovators, and changemakers making impact around
                        the world.
                        </p>

                        <p style="font-size: 16px; line-height: 1.6;">
                        As a proud Alumnus of Bells University, you now have lifelong
                        access to <strong>exclusive alumni resources</strong>,
                        networking opportunities, and community benefits designed to
                        help you stay connected and continue to grow.
                        </p>

                        <div
                        style="
                            background-color: #f0f6ff;
                            border-left: 4px solid #0a66c2;
                            padding: 16px 20px;
                            border-radius: 6px;
                            margin: 24px 0;
                        "
                        >
                        <p style="margin: 0 0 12px; font-size: 15px;">
                            Your Alumni Member Account has been created using the email address you used for your payment.
                        </p>
                        <p style="margin: 0 0 8px; font-size: 15px;"><strong>Temporary password:</strong></p>
                        <p style="margin: 0; padding: 12px 16px; background:#fff; border:1px dashed #0a66c2; border-radius:4px; font-family:monospace; font-size:18px; word-break:break-all;">${escapeHtml(temporaryPassword)}</p>
                        </div>

                        <div style="text-align: center; margin: 30px 0;">
                        <a
                            href="https://www.bellsuniversityalumni.com/login"
                            style="
                            background-color: #0a66c2;
                            color: #ffffff;
                            padding: 14px 28px;
                            border-radius: 6px;
                            text-decoration: none;
                            font-weight: 600;
                            display: inline-block;
                            "
                            >Sign in to Alumni Portal</a
                        >
                        </div>

                        <p
                        style="
                            font-size: 15px;
                            line-height: 1.6;
                            color: #555;
                            text-align: center;
                        "
                        >
                        For your security, sign in and reset this temporary password using the Forgot Password option. Do not share your password.<br /><br />Stay connected. Grow together.<br />
                        <strong>Bells University Alumni Association</strong>
                        </p>
                    </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #f5f8ff;
                        padding: 20px;
                        font-size: 13px;
                        color: #777;
                        "
                    >
                        &copy; ${new Date().getFullYear()} Bells University Alumni Association. All rights
                        reserved.
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
        </body>
        </html>

    `
}

const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

export const broadcastEmailTemplate = (title, body, fullName = "", imageUrl = null) => `
<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:36px 12px;background:#f2f5fa;font-family:Arial,Helvetica,sans-serif;color:#26364a">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td align="center">
<table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 8px 28px rgba(21,48,81,.08)">
<tr><td style="background:#103b68;padding:22px 32px;border-bottom:4px solid #d5ae63"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td style="color:#fff;font-size:18px;font-weight:bold;letter-spacing:.2px">BELLS UNIVERSITY<br><span style="font-size:12px;font-weight:normal;letter-spacing:1.4px;color:#dbe8f5">ALUMNI ASSOCIATION</span></td></tr></table></td></tr>
${imageUrl ? `<tr><td style="padding:0;background:#eaf0f7"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(title)}" width="640" style="display:block;width:100%;max-width:640px;height:auto;border:0;line-height:100%"></td></tr>` : ""}
<tr><td style="padding:36px 40px 40px"><div style="font-size:11px;font-weight:bold;letter-spacing:1.5px;color:#a47a31;text-transform:uppercase;margin-bottom:12px">Alumni Association Update</div><h1 style="margin:0 0 22px;font-size:30px;line-height:1.25;color:#163b61;font-weight:700">${escapeHtml(title)}</h1>${fullName ? `<p style="margin:0 0 18px;font-size:16px;line-height:1.6">Hello ${escapeHtml(fullName)},</p>` : ""}<div style="font-size:16px;line-height:1.8;color:#46576a;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(body)}</div></td></tr>
<tr><td style="background:#f6f8fb;border-top:1px solid #e7edf4;padding:22px 32px;color:#69798b;font-size:13px;line-height:1.6">Stay connected. Grow together.<br><strong style="color:#294967">Bells University Alumni Association</strong><br>&copy; ${new Date().getFullYear()} All rights reserved.</td></tr>
</table></td></tr></table></body></html>`;

export const connectionRequestTemplate = ({
    recipientName,
    requesterName,
    requesterCollege,
    requesterCourse,
    requesterOccupation,
}) => {
    return `
        <!DOCTYPE html>
        <html lang="en" style="margin: 0; padding: 0;">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>New Alumni Connection Request</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f5f8ff;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            color: #333;
            "
        >
            <table
            width="100%"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background-color: #f5f8ff; padding: 40px 0;"
            >
            <tr>
                <td align="center">
                <table
                    width="520"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    "
                >
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #0a66c2;
                        color: #ffffff;
                        padding: 24px 0;
                        font-size: 22px;
                        font-weight: bold;
                        letter-spacing: 0.5px;
                        "
                    >
                        New Connection Request
                    </td>
                    </tr>

                    <tr>
                    <td style="padding: 32px 24px; color: #333333;">
                        <p style="font-size: 16px; margin: 0 0 16px;">
                        Hello ${recipientName},
                        </p>
                        <p style="font-size: 16px; margin: 0 0 20px; line-height: 1.6;">
                        <strong>${requesterName}</strong> wants to connect with you on the Bells University Alumni platform.
                        </p>

                        <div
                        style="
                            background-color: #f0f6ff;
                            border-left: 4px solid #0a66c2;
                            border-radius: 6px;
                            padding: 16px 18px;
                            font-size: 15px;
                            line-height: 1.7;
                        "
                        >
                            <div><strong>College:</strong> ${requesterCollege || "Not provided"}</div>
                            <div><strong>Course:</strong> ${requesterCourse || "Not provided"}</div>
                            <div><strong>Occupation:</strong> ${requesterOccupation || "Not provided"}</div>
                        </div>

                        <p style="font-size: 15px; margin: 24px 0 0; color: #555; line-height: 1.6;">
                        Sign in to your alumni account to review and accept the request.
                        </p>
                        <a
                            href="https://www.bellsuniversityalumni.com/network"
                            style="
                            background-color: #0a66c2;
                            color: #ffffff;
                            padding: 14px 28px;
                            border-radius: 6px;
                            text-decoration: none;
                            font-weight: 600;
                            display: inline-block;
                            "
                        >
                        View Connection
                        </a
                        
                    </td>
                    </tr>

                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #f5f8ff;
                        padding: 20px;
                        font-size: 13px;
                        color: #777;
                        "
                    >
                        &copy; ${new Date().getFullYear()} Bells University Alumni Association. All rights reserved.
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
        </body>
        </html>
    `
}

export const inquiryNotificationTemplate = ({ name, phone, email, message, submittedAt }) => {
    const formattedDate = submittedAt ? new Date(submittedAt).toLocaleString() : new Date().toLocaleString();

    return `
        <!DOCTYPE html>
        <html lang="en" style="margin: 0; padding: 0;">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>New Inquiry Notification</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f5f8ff;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            color: #333;
            "
        >
            <table
            width="100%"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background-color: #f5f8ff; padding: 40px 0;"
            >
            <tr>
                <td align="center">
                <table
                    width="520"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    "
                >
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #0a66c2;
                        color: #ffffff;
                        padding: 24px 0;
                        font-size: 22px;
                        font-weight: bold;
                        letter-spacing: 0.5px;
                        "
                    >
                        New Alumni Inquiry
                    </td>
                    </tr>

                    <tr>
                    <td style="padding: 32px 24px; color: #333333;">
                        <p style="font-size: 16px; margin: 0 0 16px;">
                        A new inquiry was submitted on the alumni platform.
                        </p>

                        <table width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size: 15px;">
                        <tr>
                            <td style="padding: 6px 0;"><strong>Name:</strong></td>
                            <td style="padding: 6px 0;">${name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px 0;"><strong>Email:</strong></td>
                            <td style="padding: 6px 0;">${email}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px 0;"><strong>Phone:</strong></td>
                            <td style="padding: 6px 0;">${phone}</td>
                        </tr>
                        <tr>
                            <td style="padding: 6px 0;"><strong>Submitted:</strong></td>
                            <td style="padding: 6px 0;">${formattedDate}</td>
                        </tr>
                        </table>

                        <div
                        style="
                            margin-top: 18px;
                            background-color: #f0f6ff;
                            border-left: 4px solid #0a66c2;
                            border-radius: 6px;
                            padding: 14px 16px;
                            font-size: 15px;
                            line-height: 1.6;
                            
                        "
                        >
                            ${message}
                        </div>
                    </td>
                    </tr>

                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #f5f8ff;
                        padding: 20px;
                        font-size: 13px;
                        color: #777;
                        "
                    >
                        &copy; ${new Date().getFullYear()} BELLSTECH ALUMNI. All rights reserved.
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
        </body>
        </html>
    `
}
export const inquiryResponseTemplate = ({ name, phone, email, message }) => {
    const formattedDate = new Date().toLocaleString();

    return `
        <!DOCTYPE html>
        <html lang="en" style="margin: 0; padding: 0;">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Inquiry Response Notification</title>
        </head>
        <body
            style="
            margin: 0;
            padding: 0;
            background-color: #f5f8ff;
            font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
            color: #333;
            "
        >
            <table
            width="100%"
            cellspacing="0"
            cellpadding="0"
            border="0"
            style="background-color: #f5f8ff; padding: 40px 0;"
            >
            <tr>
                <td align="center">
                <table
                    width="520"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                    background-color: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    overflow: hidden;
                    "
                >
                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #0a66c2;
                        color: #ffffff;
                        padding: 24px 0;
                        font-size: 22px;
                        font-weight: bold;
                        letter-spacing: 0.5px;
                        "
                    >
                        Inquiry Response Notification
                    </td>
                    </tr>

                    <tr>
                    <td style="padding: 32px 24px; color: #333333;">
                        <p style="font-size: 16px; margin: 0 0 16px;">
                            Hello ${name}, An Admin has provided a response to your inquiry.
                        </p>

                        <div
                        style="
                            margin-top: 18px;
                            background-color: #f0f6ff;
                            border-left: 4px solid #0a66c2;
                            border-radius: 6px;
                            padding: 14px 16px;
                            font-size: 15px;
                            line-height: 1.6;
                            white-space: pre-wrap;
                        "
                        >
                            ${message}
                        </div>
                    </td>
                    </tr>


                    <p style="font-size: 16px; margin: 0 0 16px;">
                      Thank you for reaching out to us.
                    </p>

                    <tr>
                    <td
                        align="center"
                        style="
                        background-color: #f5f8ff;
                        padding: 20px;
                        font-size: 13px;
                        color: #777;
                        "
                    >
                        &copy; ${new Date().getFullYear()} BELLSTECH ALUMNI. All rights reserved.
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
        </body>
        </html>
    `
}
