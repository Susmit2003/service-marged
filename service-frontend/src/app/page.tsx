// import { Card } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import { Search, ArrowRight } from "lucide-react";


// const howItWorksSteps = [
//   {
//     title: "Discover Services",
//     description: "Enter your PIN/ZIP code and browse a wide range of services offered by skilled local professionals in your area.",
//   },
//   {
//     title: "Book Instantly",
//     description: "Select your preferred provider, choose a convenient time slot that fits your schedule, and confirm your booking in minutes.",
//   },
//   {
//     title: "Get It Done",
//     description: "A verified and trusted professional will arrive on time to complete the job to your satisfaction. Relax and enjoy quality service!",
//   },
// ];

// const popularServices = [
//   { name: "Cleaner", icon: Search, query: "cleaner", color: "text-sky-500", bgColor: "bg-sky-100 dark:bg-sky-900/50" },
//   { name: "Appliance Repair", icon: Search, query: "appliance%20repair", color: "text-gray-500", bgColor: "bg-gray-100 dark:bg-gray-900/50" },
//   { name: "Painting", icon: Search, query: "painting", color: "text-purple-500", bgColor: "bg-purple-100 dark:bg-purple-900/50" },
//   { name: "Healthcare", icon: Search, query: "healthcare", color: "text-red-500", bgColor: "bg-red-100 dark:bg-red-900/50" },
// ];

// const whyChooseUsFeatures = [
//   {
//     icon: Search,
//     title: "Verified Professionals",
//     description: "Every provider is vetted for skill and reliability, ensuring you get top-quality service every time.",
//   },
//   {
//     icon: Search,
//     title: "Secure & Transparent",
//     description: "Enjoy secure payments, clear pricing, and direct communication. No hidden fees, no surprises.",
//   },
//   {
//     icon: Search,
//     title: "Fast & Convenient",
//     description: "Find and book services in minutes. Our platform is designed to save you time and effort.",
//   },
// ];

// export default function Home() {
//   return (
//     <>
//       {/* Hero Section */}
//       <section className="w-full">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="py-20 md:py-32 flex items-center justify-center">
//             <Card className="max-w-4xl bg-gradient-to-r from-primary via-blue-600 to-sky-500 text-primary-foreground border-0 shadow-2xl rounded-2xl p-8 md:p-12 text-center">
//               <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl !leading-tight">
//                 Your Home, <span className="text-white">Expertly Handled.</span>
//               </h1>
//               <p className="mt-6 text-lg text-primary-foreground/90 max-w-3xl mx-auto">
//                 SarviQ makes it effortless to find trusted local professionals for all your home service needs. Quick, reliable, and just a click away.
//               </p>
//               <form action="/all-services" method="GET" className="mt-8 max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-2">
//                 <Input
//                   type="text"
//                   name="pincode"
//                   placeholder="Enter your PIN/ZIP code"
//                   className="h-12 text-base sm:flex-1 shadow-sm bg-white/20 border-white/30 placeholder:text-white/70 text-white ring-offset-primary focus-visible:ring-white"
//                   aria-label="PIN/ZIP Code"
//                 />
//                 <Button type="submit" size="lg" className="w-full sm:w-auto text-base h-12 px-6 shadow-md hover:shadow-lg transition-shadow bg-primary-foreground text-primary hover:bg-primary-foreground/90">
//                   <Search className="mr-2 h-5 w-5" /> Find Services
//                 </Button>
//               </form>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* How It Works Section - Moved to 2nd position */}
//       <section className="w-full py-16 md:py-24 bg-background/80 backdrop-blur-sm">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center mb-12 md:mb-16">
//             <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">How It Works</h2>
//             <p className="mt-3 text-lg text-muted-foreground">Getting reliable home services is as easy as 1-2-3.</p>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 relative">
//             {/* Dashed line for desktop */}
//             <div className="hidden md:block absolute top-1/2 left-0 w-full h-px -translate-y-12">
//                 <svg width="100%" height="2"><line x1="0" y1="1" x2="100%" y2="1" strokeWidth="2" stroke="hsl(var(--border))" strokeDasharray="8 8" /></svg>
//             </div>
//             {howItWorksSteps.map((step, index) => (
//                 <div key={step.title} className="text-center relative">
//                     <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-2xl border-4 border-background shadow-md">
//                         {index + 1}
//                     </div>
//                     <h3 className="text-xl font-bold mb-2">{step.title}</h3>
//                     <p className="text-muted-foreground max-w-xs mx-auto">{step.description}</p>
//                 </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Popular Services Section - Moved to 3rd position */}
//       <section className="w-full py-16 md:py-24 bg-secondary/20">
//         <div className="container mx-auto px-4 md:px-6">
//           <div className="text-center mb-12 md:mb-16">
//             <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">Explore Popular Services</h2>
//              <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">Find skilled professionals for the most in-demand services.</p>
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {popularServices.map((service) => (
//               <Link key={service.name} href={`/all-services?category=${service.query}`} passHref>
//                 <div className="group bg-card p-6 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer text-center flex flex-col items-center justify-center h-full">
//                   <div className={`mb-4 inline-flex items-center justify-center p-4 rounded-full ${service.bgColor} group-hover:scale-110 transition-transform`}>
//                     <service.icon className={`h-10 w-10 ${service.color}`} />
//                   </div>
//                   <h3 className="font-headline text-xl font-bold text-card-foreground">{service.name}</h3>
//                 </div>
//               </Link>
//             ))}
//           </div>
//            <div className="text-center mt-12">
//             <Link href="/all-services">
//               <Button size="lg" variant="outline">Browse All Categories <ArrowRight className="ml-2 h-4 w-4"/></Button>
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Us Section - Moved to 4th position */}
//       <section className="w-full py-16 md:py-24 bg-background/80 backdrop-blur-sm">
//         <div className="container mx-auto px-4 md:px-6">
//             <div className="text-center mb-12 md:mb-16">
//                 <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">Why Choose SarviQ?</h2>
//                 <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
//                     We're committed to providing a seamless and trustworthy experience.
//                 </p>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
//             {whyChooseUsFeatures.map((feature) => (
//               <div key={feature.title} className="text-center">
//                 <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-4">
//                   <feature.icon className="h-8 w-8 text-primary" />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
//                 <p className="text-muted-foreground">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Call to Action Section */}
//       <section className="w-full">
//          <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
//             <div className="bg-gradient-to-r from-primary via-blue-600 to-sky-500 p-8 md:p-16 rounded-xl shadow-2xl text-center text-primary-foreground">
//                 <h2 className="font-headline text-3xl font-semibold tracking-tight sm:text-4xl">
//                     Ready to Simplify Your Home Services?
//                 </h2>
//                 <p className="mt-4 text-primary-foreground/90 max-w-2xl mx-auto text-lg">
//                     Join SarviQ today as a customer or a service provider. Your next home solution or client is just a few clicks away.
//                 </p>
//                 <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
//                     <Link href="/all-services">
//                         <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-full sm:w-auto text-lg py-3 px-8 shadow-md hover:shadow-lg">
//                             Find a Service Pro
//                         </Button>
//                     </Link>
//                     <Link href="/login">
//                         <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/90 hover:text-primary w-full sm:w-auto text-lg py-3 px-8 shadow-md">
//                             Offer Your Services
//                         </Button>
//                     </Link>
//                 </div>
//             </div>
//         </div>
//       </section>
//     </>
//   );
// }





import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Search, ArrowRight, MapPin, Calendar, CheckCircle, Shield, Zap, Sparkles, Star, Users, Clock, Award } from "lucide-react";

// Custom icons for services with proper TypeScript typing
const Brush = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17v4a2 2 0 002 2h4M15 5l4 4" />
  </svg>
);

const Heart = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const howItWorksSteps = [
  {
    title: "Discover Services",
    description: "Enter your PIN/ZIP code and browse a wide range of services offered by skilled local professionals in your area.",
    icon: MapPin,
  },
  {
    title: "Book Instantly",
    description: "Select your preferred provider, choose a convenient time slot that fits your schedule, and confirm your booking in minutes.",
    icon: Calendar,
  },
  {
    title: "Get It Done",
    description: "A verified and trusted professional will arrive on time to complete the job to your satisfaction. Relax and enjoy quality service!",
    icon: CheckCircle,
  },
];

const popularServices = [
  { 
    name: "Home Cleaning", 
    icon: Sparkles, 
    query: "cleaner", 
    color: "text-sky-500", 
    bgColor: "bg-sky-100 dark:bg-sky-900/50",
    image: "/images/services/cleaning-service.png"
  },
  { 
    name: "Appliance Repair", 
    icon: Zap, 
    query: "appliance%20repair", 
    color: "text-amber-500", 
    bgColor: "bg-amber-100 dark:bg-amber-900/50",
    image: "/images/services/appliance-repair.png"
  },
  { 
    name: "Painting Services", 
    icon: Brush, 
    query: "painting", 
    color: "text-purple-500", 
    bgColor: "bg-purple-100 dark:bg-purple-900/50",
    image: "/images/services/painting-service.png"
  },
  { 
    name: "Healthcare", 
    icon: Heart, 
    query: "healthcare", 
    color: "text-rose-500", 
    bgColor: "bg-rose-100 dark:bg-rose-900/50",
    image: "/images/services/healthcare-service.png"
  },
];

const whyChooseUsFeatures = [
  {
    icon: Shield,
    title: "Verified Professionals",
    description: "Every provider is vetted for skill and reliability, ensuring you get top-quality service every time.",
  },
  {
    icon: Star,
    title: "Rated & Reviewed",
    description: "Read genuine customer reviews and ratings to choose the best professional for your needs.",
  },
  {
    icon: Clock,
    title: "Fast & Convenient",
    description: "Find and book services in minutes. Our platform is designed to save you time and effort.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    description: "We stand behind every service with our satisfaction guarantee for complete peace of mind.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section - Using local image from public folder */}
      <section className="w-full relative overflow-hidden min-h-screen flex items-center">
  {/* Professional background image from public folder */}
  <div 
    className="absolute inset-0 bg-cover bg-center z-0"
    style={{ backgroundImage: "url('/images/hero-background.png')" }}
  ></div>
  
  {/* Dark overlay for consistency with other sections */}
  <div className="absolute inset-0 bg-black/50 z-0"></div>
  
  <div className="container relative mx-auto px-4 md:px-6 z-10">
    <div className="py-16 md:py-24 flex items-center justify-center">
      {/* Dark transparent card matching other sections */}
      <Card className="max-w-4xl bg-black/70 backdrop-blur-md border border-gray-700/50 shadow-2xl rounded-2xl p-8 md:p-12 text-center">
        <div className="mb-8">
          <span className="inline-flex items-center px-6 py-3 rounded-full bg-primary/20 text-primary text-sm font-semibold border border-primary/30">
            <Sparkles className="w-4 h-4 mr-2" />
            WELCOME
          </span>
        </div>
        
        {/* Professional Headline */}
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl !leading-tight mb-8">
          <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Elite Home Services
          </span>
          <br />
          <span className="text-white">Perfected by Experts</span>
        </h1>
        
        {/* Professional Description */}
        <div className="mb-10">
          <p className="text-xl text-gray-300 font-light leading-relaxed mb-6 max-w-2xl mx-auto">
            Discover the new standard in home care with our exclusive network of master craftsmen 
            and certified specialists
          </p>
          
          {/* Feature Highlights */}
          <div className="flex flex-wrap justify-center gap-4 text-gray-300 text-sm font-medium">
            <div className="flex items-center bg-gray-800/60 px-4 py-2 rounded-full border border-gray-700">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3"></div>
              Vetted Master Craftsmen
            </div>
            <div className="flex items-center bg-gray-800/60 px-4 py-2 rounded-full border border-gray-700">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
              Transparent Premium Pricing
            </div>
            <div className="flex items-center bg-gray-800/60 px-4 py-2 rounded-full border border-gray-700">
              <div className="w-2 h-2 bg-amber-400 rounded-full mr-3"></div>
              Excellence Guaranteed
            </div>
          </div>
        </div>
        
        {/* Search Form */}
        <form action="/all-services" method="GET" className="mb-10 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                name="pincode"
                placeholder="Enter your location to find elite professionals..."
                className="h-14 text-base pl-12 shadow-lg border-gray-600 bg-gray-800/80 text-white placeholder:text-gray-400 rounded-xl"
                aria-label="Postal Code"
                required
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              className="h-14 px-8 text-base font-semibold bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
            >
              Connect with Experts 
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
          </div>
        </form>
        
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-300 text-sm">
          <div className="flex items-center bg-gray-800/60 px-4 py-3 rounded-lg border border-gray-700">
            <Shield className="w-5 h-5 mr-3 text-blue-400" />
            <span className="font-semibold">Verified & Insured</span>
          </div>
          <div className="flex items-center bg-gray-800/60 px-4 py-3 rounded-lg border border-gray-700">
            <Clock className="w-5 h-5 mr-3 text-amber-400" />
            <span className="font-semibold">Priority Scheduling</span>
          </div>
          <div className="flex items-center bg-gray-800/60 px-4 py-3 rounded-lg border border-gray-700">
            <Award className="w-5 h-5 mr-3 text-emerald-400" />
            <span className="font-semibold">5-Star Excellence</span>
          </div>
        </div>
      </Card>
    </div>
  </div>
</section>

      {/* How It Works Section */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Simple Process
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Getting reliable home services is as easy as 1-2-3.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10"></div>
            
            {howItWorksSteps.map((step, index) => (
              <div key={step.title} className="relative text-center group">
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-primary/20 rounded-full scale-110 group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="relative w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                      <step.icon className="w-8 h-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-4 border-background flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">{index + 1}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Services Section - Updated with local images */}
      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Featured Categories
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Explore Popular Services</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Find skilled professionals for the most in-demand services in your area.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {popularServices.map((service) => (
              <Link key={service.name} href={`/all-services?category=${service.query}`} passHref>
                <div className="group bg-card border border-border/50 rounded-xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer overflow-hidden h-full flex flex-col">
                  <div 
                    className="relative h-32 bg-cover bg-center overflow-hidden"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  >
                    <div className={`absolute inset-0 ${service.bgColor} opacity-70`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <service.icon className={`h-12 w-12 ${service.color} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-headline text-lg font-bold text-card-foreground text-center group-hover:text-primary transition-colors">
                      {service.name}
                    </h3>
                    <div className="mt-4 flex justify-center">
                      <span className="inline-flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors">
                        Explore pros <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/all-services">
              <Button size="lg" className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-sky-600 shadow-lg hover:shadow-xl transition-all duration-300">
                Browse All Categories 
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Why Trust Us
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Why Choose SarviQ?</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing a seamless and trustworthy experience for both homeowners and service professionals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {whyChooseUsFeatures.map((feature) => (
              <div key={feature.title} className="group text-center p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section - Professional Background Image */}
<section className="w-full py-16 md:py-24">
  <div className="container mx-auto px-4 md:px-6">
    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
      {/* Professional background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/cta-background.png')" }}
      ></div>
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gray-900/60"></div>
      
      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/50 to-gray-900/70"></div>
      
      <div className="relative p-8 md:p-16 text-center text-white z-10">
        <div className="mb-4">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium backdrop-blur-sm border border-white/30">
            Join Our Professional Network
          </span>
        </div>

        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
          Your Trusted Home Service Solution
        </h2>
        
        <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
          Discover skilled professionals for your home needs or grow your service business with SarviQ. 
          We connect homeowners with verified experts for quality results every time.
        </p>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-3">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-white mb-2">Verified Experts</h3>
            <p className="text-white/80 text-sm">All professionals are background-checked and certified</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mb-3">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-white mb-2">Quality Guaranteed</h3>
            <p className="text-white/80 text-sm">100% satisfaction guarantee on all services</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-white mb-2">Easy Booking</h3>
            <p className="text-white/80 text-sm">Schedule services at your convenience</p>
          </div>
        </div>
        
        {/* Action Buttons - Clearly Visible */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/all-services">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 shadow-2xl hover:shadow-3xl transition-all duration-300 text-base font-semibold py-4 px-8 border-0 hover:scale-105">
              <Search className="w-5 h-5 mr-2" />
              Find Professional Services
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="border-2 border-white text-white bg-transparent hover:bg-white/20 hover:border-white/80 shadow-2xl hover:shadow-3xl transition-all duration-300 text-base font-semibold py-4 px-8 hover:scale-105">
              <Users className="w-5 h-5 mr-2" />
              Join as Service Provider
            </Button>
          </Link>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-12 pt-8 border-t border-white/30">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-2 text-blue-400" />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2 text-green-400" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center">
              <Star className="w-4 h-4 mr-2 text-yellow-400" />
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center">
              <Award className="w-4 h-4 mr-2 text-purple-400" />
              <span>Quality Assured</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}