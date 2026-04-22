import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, BrainCircuit, RefreshCw, Volume2, Square } from "lucide-react";

export default function AIReport({ results }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const [audioStatus, setAudioStatus] = useState("idle"); // idle | loading | playing
  const [currentAudio, setCurrentAudio] = useState(null);

  const generateReport = async () => {
    setIsGenerating(true);
    setError(null);
    if (currentAudio) {
      currentAudio.pause();
      setAudioStatus("idle");
    }

    const resultsText = results.map(r => `${r.name} (${r.tagline}): ${r.percent}%`).join(", ");
    const dominant = results[0];
    const secondary = results[1];
    const weakest = results[3];

    const promptText = `
Aja como um renomado psicólogo organizacional especialista em análise de perfil comportamental corporativo.

Um usuário concluiu um teste baseado na metodologia DISC adaptada (Águia=Fazer Diferente, Gato=Fazer Junto, Lobo=Fazer Certo, Tubarão=Fazer/Ação).

Distribuição do perfil:
${resultsText}

Escreva um laudo dinâmico, motivador e altamente personalizado em exatamente 3 parágrafos:
1. Como a combinação de ${dominant.name} (${dominant.percent}% - dominante) com ${secondary.name} (${secondary.percent}% - secundário) forma uma personalidade única e poderosa.
2. Uma dica prática e específica de como essa pessoa pode maximizar seus pontos fortes no trabalho e em liderança.
3. Um conselho acolhedor e motivador sobre como desenvolver o perfil menos pontuado (${weakest.name} - ${weakest.percent}%) para trazer mais equilíbrio e crescimento pessoal.

Responda diretamente (sem introduções). Use linguagem próxima, encorajadora e profissional. Formate com <b> para termos importantes.
    `;

    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      systemInstruction: {
        parts: [{ text: "Você é um especialista em desenvolvimento humano e RH. Mantenha o tom profissional, direto e empático. Responda sempre em português brasileiro." }]
      },
      generationConfig: { temperature: 0.3, maxOutputTokens: 1024 }
    };

    try {
      const apiKey = "";
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      setReport(data.candidates[0].content.parts[0].text);
    } catch (err) {
      setError("Não foi possível conectar à IA. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAudio = () => {
    if (audioStatus === "playing" && currentAudio) {
      currentAudio.pause();
      setAudioStatus("idle");
      return;
    }
    const cleanText = report.replace(/<[^>]+>/g, "");
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "pt-BR";
      utterance.rate = 0.95;
      utterance.onend = () => setAudioStatus("idle");
      window.speechSynthesis.speak(utterance);
      setAudioStatus("playing");
      setCurrentAudio({ pause: () => { window.speechSynthesis.cancel(); setAudioStatus("idle"); } });
    }
  };

  return (
    <div className="bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 rounded-3xl border border-violet-100 p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white rounded-xl shadow-md">
          <BrainCircuit size={22} />
        </div>
        <div>
          <h3 className="font-bold text-xl text-foreground">Análise Profunda</h3>
          <p className="text-sm text-muted-foreground">Gerado por Inteligência Artificial</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!report && !isGenerating && (
          <motion.div
            key="cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-4"
          >
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Nossa IA analisa a combinação exata dos seus <strong>4 perfis</strong> e gera um laudo psicológico exclusivo com conselhos de carreira personalizados.
            </p>
            {error && (
              <p className="text-rose-500 text-sm mb-4 bg-rose-50 px-4 py-2 rounded-xl">{error}</p>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={generateReport}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold py-3.5 px-8 rounded-2xl shadow-lg shadow-violet-200 hover:shadow-xl transition-all"
            >
              <Sparkles size={18} />
              Gerar Laudo com IA ✨
            </motion.button>
          </motion.div>
        )}

        {isGenerating && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-10 gap-4"
          >
            <Loader2 className="h-10 w-10 text-violet-500 animate-spin" />
            <p className="text-violet-600 font-medium animate-pulse">Analisando seus traços comportamentais...</p>
          </motion.div>
        )}

        {report && !isGenerating && (
          <motion.div
            key="report"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div
              className="text-foreground leading-relaxed space-y-4 bg-white/70 p-6 rounded-2xl border border-white text-base"
              dangerouslySetInnerHTML={{ __html: report.split('\n').filter(p => p.trim()).map(p => `<p>${p}</p>`).join('') }}
            />
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button
                onClick={generateReport}
                className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-800 transition-colors"
              >
                <RefreshCw size={14} />
                Nova leitura
              </button>
              <button
                onClick={handleAudio}
                className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600 transition-colors bg-white/60 hover:bg-white py-2 px-4 rounded-full border border-border"
              >
                {audioStatus === "playing" ? (
                  <><Square size={14} /> Parar</>
                ) : (
                  <><Volume2 size={14} /> Ouvir Laudo</>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}