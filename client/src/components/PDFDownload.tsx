import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generatePortfolioPDF } from "@/lib/pdf-generator";

export default function PDFDownload() {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      toast({
        title: "Generating PDF",
        description: "Your portfolio is being generated...",
      });
      
      await generatePortfolioPDF();
      
      toast({
        title: "Success!",
        description: "Your portfolio PDF has been downloaded.",
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <Button
        onClick={handleDownload}
        size="lg"
        disabled={isGenerating}
        className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
        data-testid="button-download-pdf"
      >
        {isGenerating ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Download className="mr-2 h-5 w-5" />
            Download One-Pager
          </>
        )}
      </Button>
    </div>
  );
}
