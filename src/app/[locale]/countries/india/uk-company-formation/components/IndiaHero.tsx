import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { FaUserTie, FaBuilding, FaGlobe, FaShieldAlt, FaLock } from "react-icons/fa";
import Image from "next/image";
import LeadForm from "@/components/forms/LeadForm";

export default function IndiaHero() {
    return (
        <section className="relative overflow-hidden px-4 py-20 lg:py-28">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/london-hero.jpg"
                    alt="London at Night"
                    fill
                    sizes="100vw"
                    quality={85}
                    className="object-cover object-center"
                    priority
                />
                <div className="absolute inset-0 bg-[#001328]/80"></div>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    {/* Left Content */}
                    <div className="lg:w-7/12 text-left">
                        <div className="mb-6 inline-block">
                            <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-xs font-bold text-[#d4af37] tracking-wider uppercase">
                                UK COMPANY FORMATION FOR INDIAN FOUNDERS
                            </span>
                        </div>
                        
                        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-tight">
                            UK Company Formation for Indian Residents
                        </h1>
                        
                        <p className="mb-8 text-lg text-gray-200 sm:text-xl max-w-2xl leading-relaxed">
                            Set up a UK limited company remotely from India with Companies House filing, UK registered office support, identity-verification guidance and practical post-incorporation assistance.
                        </p>

                        <div className="mb-12 flex flex-col sm:flex-row gap-4">
                            <Button asChild size="lg" className="h-14 bg-[#d4af37] hover:bg-[#f3d066] px-8 text-base font-bold text-black transition-all">
                                <Link href="#pricing">Start My UK Company</Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="h-14 border border-white/20 bg-transparent px-8 text-base font-bold text-white hover:bg-white/10 transition-all">
                                <Link 
                                    href="https://wa.me/447447488755?text=Hello%20Seven%20Oak%20Prestige%2C%20I%20am%20based%20in%20India%20and%20have%20reviewed%20your%20UK%20Company%20Formation%20page." 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                >
                                    Book a Consultation
                                </Link>
                            </Button>
                        </div>

                        <div className="flex flex-wrap gap-x-8 gap-y-4 pt-8 border-t border-white/10">
                            <div className="flex items-center gap-3 w-[calc(50%-1rem)]">
                                <div className="text-[#d4af37]"><FaUserTie className="size-5" /></div>
                                <span className="text-sm font-medium text-gray-300">No UK-resident director generally required</span>
                            </div>
                            <div className="flex items-center gap-3 w-[calc(50%-1rem)]">
                                <div className="text-[#d4af37]"><FaBuilding className="size-5" /></div>
                                <span className="text-sm font-medium text-gray-300">UK registered office required</span>
                            </div>
                            <div className="flex items-center gap-3 w-[calc(50%-1rem)]">
                                <div className="text-[#d4af37]"><FaGlobe className="size-5" /></div>
                                <span className="text-sm font-medium text-gray-300">Remote formation support</span>
                            </div>
                            <div className="flex items-center gap-3 w-[calc(50%-1rem)]">
                                <div className="text-[#d4af37]"><FaShieldAlt className="size-5" /></div>
                                <span className="text-sm font-medium text-gray-300">Banking support available</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Form Card */}
                    <div className="lg:w-5/12 w-full">
                        <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Check Your UK Company Setup</h3>
                            <LeadForm source="India UK Company Formation Landing Page" buttonText="Check My Setup">
                                <div>
                                    <Select name="businessActivity">
                                        <SelectTrigger aria-label="Business activity">
                                            <SelectValue placeholder="Business activity" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="saas">SaaS &amp; Technology</SelectItem>
                                            <SelectItem value="services">IT Services &amp; Agency</SelectItem>
                                            <SelectItem value="ecommerce">E-Commerce</SelectItem>
                                            <SelectItem value="trade">Import, Export &amp; Trade</SelectItem>
                                            <SelectItem value="professional">Professional Services</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </LeadForm>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
