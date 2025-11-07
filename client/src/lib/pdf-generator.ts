import { jsPDF } from "jspdf";

interface Project {
  title: string;
  description: string;
  stack: string[];
}

export async function generatePortfolioPDF() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;

  // Background color
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Neon blue accent line at top
  doc.setFillColor(0, 212, 255);
  doc.rect(0, 0, pageWidth, 3, "F");

  let yPos = margin + 10;

  // Name
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(32);
  doc.setFont("helvetica", "bold");
  doc.text("Harry", pageWidth / 2, yPos, { align: "center" });

  yPos += 12;

  // Title
  doc.setTextColor(0, 212, 255);
  doc.setFontSize(18);
  doc.setFont("helvetica", "normal");
  doc.text("Full Stack Developer", pageWidth / 2, yPos, { align: "center" });

  yPos += 8;

  // Accent line
  doc.setFillColor(0, 212, 255);
  doc.rect(pageWidth / 2 - 20, yPos, 40, 1, "F");

  yPos += 15;

  // About section
  doc.setTextColor(240, 240, 240);
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  
  const aboutText = "Building scalable web apps with clean code and thoughtful design. Passionate developer who loves crafting elegant solutions to complex problems with expertise in modern web technologies.";
  const splitAbout = doc.splitTextToSize(aboutText, contentWidth);
  doc.text(splitAbout, margin, yPos);
  
  yPos += splitAbout.length * 6 + 15;

  // Projects section header
  doc.setTextColor(0, 212, 255);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("Selected Projects", margin, yPos);
  
  yPos += 10;

  // Projects
  const projects: Project[] = [
    {
      title: "DevTrack",
      description: "Project management application with real-time collaboration, task tracking, and team analytics.",
      stack: ["React", "Node.js", "MongoDB"],
    },
    {
      title: "Shoply",
      description: "E-commerce platform with secure payment processing, inventory management, and personalized shopping.",
      stack: ["Next.js", "Stripe", "Tailwind"],
    },
    {
      title: "AI Resume Builder",
      description: "AI-powered resume creation tool with smart suggestions and professional templates.",
      stack: ["OpenAI API", "Flask", "TypeScript"],
    },
  ];

  projects.forEach((project, index) => {
    // Project title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(project.title, margin, yPos);
    
    yPos += 6;

    // Project description
    doc.setTextColor(200, 200, 200);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const splitDesc = doc.splitTextToSize(project.description, contentWidth);
    doc.text(splitDesc, margin, yPos);
    
    yPos += splitDesc.length * 5 + 3;

    // Tech stack
    doc.setTextColor(0, 212, 255);
    doc.setFontSize(9);
    doc.text(project.stack.join(" • "), margin, yPos);
    
    yPos += 10;

    // Divider (except after last project)
    if (index < projects.length - 1) {
      doc.setDrawColor(50, 50, 50);
      doc.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 8;
    }
  });

  yPos += 10;

  // Contact section
  doc.setTextColor(0, 212, 255);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("Get In Touch", margin, yPos);
  
  yPos += 8;

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Email: harry@example.com", margin, yPos);
  yPos += 6;
  doc.text("GitHub: github.com/harry", margin, yPos);
  yPos += 6;
  doc.text("LinkedIn: linkedin.com/in/harry", margin, yPos);

  // Footer
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text(
    `© ${new Date().getFullYear()} Harry. All rights reserved.`,
    pageWidth / 2,
    pageHeight - 10,
    { align: "center" }
  );

  // Neon blue accent line at bottom
  doc.setFillColor(0, 212, 255);
  doc.rect(0, pageHeight - 3, pageWidth, 3, "F");

  // Save the PDF
  doc.save("Harry-Portfolio.pdf");
}
