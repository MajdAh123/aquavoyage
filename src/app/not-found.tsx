"use client"
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Layout from './components/Layout/layout'
import themeColor from "./constant/color";

export default function NotFound() {
  const router = useRouter();

  return (
    <Layout>
       <div className="flex items-center justify-center min-h-screen bg-[#1d2d50]" style={{backgroundColor:themeColor.secondary.dark}}>
            <motion.div
                className="text-center max-w-lg p-8"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                {/* Title */}
                <motion.h1
                    // className="  text-white mb-2"
                    style={{fontFamily:"unna",fontSize:50}}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    404
                </motion.h1>

                {/* Subtitle */}
                <motion.h2
                    className="text-xl font-medium text-[#ff6b6b] mb-4"
                    style={{fontFamily:"unna"}}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    SOMETHING’S MISSING
                </motion.h2>

                {/* Description */}
                <motion.p
                    className="text-gray-300 mb-6"
                    style={{fontFamily:"unna"}}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                >
                    It seems that the page you&apos;re looking for doesn’t exist or has been moved. Don’t worry! You can return to the homepage or explore other options. If you need assistance, feel free to reach out to us.
                </motion.p>

                {/* Button */}
                <motion.button
                    onClick={() => router.push("/")}
                    className="px-6 py-3 bg-[#4dabf7] rounded-full text-white font-medium hover:bg-[#338eda] transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    style={{fontFamily:"unna",backgroundColor:themeColor.primary.dark}}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.6 }}
                >
                    Back To Homepage
                </motion.button>
            </motion.div>
        </div>
    </Layout>
  )
}
