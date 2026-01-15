import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
    return (
        <div className="pt-32 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                <SectionHeader title="Let's Talk" subtitle="Contact" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-12 animate-in slide-in-from-left duration-500">
                        <div>
                            <h3 className="text-2xl font-display font-bold mb-4">Get in Touch</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Have a project in mind? We'd love to hear about it. Send us a message or connect with us purely on social media.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <ContactItem
                                icon={<Phone className="w-5 h-5" />}
                                label="WhatsApp / Phone"
                                value="+267 78 037 530"
                                href="https://wa.me/26778037530"
                            />
                            <ContactItem
                                icon={<Mail className="w-5 h-5" />}
                                label="Email"
                                value="vickyenovative13@gmail.com"
                                href="mailto:vickyenovative13@gmail.com"
                            />
                            <ContactItem
                                icon={<Facebook className="w-5 h-5" />}
                                label="Facebook"
                                value="Enovative Profile"
                                href="https://www.facebook.com/profile.php?id=61571639099685"
                            />
                            <ContactItem
                                icon={<Instagram className="w-5 h-5" />}
                                label="Instagram"
                                value="@enovative_inc"
                                href="https://www.instagram.com/enovative_inc/"
                            />
                        </div>

                        <div className="p-6 bg-secondary/20 rounded-lg border border-secondary">
                            <p className="text-primary font-medium">
                                "Design is not just what it looks like and feels like. Design is how it works."
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-border animate-in slide-in-from-right duration-500">
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">First Name</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Last Name</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <input type="email" className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="john@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Message</label>
                                <textarea rows={4} className="w-full px-4 py-2 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Tell us about your project..." />
                            </div>

                            <Button className="w-full" size="lg">Send Message</Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ContactItem({ icon, label, value, href }: { icon: any, label: string, value: string, href: string }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group p-4 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors">{value}</p>
            </div>
        </a>
    );
}
