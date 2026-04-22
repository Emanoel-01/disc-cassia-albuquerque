import { motion } from "framer-motion";
import { ArrowRight, Brain } from "lucide-react";
import CassiaFooter from "@/components/CassiaFooter";

const animals = [
  { emoji: "🦅", name: "Águia", color: "from-indigo-400 to-purple-500", delay: 0 },
  { emoji: "🐱", name: "Gato", color: "from-amber-400 to-orange-500", delay: 0.1 },
  { emoji: "🐺", name: "Lobo", color: "from-slate-400 to-slate-600", delay: 0.2 },
  { emoji: "🦈", name: "Tubarão", color: "from-rose-400 to-red-600", delay: 0.3 },
];

export default function IntroScreen({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-2xl w-full text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8"
        >
          <Brain size={16} />
          Avaliação de Perfil Comportamental
        </motion.div>

        <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
          Descubra Quem
          <br />
          <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Você Realmente É
          </span>
        </h1>

        <p className="text-muted-foreground text-lg mb-12 max-w-lg mx-auto leading-relaxed">
          25 questões revelarão seu perfil dominante e como você age, lidera e se relaciona no trabalho e na vida.
        </p>

        {/* Animal cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {animals.map((animal) => (
            <motion.div
              key={animal.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: animal.delay + 0.3 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${animal.color} flex items-center justify-center text-2xl mx-auto mb-2`}>
                {animal.emoji}
              </div>
              <p className="font-semibold text-sm text-foreground">{animal.name}</p>
            </motion.div>
          ))}
        </div>

        {/* Start button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="w-full max-w-sm mx-auto flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-4 px-8 rounded-2xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all duration-300 text-lg"
        >
          Iniciar Teste Gratuito
          <ArrowRight size={20} />
        </motion.button>

        <p className="text-muted-foreground text-sm mt-4">⏱ Aproximadamente 5 minutos</p>

        <CassiaFooter />
      </motion.div>
    </div>
  );
}