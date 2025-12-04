import { Mail, Phone, MapPin } from "lucide-react";
import { SiInstagram, SiFacebook, SiPinterest } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4" data-testid="text-footer-brand">
              InstaVintage
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transform your digital memories into beautiful, tangible Polaroid
              prints. High-quality custom prints delivered to your door.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:hello@instavintage.com"
                  className="hover:text-primary transition-colors"
                  data-testid="link-email"
                >
                  hello@instavintage.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone className="h-4 w-4" />
                <a
                  href="tel:+1234567890"
                  className="hover:text-primary transition-colors"
                  data-testid="link-phone"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4" />
                <span data-testid="text-address">San Francisco, CA</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                size="icon"
                variant="ghost"
                asChild
                data-testid="link-instagram"
              >
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                asChild
                data-testid="link-facebook"
              >
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <SiFacebook className="h-5 w-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                asChild
                data-testid="link-pinterest"
              >
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                >
                  <SiPinterest className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm" data-testid="text-copyright">
            2024 InstaVintage. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
