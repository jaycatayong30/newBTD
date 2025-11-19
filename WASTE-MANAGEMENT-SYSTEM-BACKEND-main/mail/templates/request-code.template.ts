export const requestCode = (code: string, to: string) => {
  return {
    from: `CEMD Support <cemdsupport@cemd.site>`,
    to,
    subject: "CEMD reset password",
    html: `
      <html>
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet" />
        </head>
        <body style="margin: 0; padding: 0; background-color: #1c4fd4; font-family: 'Poppins', Arial, sans-serif; color: #ffffff; text-align: center;">
          <div style="padding: 40px;">
            <h2 style="color: #ffffff; font-weight: 600;">Reset Your Password</h2>
            <p style="color: #ffffff; font-weight: 400;">Here is your reset code:</p>
            <h1 style="color: #ffffff; font-weight: 600;">${code}</h1>
            <p style="margin-top: 20px; font-size: 14px; color: #ffffff; font-weight: 400;">
              ⚠️ This code will expire in <strong>10 minutes</strong>.
            </p>
          </div>
        </body>
      </html>
    `,
  };
};


export const sendPassword = (data: any, to: string) => {
  return {
    from: `CEMD Support <cemdsupport@cemd.site>`,
    to,
    subject: "CEMD Login Credentials",
    html: `
      <html>
        <head>
          <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet" />
        </head>
        <body style="margin: 0; padding: 0; background-color: #1c4fd4; font-family: 'Poppins', Arial, sans-serif; color: #ffffff; text-align: center;">
          <div style="padding: 40px;">
            <h2 style="color: #ffffff; font-weight: 600;">Login Credentials</h2>
            <p style="color: #ffffff; font-weight: 400;">Here is your temporary password to access the mobile app portal:</p>
              <h4 style="color: #ffffff; font-weight: 600;">Employee ID: ${data.employee_id}</h4>
            <h4 style="color: #ffffff; font-weight: 600;">Password: ${data.password}</h4>
            <p style="margin-top: 20px; font-size: 14px; color: #ffffff; font-weight: 400;">
              ⚠️ Please don't share this code with anyone </strong>.
            </p>
          </div>
        </body>
      </html>
    `,
  };
};
