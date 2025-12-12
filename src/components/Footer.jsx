import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-transparent relative border-t border-border mt-12 pt-8">
      <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-sm text-muted-foreground text-center">
          &copy; {new Date().getFullYear()} Saiful Rizal.co. All rights reserved.
        </p>
        
      </div>
    </footer>
  );
};