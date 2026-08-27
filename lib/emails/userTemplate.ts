export function getUserEmailTemplate(name: string, email: string, message: string) {
  const brandColor = "#00684a";
  const yourName = "Bhaviraj Chundawat";
  const websiteUrl = "https://bhavirajportfolio.vercel.app";

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Thanks for Reaching Out!</title>
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
            margin: 0; 
            padding: 0; 
            color: #333333;
            background-color: #ffffff;
          }
          .container { 
            max-width: 600px; 
            margin: 0 auto; 
          }
          .header { 
            display: table;
            width: 100%;
            padding: 20px 30px; 
            border-bottom: 1px solid #f0f0f0;
          }
          .header-left {
            display: table-cell;
            text-align: left;
            font-size: 20px;
            font-weight: 800;
            color: ${brandColor};
          }
          .header-right {
            display: table-cell;
            text-align: right;
          }
          .header-right a {
            color: ${brandColor};
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
          }
          .content { 
            padding: 30px; 
          }
          .icon-wrapper {
            margin-bottom: 20px;
          }
          .icon {
            background-color: #e8f4ec;
            border-radius: 8px;
            padding: 8px 12px;
            font-size: 20px;
            display: inline-block;
          }
          h1 { 
            color: #111111; 
            font-size: 26px; 
            margin-top: 0;
            margin-bottom: 15px;
          }
          p { 
            line-height: 1.6; 
            color: #444444; 
            font-size: 15px;
            margin-bottom: 25px;
          }
          .card { 
            background-color: #f9fafb; 
            border: 1px solid #eeeeee;
            border-radius: 8px; 
            padding: 25px; 
            margin-bottom: 30px;
          }
          .field {
            margin-bottom: 20px;
          }
          .field:last-child {
            margin-bottom: 0;
          }
          .label { 
            font-size: 12px;
            font-weight: 700; 
            color: #6b7280; 
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
          }
          .value { 
            font-size: 15px;
            color: #111111;
            white-space: pre-wrap;
          }
          .btn { 
            display: inline-block; 
            background-color: ${brandColor}; 
            color: #ffffff; 
            text-decoration: none; 
            padding: 14px 28px; 
            border-radius: 6px; 
            font-weight: 600; 
            font-size: 15px;
          }
          .footer { 
            background-color: #f4f6f8; 
            padding: 30px; 
            text-align: center; 
          }
          .footer-name {
            font-weight: 700;
            color: #111111;
            font-size: 14px;
            margin-bottom: 15px;
          }
          .footer-links {
            margin-bottom: 15px;
          }
          .footer-links a {
            color: #6b7280;
            text-decoration: none;
            font-size: 13px;
            margin: 0 10px;
          }
          .footer-links a:hover {
            text-decoration: underline;
          }
          .copyright {
            color: #6b7280;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="header-left">
              ${yourName}
            </div>
            <div class="header-right">
              <a href="${websiteUrl}">Visit Website</a>
            </div>
          </div>
          
          <div class="content">
            <div class="icon-wrapper">
              <span class="icon">✔️</span>
            </div>
            
            <h1>Thanks for Reaching Out!</h1>
            <p>I've received your message and I'll get back to you as soon as possible.</p>
            
            <div class="card">
              <div class="field">
                <div class="label">Name</div>
                <div class="value">${name}</div>
              </div>
              <div class="field">
                <div class="label">Email</div>
                <div class="value">${email}</div>
              </div>
              <div class="field">
                <div class="label">Message</div>
                <div class="value">${message}</div>
              </div>
            </div>
            
            <p>I've received your inquiry and will personally review it soon.</p>
            
            <a href="${websiteUrl}" class="btn" style="color: #ffffff;">Visit My Website</a>
          </div>
          
          <div class="footer">
            <div class="footer-name">${yourName}</div>
            <div class="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#contact">Contact Support</a>
            </div>
            <div class="copyright">
              © ${new Date().getFullYear()} ${yourName}. All rights reserved.
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}
