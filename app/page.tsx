"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ModeToggle } from "@/components/mode-toggle"
import Link from "next/link"
import { ShieldCheck, ScanLine, Zap, Globe, Menu, X, CheckCircle2, ArrowRight, UserCheck, Smartphone, Lock } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"
import { ParticlesBackground } from "@/components/particles-background"

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-[#fbbf24] selection:text-[#0a192f]">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-[#0a192f] dark:bg-[#fbbf24] rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#fbbf24] dark:text-[#0a192f]" />
              </div>
              <span className="font-bold text-xl tracking-tight text-[#0a192f] dark:text-white">NITG HostelConnect</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-slate-600 hover:text-[#0a192f] font-medium transition-colors">Features</Link>
              <Link href="#how-it-works" className="text-slate-600 hover:text-[#0a192f] font-medium transition-colors">How It Works</Link>
              <Link href="/login" className="text-slate-600 hover:text-[#0a192f] font-medium transition-colors">Warden Login</Link>
              <ModeToggle />
              <Link href="/login">
                <Button className="bg-[#0a192f] hover:bg-[#112d4e] text-white font-semibold shadow-lg hover:shadow-xl transition-all">
                  Student Login
                </Button>
              </Link>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <ModeToggle />
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-900 focus:outline-none">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-[#0a192f] hover:bg-slate-50">Features</Link>
              <Link href="#how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-[#0a192f] hover:bg-slate-50">How It Works</Link>
              <Link href="/login" className="block w-full text-left bg-[#0a192f] text-white px-3 py-2 rounded-md text-base font-medium mt-4">Login</Link>
            </div>
          </div>
        )}
      </nav>



      {/* Hero Section */}
      <section className="pt-32 pb-20 overflow-hidden relative">
        <ParticlesBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            <motion.div
              className="lg:col-span-7 text-center lg:text-left"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <Badge className="bg-blue-100 text-blue-700 mb-6 hover:bg-blue-200 px-3 py-1 text-sm font-medium rounded-full">
                New v1.0 Live
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0a192f] dark:text-white tracking-tight leading-tight mb-6">
                Campus Leave, <span className="text-blue-600 dark:text-blue-400">Simplified.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                The official digital gate pass system for <span className="font-semibold text-slate-900 dark:text-white">NIT Goa</span>.
                Replace paper registers with secure QR code entry and instant approvals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/login">
                  <Button size="lg" className="w-full sm:w-auto bg-[#0a192f] hover:bg-[#112d4e] dark:bg-[#fbbf24] dark:text-[#0a192f] dark:hover:bg-[#f59e0b] text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <Globe className="mr-2 h-5 w-5" /> Login with Institute Email
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto px-8 py-6 text-lg rounded-xl border-input hover:bg-accent text-foreground">
                    Learn More
                  </Button>
                </Link>
              </div>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 font-medium">
                *Only <span className="text-[#0a192f] dark:text-white font-bold">@nitgoa.ac.in</span> domains accepted.
              </p>
            </motion.div>

            {/* Mobile Illustration */}
            <motion.div
              className="lg:col-span-5 mt-16 lg:mt-0 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
                <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
                <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
                <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
                <div className="rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white dark:bg-gray-800">
                  {/* Simulated Screen Content */}
                  <div className="bg-[#0a192f] h-20 w-full rounded-t-[2rem] flex items-end p-4">
                    <div className="text-white font-bold text-lg">My Gate Pass</div>
                  </div>
                  <div className="p-6 flex flex-col items-center gap-6 mt-8">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-3xl">👨‍🎓</div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-[#0a192f] dark:text-white">Rahul Kumar</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">202210156</p>
                    </div>
                    <div className="bg-green-50 border-2 border-green-500 p-6 rounded-2xl w-full flex flex-col items-center gap-3">
                      <div className="bg-white p-2 rounded-lg">
                        <ShieldCheck className="w-24 h-24 text-green-600" />
                      </div>
                      <div className="text-green-700 font-bold text-lg tracking-wider">APPROVED</div>
                      <div className="text-xs text-green-600 font-mono">TOKEN: LVE-8X29</div>
                    </div>
                    <div className="w-full text-center">
                      <p className="text-xs text-gray-400">Valid until: 25 Oct, 10:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] dark:text-white mb-4">Why Upgrade?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Designed for the specific security needs of modern campuses.</p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {/* Feature 1 */}
            <motion.div
              variants={fadeIn}
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300 },
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1), 0 0 20px rgba(37, 99, 235, 0.5)"
              }}
            >
              <Card className="border-none shadow-md transition-shadow duration-300 h-full bg-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                    <ScanLine className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle className="text-xl font-bold text-[#0a192f] dark:text-white">Contactless Entry</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Flash your unique QR code at the gate. No more waiting in line to sign the physical register. Fast, hygienic, and secure.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              variants={fadeIn}
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300 },
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1), 0 0 20px rgba(217, 119, 6, 0.5)"
              }}
            >
              <Card className="border-none shadow-md transition-shadow duration-300 h-full bg-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                  </div>
                  <CardTitle className="text-xl font-bold text-[#0a192f] dark:text-white">Instant Approvals</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 leading-relaxed">
                    Real-time notifications. Wardens approve requests directly from their smartphone, anywhere, anytime.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              variants={fadeIn}
              whileHover={{
                y: -10,
                transition: { type: "spring", stiffness: 300 },
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1), 0 0 20px rgba(16, 185, 129, 0.5)"
              }}
            >
              <Card className="border-none shadow-md transition-shadow duration-300 h-full bg-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center mb-4">
                    <Lock className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-xl font-bold text-[#0a192f] dark:text-white">Digital Audit Trail</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 leading-relaxed">
                    Secure, immutable logs for every entry and exit. 100% transparent and compliant with institute regulations.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] dark:text-white mb-4">How It Works</h2>
          </div>

          <div className="relative">
            {/* Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-slate-100 dark:bg-slate-800"></div>

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="w-full md:w-5/12 text-center md:text-right pr-0 md:pr-12 order-2 md:order-1">
                  <h3 className="text-xl font-bold text-[#0a192f] dark:text-white mb-2">1. Apply</h3>
                  <p className="text-muted-foreground">Student logs in and requests leave (Reason + Date).</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-[#0a192f] dark:bg-[#fbbf24] rounded-full flex items-center justify-center text-white dark:text-[#0a192f] font-bold z-10 border-4 border-white dark:border-slate-900 order-1 md:order-2 mb-4 md:mb-0">1</div>
                <div className="w-full md:w-5/12 pl-0 md:pl-12 order-3"></div>
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="w-full md:w-5/12 order-3"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-[#fbbf24] dark:bg-blue-600 rounded-full flex items-center justify-center text-[#0a192f] dark:text-white font-bold z-10 border-4 border-white dark:border-slate-900 order-1 mb-4 md:mb-0">2</div>
                <div className="w-full md:w-5/12 text-center md:text-left pl-0 md:pl-12 order-2">
                  <h3 className="text-xl font-bold text-[#0a192f] dark:text-white mb-2">2. Verify</h3>
                  <p className="text-muted-foreground">Caretaker & Warden receive alerts and digitally verify.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="w-full md:w-5/12 text-center md:text-right pr-0 md:pr-12 order-2 md:order-1">
                  <h3 className="text-xl font-bold text-[#0a192f] dark:text-white mb-2">3. Generate</h3>
                  <p className="text-muted-foreground">System issues a secure, time-limited QR Gate Pass.</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-[#0a192f] dark:bg-[#fbbf24] rounded-full flex items-center justify-center text-white dark:text-[#0a192f] font-bold z-10 border-4 border-white dark:border-slate-900 order-1 md:order-2 mb-4 md:mb-0">3</div>
                <div className="w-full md:w-5/12 pl-0 md:pl-12 order-3"></div>
              </div>

              {/* Step 4 */}
              <div className="relative flex flex-col md:flex-row items-center justify-between">
                <div className="w-full md:w-5/12 order-3"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold z-10 border-4 border-white dark:border-slate-900 order-1 mb-4 md:mb-0">4</div>
                <div className="w-full md:w-5/12 text-center md:text-left pl-0 md:pl-12 order-2">
                  <h3 className="text-xl font-bold text-[#0a192f] dark:text-white mb-2">4. Scan</h3>
                  <p className="text-muted-foreground">Security guard scans QR at the gate for instant log.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Tabs */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0a192f] dark:text-white mb-4">Built for Everyone</h2>
          </div>

          <Tabs defaultValue="students" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
              <TabsTrigger value="students" className="rounded-lg data-[state=active]:bg-[#0a192f] data-[state=active]:text-white dark:data-[state=active]:bg-[#fbbf24] dark:data-[state=active]:text-[#0a192f]">For Students</TabsTrigger>
              <TabsTrigger value="wardens" className="rounded-lg data-[state=active]:bg-[#0a192f] data-[state=active]:text-white dark:data-[state=active]:bg-[#fbbf24] dark:data-[state=active]:text-[#0a192f]">For Wardens</TabsTrigger>
              <TabsTrigger value="parents" className="rounded-lg data-[state=active]:bg-[#0a192f] data-[state=active]:text-white dark:data-[state=active]:bg-[#fbbf24] dark:data-[state=active]:text-[#0a192f]">For Parents</TabsTrigger>
            </TabsList>

            <div className="mt-8">
              <TabsContent value="students">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#0a192f] dark:text-white"><Smartphone className="text-blue-600 dark:text-blue-400" /> Student Dashboard</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Track your history, view remaining leave days, and get mobile alerts.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-green-500" /> Mobile-friendly interface</li>
                      <li className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-green-500" /> Real-time status updates</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="wardens">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#0a192f] dark:text-white"><UserCheck className="text-amber-600 dark:text-amber-400" /> Warden Control Center</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Dashboard overview of all students currently out. One-tap emergency recall.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-green-500" /> Bulk approvals</li>
                      <li className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-green-500" /> Emergency block-wide lockdown</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="parents">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-[#0a192f] dark:text-white"><ShieldCheck className="text-emerald-600 dark:text-emerald-400" /> Parent Peace of Mind</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">Receive automated SMS/Email updates when your ward leaves or enters campus.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-green-500" /> Instant exit/entry notifications</li>
                      <li className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CheckCircle2 className="w-4 h-4 text-green-500" /> Direct line to Wardens</li>
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a192f] dark:bg-slate-950 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-6 h-6 text-[#fbbf24]" />
                <span className="font-bold text-xl text-white">NITG HostelConnect</span>
              </div>
              <p className="text-sm max-w-sm">
                Official Leave Management System for National Institute of Technology Goa.
                Ensuring safety, transparency, and efficiency.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-[#fbbf24]">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-[#fbbf24]">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-[#fbbf24]">Report a Bug</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>IT Cell, Admin Block</li>
                <li>support@nitgoa.ac.in</li>
                <li>+91 832 2404200</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 National Institute of Technology Goa.</p>
            <p>Developed by NITG Web Team</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
