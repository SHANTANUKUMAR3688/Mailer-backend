const express = require("express");
const router = express.Router();

const transporter = require("../config/mailConfig");
const path = require("path");

router.post("/send-email", async (req, res) => {
  try {
    const { recipientEmail } = req.body;

    // Validate recipient email
    if (!recipientEmail) {
      return res.status(400).json({
        success: false,
        message: "Recipient email is required",
      });
    }

    // PDF file location
    const pdfPath = path.join(__dirname, "../files/resume.pdf");

    // Email details stored in backend
    const mailOptions = {
      from: process.env.EMAIL_USER,

      to: recipientEmail,

      subject: "Your Requested Document",

      text: `
I hope you're doing well. I recently came across the FullStack Developer opportunity at your company and wanted to express my interest. With a strong foundation in modern full stack development technologies and a passion for clean, efficient UI development, I believe I could be a great fit for your team.

Here’s a brief overview of my background:

Experience: 1.10 year of hands-on experience in fullstack development
  
Frameworks: React.js, Express.js, Next.js, Spring Framework, Spring Boot, Tailwind CSS 
Technologies: HTML5, CSS3, Redux, Axios, Socket.io, GenAI, Node.js, REST APIs, JDBC 
Languages: JavaScript, TypeScript, JAVA, SQL 
Tools: Git, GitHub, Postman, JWT, Maven, Firebase, Figma, Canva, JIRA, IntelliJ IDEA,  Vercel, Render, Netlify
Database & ORM: MySQL, MongoDB, Hibernate, JPA

Availability: Immediate joiner

Linkedln_URL: https://www.linkedin.com/in/shantanu-kumar-9887ba386
Portfolio link: https://shantanu-portfolio-mu.vercel.app/
Email: skr36880@gmail.com
Phone: 7428850368

I've attached my resume for your review. I would love the opportunity to discuss how I can contribute to your development team and support your company's goals.

Looking forward to hearing from you.

Warm regards,
Shantanu Kumar
            `,

      attachments: [
        {
          filename: "resume.pdf",
          path: pdfPath,
        },
      ],
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Email sent successfully!",
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("Email Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
});

module.exports = router;
