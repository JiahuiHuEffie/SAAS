import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  return (
    <Card className="rounded-lg p-5 sm:p-6">
      <form className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input aria-label="Name" placeholder="Name" />
          <Input aria-label="Email" type="email" placeholder="Email" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input aria-label="Company" placeholder="Company" />
          <Input aria-label="Use case" placeholder="Use case" />
        </div>
        <Textarea aria-label="Message" placeholder="Tell us about your GNSS, satellite, aviation, or timing risk requirements." />
        <Button type="submit" size="lg" className="w-full sm:w-fit">
          <Send className="h-4 w-4" />
          Request Early Access
        </Button>
      </form>
    </Card>
  );
}
