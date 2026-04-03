import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { 
  Heart, 
  Shield, 
  Clock, 
  MessageCircle, 
  Calendar, 
  UserPlus, 
  ArrowRight,
  Activity,
  Award,
  Users
} from "lucide-react";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session) {
    if (session.user.role === "PATIENT") {
      redirect("/patient");
    } else if (session.user.role === "PROVIDER") {
      redirect("/provider");
    } else if (session.user.role === "ADMIN") {
      redirect("/admin");
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">Swasth<span className="text-blue-600">Saarthi</span></span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#about" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">About</a>
              <div className="h-4 w-px bg-gray-200"></div>
              <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Sign In</Link>
              <Link href="/signup" className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium border border-blue-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Empowering Healthcare with AMD Technology
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight">
              Your Trusted Companion for <br />
              <span className="text-blue-600">Modern Healthcare</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
              SwasthSaarthi bridges the gap between patients and providers with secure,
              seamless communication and efficient healthcare management.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/signup" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2">
                Join SwasthSaarthi <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:border-blue-200 transition-all flex items-center justify-center gap-2">
                Provider Login
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-4xl mx-auto">
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">10k+</p>
                <p className="text-sm text-gray-500 font-medium">Active Patients</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">500+</p>
                <p className="text-sm text-gray-500 font-medium">Expert Doctors</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">24/7</p>
                <p className="text-sm text-gray-500 font-medium">Support</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold text-gray-900">99.9%</p>
                <p className="text-sm text-gray-500 font-medium">Reliability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Everything you need for better health</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Advanced tools designed for both healthcare professionals and patients.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Calendar className="w-6 h-6 text-blue-600" />}
              title="Smart Scheduling"
              description="Book appointments instantly with your preferred specialists at your convenience."
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-green-600" />}
              title="Secure Records"
              description="Your medical history and data are protected with industry-standard security."
            />
            <FeatureCard 
              icon={<MessageCircle className="w-6 h-6 text-purple-600" />}
              title="Direct Messaging"
              description="Securely communicate with your healthcare providers for non-emergency inquiries."
            />
            <FeatureCard 
              icon={<Clock className="w-6 h-6 text-orange-600" />}
              title="Real-time Alerts"
              description="Stay informed with automated notifications for appointments and follow-ups."
            />
            <FeatureCard 
              icon={<Activity className="w-6 h-6 text-red-600" />}
              title="Health Tracking"
              description="Monitor your health progress with integrated digital consultation notes."
            />
            <FeatureCard 
              icon={<Users className="w-6 h-6 text-cyan-600" />}
              title="Patient Portal"
              description="Manage your entire family's healthcare from one unified dashboard."
            />
          </div>
        </div>
      </section>

      {/* Role Sections */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">For Healthcare <br />Providers</h2>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  </div>
                  Efficient patient queue management
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  </div>
                  Digital prescription generation
                </li>
                <li className="flex items-center gap-3 text-gray-600">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                  </div>
                  Secure access to patient history
                </li>
              </ul>
              <Link href="/signup" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
                Learn more about provider features <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-blue-100 border border-gray-100">
              <div className="aspect-video bg-blue-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-blue-200">
                <span className="text-blue-400 font-medium">Provider Dashboard Preview</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-700 rounded-full blur-3xl opacity-20 -ml-32 -mb-32"></div>
            
            <div className="relative z-10 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Ready to transform your <br />healthcare experience?
              </h2>
              <p className="text-blue-100 text-lg max-w-xl mx-auto">
                Join thousands of patients and healthcare providers already using SwasthSaarthi.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup" className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
                  Create Free Account
                </Link>
                <Link href="/login" className="w-full sm:w-auto px-8 py-4 bg-blue-700 text-white rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all border border-blue-500">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">Swasth<span className="text-blue-600">Saarthi</span></span>
            </div>
            <p className="text-gray-500 text-sm">© 2024 SwasthSaarthi Healthcare. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50 transition-all group">
      <div className="mb-6 p-3 rounded-2xl bg-gray-50 w-fit group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
