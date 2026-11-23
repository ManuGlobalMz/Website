/// <reference path="../pb_data/types.d.ts" />

// Emails every new contact-form enquiry to the agency inbox.
//
// Delivery goes through PocketBase's mailer:
// - On Hostinger Horizons hosting, builder-mailer.pb.js sends it with the platform's mail service (no setup).
// - Anywhere else, turn on SMTP in the PocketBase dashboard (Settings → Mail settings), e.g. Hostinger Email:
//   host smtp.hostinger.com, port 465, TLS, username = the mailbox address, password = that mailbox's password.
//
// The enquiry is always saved first; a failed email is logged and never loses the submission.
// Set NOTIFY_EMAIL to send to a different inbox.

onRecordAfterCreateSuccess((e) => {
    e.next()

    const to = $os.getenv("NOTIFY_EMAIL") || "info@manuglobal.digital"
    const record = e.record
    const escape = (value) => String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")

    const name = record.getString("name")
    const email = record.getString("email")
    const rows = [
        ["Name", name],
        ["Email", email],
        ["Organisation", record.getString("business")],
        ["Based in", record.getString("market")],
        ["Needs", record.getString("service")],
    ]

    const html = `
        <h2 style="font-family:sans-serif">New enquiry from the website</h2>
        <table style="font-family:sans-serif;border-collapse:collapse">
            ${rows.map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#6a6f72">${label}</td><td style="padding:4px 0"><strong>${escape(value)}</strong></td></tr>`).join("")}
        </table>
        <p style="font-family:sans-serif;color:#6a6f72;margin-top:20px">Message</p>
        <p style="font-family:sans-serif;white-space:pre-wrap">${escape(record.getString("message"))}</p>
        <p style="font-family:sans-serif;color:#6a6f72;margin-top:20px">Reply to this person at <a href="mailto:${escape(email)}">${escape(email)}</a>.</p>
    `

    try {
        const settings = e.app.settings()
        const message = new MailerMessage({
            from: {
                address: settings.meta.senderAddress || to,
                name: settings.meta.senderName || "Website enquiries",
            },
            to: [{ address: to }],
            subject: `New website enquiry from ${name}`.slice(0, 150),
            html: html,
            headers: email ? { "Reply-To": email } : {},
        })

        e.app.newMailClient().send(message)
    } catch (err) {
        e.app.logger().error("inquiry-notify: email not sent; the enquiry is saved", "record", record.id, "to", to, "error", String(err))
    }
}, "inquiries")
