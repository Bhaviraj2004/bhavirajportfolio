export function getOwnerEmailTemplate(name: string, email: string, message: string) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>New Contact Request</title>
        <style>
          body { font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px; }
          .container { background-color: #ffffff; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
          h2 { color: #333; margin-top: 0; }
          .detail { margin-bottom: 15px; }
          .label { font-weight: bold; color: #555; }
          .message { background-color: #f4f4f4; padding: 15px; border-radius: 6px; margin-top: 20px; white-space: pre-wrap; }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>New Message from Portfolio</h2>
          <div class="detail"><span class="label">Name:</span> ${name}</div>
          <div class="detail"><span class="label">Email:</span> ${email}</div>
          <div class="label">Message:</div>
          <div class="message">${message}</div>
        </div>
      </body>
    </html>
  `;
}
