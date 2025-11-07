import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PDFDownload() {
  const { toast } = useToast();

  const handleDownload = () => {
    console.log("Generating PDF...");
    toast({
      title: "PDF Generation",
      description: "Your one-pager portfolio is being generated...",
    });
  };

  return (
    <div className="fixed bottom-8 right-8 z-40">
      <Button
        onClick={handleDownload}
        size="lg"
        className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
        data-testid="button-download-pdf"
      >
        <Download className="mr-2 h-5 w-5" />
        Download One-Pager
      </Button>
    </div>
  );
}
