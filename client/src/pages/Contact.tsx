import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";

export default function Contact() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2" data-testid="text-contact-page-heading">
            Contact
          </h1>
          <p className="text-muted-foreground" data-testid="text-contact-page-description">
            Let's connect and create something great together
          </p>
        </motion.div>

        <div className="space-y-8">
          <ContactForm />
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}
