import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, RefreshCw, TrendingUp, Heart, AlertTriangle, Share2 } from "lucide-react";
import { getCombination } from "@/lib/profileData";
import ProfileRadarChart from "./RadarChart";
import AIReport from "./AIReport";
import CassiaFooter from "@/components/CassiaFooter";

export default function ResultScreen({ results, onRestart }) {
  const dominant = results[0];
  const secondary = results[1];
  const combination = getCombination(dominant.id, secondary.id);

  const handleShare = async () => {
    const text = `Fiz o teste de Perfil Comportamental e sou ${dominant.emoji} ${dominant.name} (${dominant.percent}%)! Descubra o seu perfil também.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Meu Perfil Comportamental", text });
        return;
      }
    } catch {
      // fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(text);
      alert("Resultado copiado para a área de transferência!");
    } catch {
      alert(text);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">

        {/* Hero - Dominant Profile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${dominant.gradient} text-white p-8 md:p-12 text-center shadow-xl`}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-4 text-9xl">{dominant.emoji}</div>
            <div className="absolute bottom-4 left-4 text-7xl">{dominant.emoji}</div>
          </div>
          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-7xl mb-4"
            >
              {dominant.emoji}
            </motion.div>
            <p className="text-white/70 font-medium uppercase tracking-widest text-sm mb-2">Seu Perfil Dominante</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-2">{dominant.name}</h1>
            <p className="text-white/80 text-xl font-medium mb-4">"{dominant.tagline}"</p>
            <p className="text-white/90 text-base max-w-md mx-auto leading-relaxed">{dominant.description}</p>
            <button
              onClick={handleShare}
              className="mt-6 inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur text-white font-medium py-2.5 px-6 rounded-xl transition-colors"
            >
              <Share2 size={16} /> Compartilhar Resultado
            </button>
          </div>
        </motion.div>

        {/* Combination Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card rounded-3xl border border-border p-6 shadow-sm"
        >
          <div className="flex items-start gap-4">
            <div className="flex -space-x-2 flex-shrink-0">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dominant.gradient} flex items-center justify-center text-xl shadow-md`}>
                {dominant.emoji}
              </div>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${secondary.gradient} flex items-center justify-center text-xl shadow-md border-2 border-background`}>
                {secondary.emoji}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                {dominant.name} + {secondary.name}
              </p>
              <h3 className="text-xl font-bold text-foreground">{combination.title}</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{combination.description}</p>
            </div>
          </div>
        </motion.div>

        {/* AI Report */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AIReport results={results} />
        </motion.div>

        {/* Behavioral Map + Radar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-card rounded-3xl border border-border p-6 shadow-sm"
          >
            <h3 className="font-bold text-lg text-foreground mb-5 flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" />
              Mapa Comportamental
            </h3>
            <div className="space-y-5">
              {results.map((res) => (
                <div key={res.id}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{res.emoji}</span>
                      <span className="font-semibold text-sm text-foreground">{res.name}</span>
                    </div>
                    <span className="font-bold text-sm text-foreground">{res.percent}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                    <motion.div
                      className={`h-2.5 rounded-full bg-gradient-to-r ${res.gradient}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${res.percent}%` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-3xl border border-border p-6 shadow-sm"
          >
            <h3 className="font-bold text-lg text-foreground mb-2 flex items-center gap-2">
              <span>📊</span>
              Gráfico Radar
            </h3>
            <ProfileRadarChart results={results} />
          </motion.div>
        </div>

        {/* Dominant Profile Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-card rounded-3xl border border-border p-6 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">{dominant.emoji}</span>
            <div>
              <h3 className="font-bold text-xl text-foreground">Perfil {dominant.name}</h3>
              <p className={`text-sm font-medium ${dominant.textColor}`}>{dominant.tagline}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 size={18} className="text-emerald-500" />
                <h4 className="font-semibold text-foreground">Pontos Fortes</h4>
              </div>
              <ul className="space-y-2">
                {dominant.strengths.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart size={18} className="text-amber-500" />
                <h4 className="font-semibold text-foreground">O que te motiva</h4>
              </div>
              <ul className="space-y-2">
                {dominant.motivations.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={18} className="text-orange-400" />
                <h4 className="font-semibold text-foreground">Pontos de Atenção</h4>
              </div>
              <ul className="space-y-2">
                {dominant.improvements.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-orange-400 mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Traits */}
          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="text-sm font-semibold text-muted-foreground mb-3">CARACTERÍSTICAS</h4>
            <div className="flex flex-wrap gap-2">
              {dominant.traits.map((trait, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 text-sm font-medium rounded-full ${dominant.lightColor} ${dominant.textColor} border ${dominant.borderColor}`}
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* All profiles overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-3xl border border-border p-6 shadow-sm"
        >
          <h3 className="font-bold text-lg text-foreground mb-4">Todos os Perfis</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {results.map((res, i) => (
              <div
                key={res.id}
                className={`p-4 rounded-2xl border-2 ${i === 0 ? res.borderColor + ' ' + res.lightColor : 'border-border bg-secondary/30'} text-center`}
              >
                <div className="text-3xl mb-2">{res.emoji}</div>
                <p className={`font-bold text-sm ${i === 0 ? res.textColor : 'text-foreground'}`}>{res.name}</p>
                <p className="text-2xl font-black text-foreground mt-1">{res.percent}<span className="text-sm font-normal text-muted-foreground">%</span></p>
                <p className="text-xs text-muted-foreground mt-1">{res.tagline}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Restart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="text-center"
        >
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors py-2 px-4 rounded-xl hover:bg-secondary"
          >
            <RefreshCw size={16} />
            Refazer o Teste
          </button>
        </motion.div>

        {/* Cassia Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <CassiaFooter />
        </motion.div>

      </div>
    </div>
  );
}