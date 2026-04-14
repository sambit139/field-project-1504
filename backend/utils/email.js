// import nodemailer from 'nodemailer';

// // Create transporter for Gmail with improved configuration
// let transporter;

// // Check if email credentials are configured
// const GMAIL_USER = process.env.GMAIL_USER;
// const GMAIL_PASS = process.env.GMAIL_PASS;

// if (GMAIL_USER && GMAIL_PASS && !GMAIL_USER.includes('your_email')) {
//   transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//       user: GMAIL_USER,
//       pass: GMAIL_PASS,
//     },
//   });
// } else {
//   // Use testing transporter if credentials are not configured
//   transporter = nodemailer.createTransport({
//     host: 'localhost',
//     port: 1025,
//     secure: false,
//     auth: false,
//   });
// }

// export const sendAppointmentConfirmation = async (
//   patientEmail,
//   patientName,
//   doctorName,
//   appointmentDate,
//   appointmentTime,
//   specialization
// ) => {
//   try {
//     // Skip if email not configured
//     if (!GMAIL_USER || !GMAIL_PASS || GMAIL_USER.includes('sarkarsambit139@gmail.com')) {
//       console.log(`ℹ️  Email not configured. Would send to: ${patientEmail}`);
//       return true; // Don't fail the appointment, just skip email
//     }

//     const mailOptions = {
//       from: GMAIL_USER,
//       to: patientEmail,
//       subject: '✅ Appointment Confirmation - Dr Agarwal Eye Hospital',
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//           <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0;">
//             <h1 style="margin: 0;">Appointment Confirmed!</h1>
//           </div>
          
//           <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
//             <p>Dear <strong>${patientName}</strong>,</p>
            
//             <p>Your appointment has been successfully confirmed. Here are the details:</p>
            
//             <div style="background: white; border-left: 4px solid #667eea; padding: 15px; margin: 20px 0; border-radius: 5px;">
//               <p><strong>Doctor:</strong> ${doctorName}</p>
//               <p><strong>Specialization:</strong> ${specialization}</p>
//               <p><strong>Date:</strong> ${new Date(appointmentDate).toLocaleDateString()}</p>
//               <p><strong>Time:</strong> ${appointmentTime}</p>
//             </div>
            
//             <p style="color: #666;">Please arrive 10 minutes before your appointment time.</p>
            
//             <p style="color: #666;">If you need to reschedule or cancel, please log in to your patient dashboard or contact us.</p>
            
//             <p>Thank you for choosing Dr Agarwal Eye Hospital.</p>
            
//             <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
//               © Dr Agarwal Eye Hospital. All rights reserved.
//             </p>
//           </div>
//         </div>
//       `,
//     };

//     await transporter.sendMail(mailOptions);
//     console.log(`✅ Appointment confirmation email sent to ${patientEmail}`);
//     return true;
//   } catch (error) {
//     console.warn(`⚠️  Error sending appointment confirmation email to ${patientEmail}:`, error.message);
//     // Don't fail the appointment due to email error
//     return true;
//   }
// };

// export const sendAppointmentReminder = async (
//   patientEmail,
//   patientName,
//   doctorName,
//   appointmentDate,
//   appointmentTime,
//   specialization
// ) => {
//   try {
//     // Skip if email not configured
//     if (!GMAIL_USER || !GMAIL_PASS || GMAIL_USER.includes('your_email')) {
//       console.log(`ℹ️  Email not configured. Would send reminder to: ${patientEmail}`);
//       return true; // Don't fail, just skip email
//     }

//     const mailOptions = {
//       from: GMAIL_USER,
//       to: patientEmail,
//       subject: '📅 Appointment Reminder - Dr Agarwal Eye Hospital',
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//           <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0;">
//             <h1 style="margin: 0;">Appointment Reminder</h1>
//           </div>
          
//           <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
//             <p>Dear <strong>${patientName}</strong>,</p>
            
//             <p>This is a friendly reminder about your upcoming appointment:</p>
            
//             <div style="background: white; border-left: 4px solid #f5576c; padding: 15px; margin: 20px 0; border-radius: 5px;">
//               <p><strong>Doctor:</strong> ${doctorName}</p>
//               <p><strong>Specialization:</strong> ${specialization}</p>
//               <p><strong>Date:</strong> ${new Date(appointmentDate).toLocaleDateString()}</p>
//               <p><strong>Time:</strong> ${appointmentTime}</p>
//             </div>
            
//             <p style="color: #666;">Please remember to arrive 10 minutes early.</p>
            
//             <p style="color: #666;">If you need to cancel or reschedule, please contact us as soon as possible.</p>
            
//             <p>We look forward to seeing you!</p>
            
//             <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
//               © Dr Agarwal Eye Hospital. All rights reserved.
//             </p>
//           </div>
//         </div>
//       `,
//     };

//     await transporter.sendMail(mailOptions);
//     console.log(`✅ Appointment reminder email sent to ${patientEmail}`);
//     return true;
//   } catch (error) {
//     console.warn(`⚠️  Error sending appointment reminder to ${patientEmail}:`, error.message);
//     // Don't fail due to email error
//     return true;
//   }
// };
//             <p>We look forward to seeing you!</p>
            
//             <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
//               © Dr Agarwal Eye Hospital. All rights reserved.
//             </p>
//           </div>
//         </div>
//       `,
//     };

//     await transporter.sendMail(mailOptions);
//     console.log(`✅ Appointment reminder email sent to ${patientEmail}`);
//     return true;
//   } catch (error) {
//     console.error('❌ Error sending appointment reminder email:', error);
//     return false;
//   }
// };

// export const sendAppointmentCancellation = async (
//   patientEmail,
//   patientName,
//   doctorName,
//   appointmentDate,
//   appointmentTime
// ) => {
//   try {
//     // Skip if email not configured
//     if (!GMAIL_USER || !GMAIL_PASS || GMAIL_USER.includes('your_email')) {
//       console.log(`ℹ️  Email not configured. Would send cancellation to: ${patientEmail}`);
//       return true; // Don't fail, just skip email
//     }

//     const mailOptions = {
//       from: GMAIL_USER,
//       to: patientEmail,
//       subject: '❌ Appointment Cancelled - Dr Agarwal Eye Hospital',
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//           <div style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); padding: 30px; text-align: center; color: white; border-radius: 10px 10px 0 0;">
//             <h1 style="margin: 0;">Appointment Cancelled</h1>
//           </div>
          
//           <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
//             <p>Dear <strong>${patientName}</strong>,</p>
            
//             <p>Your appointment has been cancelled. Here are the details:</p>
            
//             <div style="background: white; border-left: 4px solid #f97316; padding: 15px; margin: 20px 0; border-radius: 5px;">
//               <p><strong>Doctor:</strong> ${doctorName}</p>
//               <p><strong>Date:</strong> ${new Date(appointmentDate).toLocaleDateString()}</p>
//               <p><strong>Time:</strong> ${appointmentTime}</p>
//             </div>
            
//             <p style="color: #666;">You can book another appointment through your patient dashboard.</p>
            
//             <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
//               © Dr Agarwal Eye Hospital. All rights reserved.
//             </p>
//           </div>
//         </div>
//       `,
//     };

//     await transporter.sendMail(mailOptions);
//     console.log(`✅ Appointment cancellation email sent to ${patientEmail}`);
//     return true;
//   } catch (error) {
//     console.warn(`⚠️  Error sending cancellation email to ${patientEmail}:`, error.message);
//     // Don't fail due to email error
//     return true;
//   }
// };

// export const testEmailConfiguration = async () => {
//   try {
//     // Check if credentials are provided
//     if (!GMAIL_USER || !GMAIL_PASS || GMAIL_USER.includes('your_email')) {
//       console.warn('⚠️  Email credentials not configured. Using test mode.');
//       console.warn('To enable email notifications:');
//       console.warn('1. Update GMAIL_USER in .env with your Gmail address');
//       console.warn('2. Update GMAIL_PASS with your Gmail App Password');
//       console.warn('3. Get App Password: https://support.google.com/accounts/answer/185833');
//       return false;
//     }

//     // Verify transporter
//     await transporter.verify();
//     console.log('✅ Email configuration verified successfully');
//     console.log(`📧 Emails will be sent from: ${GMAIL_USER}`);
//     return true;
//   } catch (error) {
//     console.warn('⚠️  Email configuration issue:', error.message);
//     console.warn('Emails will not be sent. Configure proper Gmail credentials in .env');
//     return false;
//   }
// };


import nodemailer from 'nodemailer';

// Load env variables (make sure dotenv is called in main server file)
const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_PASS = process.env.GMAIL_PASS;

// Create transporter
let transporter;

if (GMAIL_USER && GMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_PASS,
    },
  });
} else {
  console.warn('⚠️ Email credentials not found. Emails will not be sent.');
}

// ============================
// 📩 SEND APPOINTMENT CONFIRMATION
// ============================
export const sendAppointmentConfirmation = async (
  patientEmail,
  patientName,
  doctorName,
  appointmentDate,
  appointmentTime,
  specialization
) => {
  try {
    if (!transporter) {
      console.log(`ℹ️ Email not configured. Skipping email to ${patientEmail}`);
      return true;
    }

    const mailOptions = {
      from: `"Dr Agarwal Eye Hospital" <${GMAIL_USER}>`,
      to: patientEmail,
      subject: '✅ Appointment Confirmation - Dr Agarwal Eye Hospital',
      html: `
        <div style="font-family: Arial; max-width: 600px; margin: auto;">
          <h2>Appointment Confirmed</h2>
          <p>Dear <b>${patientName}</b>,</p>
          <p>Your appointment is confirmed:</p>
          <p><b>Doctor:</b> ${doctorName}</p>
          <p><b>Specialization:</b> ${specialization}</p>
          <p><b>Date:</b> ${new Date(appointmentDate).toLocaleDateString()}</p>
          <p><b>Time:</b> ${appointmentTime}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Confirmation email sent to ${patientEmail}`);
    return true;

  } catch (error) {
    console.warn(`⚠️ Email error: ${error.message}`);
    return true; // don't break app
  }
};

// ============================
// 📩 SEND REMINDER
// ============================
export const sendAppointmentReminder = async (
  patientEmail,
  patientName,
  doctorName,
  appointmentDate,
  appointmentTime,
  specialization
) => {
  try {
    if (!transporter) {
      console.log(`ℹ️ Skipping reminder email to ${patientEmail}`);
      return true;
    }

    const mailOptions = {
      from: `"Dr Agarwal Eye Hospital" <${GMAIL_USER}>`,
      to: patientEmail,
      subject: '📅 Appointment Reminder',
      html: `
        <div style="font-family: Arial;">
          <h2>Reminder</h2>
          <p>Hello ${patientName},</p>
          <p>You have an appointment:</p>
          <p><b>${doctorName}</b> (${specialization})</p>
          <p>${new Date(appointmentDate).toLocaleDateString()} at ${appointmentTime}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Reminder sent to ${patientEmail}`);
    return true;

  } catch (error) {
    console.warn(`⚠️ Email error: ${error.message}`);
    return true;
  }
};

// ============================
// 📩 SEND CANCELLATION
// ============================
export const sendAppointmentCancellation = async (
  patientEmail,
  patientName,
  doctorName,
  appointmentDate,
  appointmentTime
) => {
  try {
    if (!transporter) {
      console.log(`ℹ️ Skipping cancellation email to ${patientEmail}`);
      return true;
    }

    const mymail='sanskarsanas2611@gmail.com'
    const mailOptions = {
      from: `"Dr Agarwal Eye Hospital" <${GMAIL_USER}>`,
      to: patientEmail,
      subject: '❌ Appointment Cancelled',
      html: `
        <div style="font-family: Arial;">
          <h2>Appointment Cancelled</h2>
          <p>Dear ${mymail},</p>
          <p>Your appointment has been cancelled:</p>
          <p><b>${doctorName}</b></p>
          <p>${new Date(appointmentDate).toLocaleDateString()} at ${appointmentTime}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Cancellation sent to ${patientEmail}`);
    return true;

  } catch (error) {
    console.warn(`⚠️ Email error: ${error.message}`);
    return true;
  }
};

// ============================
// 🧪 TEST EMAIL CONFIG
// ============================
export const testEmailConfiguration = async () => {
  try {
    if (!transporter) {
      console.warn('⚠️ Email not configured');
      return false;
    }

    await transporter.verify();
    console.log('✅ Email config is working');
    console.log(`📧 Sending from: ${GMAIL_USER}`);
    return true;

  } catch (error) {
    console.error('❌ Email config error:', error.message);
    return false;
  }
};