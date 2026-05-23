/* eslint-disable react-hooks/purity */
import { Lightbulb, Brain, Cpu, Zap, Sparkles } from "lucide-react";

export default function TrizHero() {
  return (
    <div className=" flex items-center justify-center pt-20 pb-32">
      <div className="max-w-7xl w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-8xl lg:text-[39px] font-semibold text-[#161616] font-Manrope">
              What Does{" "}
              <span className="text-[#F86502]">TRIZ Principal Mean!</span>{" "}
            </h1>
            <p className="text-base text-[#6D6D6D] leading-relaxed">
              TRIZ principles are systematic guidelines used to solve problems
              by resolving contradictions logically. They are based on proven
              patterns of innovation and help generate effective, inventive
              solutions without trial and error.
            </p>
          </div>

          {/* Right Visual */}
          <div className="relative w-full  lg:ml-auto">
            <div className="relative bg-linear-to-br from-blue-950 via-blue-900 to-blue-800 rounded-xl p-12 overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${2 + Math.random() * 3}s`,
                    }}
                  />
                ))}
              </div>

              {/* Circuit Pattern Overlay */}
              <div className="absolute top-0 right-0 w-64 h-64 opacity-20">
                <div className="absolute top-8 left-8 w-full h-full">
                  <Cpu
                    className="w-full h-full text-blue-300"
                    strokeWidth={0.5}
                  />
                </div>
              </div>

              {/* Tech Icons Floating */}
              <div
                className="absolute top-12 right-12 animate-bounce"
                style={{ animationDuration: "3s" }}
              >
                <Cpu className="w-8 h-8 text-blue-300 opacity-60" />
              </div>
              <div
                className="absolute top-24 right-32 animate-bounce"
                style={{ animationDuration: "2.5s", animationDelay: "0.5s" }}
              >
                <Zap className="w-6 h-6 text-cyan-300 opacity-60" />
              </div>
              <div
                className="absolute top-16 right-52 animate-bounce"
                style={{ animationDuration: "3.5s", animationDelay: "1s" }}
              >
                <Sparkles className="w-5 h-5 text-blue-200 opacity-60" />
              </div>

              {/* Main Visual Elements */}
              <div className="relative z-10 flex items-center justify-center space-x-8">
                {/* AI Brain Icon */}
                <div className="relative">
                  <div className="absolute inset-0 bg-linear-to-br from-cyan-400 to-blue-500 rounded-full blur-xl opacity-60 animate-pulse" />
                  <div className="relative bg-linear-to-br from-cyan-300 to-blue-400 rounded-full p-8 shadow-2xl">
                    <Brain className="w-24 h-24 text-white" strokeWidth={1.5} />
                  </div>
                  {/* Orbiting particles */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-300 rounded-full animate-ping" />
                  <div
                    className="absolute -bottom-2 -left-2 w-3 h-3 bg-blue-300 rounded-full animate-ping"
                    style={{ animationDelay: "0.5s" }}
                  />
                </div>

                {/* Connection Line */}
                <div className="flex items-center">
                  <div className="w-16 h-1 bg-linear-to-r from-cyan-300 to-orange-400" />
                  <Zap className="w-8 h-8 text-orange-400 animate-pulse mx-2" />
                  <div className="w-16 h-1 bg-linear-to-r from-orange-400 to-orange-500" />
                </div>

                {/* Hand with Lightbulb */}
                <div className="relative">
                  <div
                    className="absolute inset-0 bg-linear-to-br from-orange-400 to-orange-600 rounded-full blur-xl opacity-60 animate-pulse"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <div className="relative bg-linear-to-br from-orange-400 to-orange-500 rounded-full p-8 shadow-2xl">
                    <Lightbulb
                      className="w-24 h-24 text-white"
                      strokeWidth={1.5}
                    />
                  </div>
                  {/* Light rays effect */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32">
                    <div
                      className="absolute inset-0 bg-linear-to-r from-transparent via-orange-300 to-transparent opacity-30 animate-spin"
                      style={{ animationDuration: "8s" }}
                    />
                  </div>
                  <div
                    className="absolute -top-2 -left-2 w-4 h-4 bg-orange-300 rounded-full animate-ping"
                    style={{ animationDelay: "0.3s" }}
                  />
                  <div
                    className="absolute -bottom-2 -right-2 w-3 h-3 bg-yellow-300 rounded-full animate-ping"
                    style={{ animationDelay: "0.7s" }}
                  />
                </div>
              </div>

              {/* Additional Sparkles */}
              <div className="absolute bottom-12 left-12">
                <Sparkles className="w-6 h-6 text-cyan-300 opacity-40 animate-pulse" />
              </div>
              <div className="absolute bottom-24 left-24">
                <Sparkles
                  className="w-4 h-4 text-blue-200 opacity-40 animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
