import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import ConsultationForm from "@/components/forms/consultation-form";
import logoImage from "@assets/canine-confidence-logo-320.webp";
import { serviceAreas } from "@/config/locations";

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-white rounded-xl px-3 py-2 inline-flex">
                <img
                  src={logoImage}
                  alt="Canine Confidence logo"
                  className="h-10 w-auto"
                />
              </div>
            </div>
            <p className="font-quote text-lg italic leading-snug text-white">
              <span className="block">Calmer homes. Stronger bonds.</span>
              <span className="block whitespace-nowrap">Dogs that are fulfilled and thriving.</span>
            </p>
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Follow Me</h4>
              <div className="flex space-x-3">
                <a 
                  href="https://www.facebook.com/p/Canine-Confidence-61571910674491/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Visit my Facebook page"
                  data-testid="link-facebook"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors"
                >
                  <Facebook className="h-6 w-6 text-white" />
                </a>
                <a 
                  href="https://www.instagram.com/canine_confidence" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Visit my Instagram page"
                  data-testid="link-instagram"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors"
                >
                  <Instagram className="h-6 w-6 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Service Areas</h3>
            <p className="text-sm text-gray-300">
              All of North Brisbane, within 15km of Boondall. Including:
            </p>
            <ul className="space-y-2">
              {serviceAreas.map((area) =>
                area.isLive || area.href ? (
                  <li key={area.slug}>
                    <Link
                      href={area.href ?? area.slug}
                      className="text-white hover:text-[#8FD3F2] transition-colors"
                    >
                      {area.name}
                    </Link>
                  </li>
                ) : (
                  <li key={area.slug}>
                    <span className="text-gray-400" title="Page coming soon">
                      {area.name}
                    </span>
                  </li>
                ),
              )}
              <li>
                {/* Plain anchor so the browser handles the hash scroll */}
                <a
                  href="/contact#service-area"
                  className="text-white underline underline-offset-4 hover:text-[#8FD3F2] transition-colors"
                >
                  + nearby suburbs (see map)
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/puppy" className="text-white hover:text-[#8FD3F2] transition-colors">Puppy Raising</Link></li>
              <li><Link href="/behaviour-obedience" className="text-white hover:text-[#8FD3F2] transition-colors">Behaviour &amp; Obedience</Link></li>
              <li><Link href="/walking-adventure" className="text-white hover:text-[#8FD3F2] transition-colors">Adventure &amp; Training</Link></li>
              <li><Link href="/method" className="text-white hover:text-[#8FD3F2] transition-colors">Method</Link></li>
              <li><Link href="/reviews" className="text-white hover:text-[#8FD3F2] transition-colors">Reviews</Link></li>
              <li>
                <Link href="/about" className="text-white hover:text-[#8FD3F2] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white hover:text-[#8FD3F2] transition-colors">
                  Training Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white hover:text-[#8FD3F2] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-white hover:text-[#8FD3F2] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="text-white hover:text-[#8FD3F2] transition-colors text-left">
                      Free Consultation
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogTitle>Free Phone Consultation</DialogTitle>
                    <DialogDescription>Schedule a complimentary phone consultation to discuss your dog's training needs.</DialogDescription>
                    <ConsultationForm />
                  </DialogContent>
                </Dialog>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 text-sky-brand mt-0.5" />
                <div className="text-white">
                  <div>
                    <a href="tel:0409521358" className="hover:text-[#8FD3F2] transition-colors">
                      0409 521 358
                    </a>
                  </div>
                  <div className="text-xs text-gray-300">Phone hours: Mon-Sat, 8am - 8pm</div>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-sky-brand" />
                <span className="text-white">info@canineconfidence.com.au</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-sky-brand" />
                <span className="text-white">Boondall, QLD</span>
              </li>
              <li className="flex items-start space-x-2 mt-3">
                <div className="h-4 w-4 mt-0.5">
                  <div className="h-4 w-4 bg-sky-brand rounded-full flex items-center justify-center">
                    <div className="h-2 w-2 bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="text-white">
                  <div className="font-medium">Training Hours</div>
                  <div className="text-sm mt-1 space-y-1">
                    <div>Mon & Wed: 5am - 8pm</div>
                    <div>Tue & Thu: 6:30am - 8pm</div>
                    <div>Fri: 5am - 6pm</div>
                    <div>Sat: 5am - 5pm</div>
                    <div>Sun: Closed</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/15 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm">
            © 2026 Canine Confidence. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-white hover:text-[#8FD3F2] transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white hover:text-[#8FD3F2] transition-colors text-sm">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
