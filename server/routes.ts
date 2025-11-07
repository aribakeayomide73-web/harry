import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const result = contactMessageSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          message: "Invalid form data",
          errors: result.error.flatten().fieldErrors 
        });
      }

      const { name, email, message } = result.data;
      
      // Log the contact message (in production, this would send an email)
      console.log("📧 New contact form submission:");
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Message: ${message}`);
      console.log("---");

      // TODO: Integrate email service (Nodemailer) with proper secret management
      // For now, we're just logging the message
      
      res.status(200).json({ 
        message: "Message received! I'll get back to you soon." 
      });
    } catch (error) {
      console.error("Error processing contact form:", error);
      res.status(500).json({ 
        message: "Failed to send message. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
