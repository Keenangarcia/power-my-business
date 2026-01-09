import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ReactNode, useState } from "react";
import LeadForm from "./LeadForm";

interface FormModalProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

export default function FormModal({ children, className, variant = "default", size = "default" }: FormModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white p-6 rounded-xl">
        <DialogTitle className="text-2xl font-bold text-navy-900 mb-2">
          Get Your Free Strategy Audit
        </DialogTitle>
        <p className="text-gray-600 mb-6">
          Fill out the form below to receive a comprehensive analysis of your current marketing performance and growth potential.
        </p>
        <LeadForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
