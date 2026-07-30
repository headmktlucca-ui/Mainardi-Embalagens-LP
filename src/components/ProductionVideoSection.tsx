import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Printer,
  Zap,
  CheckCircle2,
  Sparkles,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface ProductionVideoSectionProps {
  onOpenConfigurator?: () => void;
}

export const ProductionVideoSection: React.FC<ProductionVideoSectionProps> = ({
  onOpenConfigurator,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const cur = videoRef.current.currentTime;
      const dur = videoRef.current.duration || 1;
      setCurrentTime(cur);
      setDuration(dur);
      setProgress((cur / dur) * 100);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current && duration > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newTime = (clickX / rect.width) * duration;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      setProgress((newTime / duration) * 100);
    }
  };

  const handleRestart = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleFullScreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return '00:00';
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      `Olá! Vi o vídeo do processo de impressão digital de caixas no site e gostaria de solicitar um orçamento sem pedido mínimo!`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div id="video-producao" className="mt-16 bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-gray-800 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E52E35]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-gray-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E52E35]/20 text-[#E52E35] border border-[#E52E35]/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Vídeo de Produção Real da Fábrica
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-white">
            Nossa Impressão Digital de Alta Velocidade em Ação
          </h3>
          <p className="text-sm text-gray-400 mt-2 max-w-2xl">
            Acompanhe o processo de impressão padrão{' '}
            <strong className="text-white font-semibold">Mainardi Embalagens</strong>. Impressão nítida, de alta resolução e instantânea — sem necessidade de matrizes ou pedido mínimo.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenConfigurator}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E52E35] to-[#C2181E] text-white text-xs font-bold hover:shadow-lg hover:shadow-[#E52E35]/30 transition-all flex items-center gap-2"
          >
            Configurar Minha Caixa
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid: Video Player + Highlights */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Video Player Container */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-black border border-gray-800 shadow-2xl group">
          {/* Video Element */}
          <div className="relative aspect-video w-full bg-gray-950 flex items-center justify-center overflow-hidden cursor-pointer" onClick={togglePlay}>
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            >
              <source src="/producao.mp4" type="video/mp4" />
              Seu navegador não suporta a exibição de vídeos em MP4.
            </video>

            {/* Big Central Play Button if paused */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="p-5 rounded-full bg-[#E52E35] text-white shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>
              </div>
            )}
          </div>

          {/* Controls Bar at Bottom */}
          <div className="bg-gray-900/95 backdrop-blur-md px-4 py-3 border-t border-gray-800 flex flex-col gap-2">
            {/* Progress Bar */}
            <div
              className="w-full bg-gray-800 h-2 rounded-full overflow-hidden cursor-pointer relative"
              onClick={handleSeek}
            >
              <div
                className="bg-gradient-to-r from-[#E52E35] to-amber-500 h-full rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Buttons Row */}
            <div className="flex items-center justify-between text-xs text-gray-300 pt-1">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-white transition-colors"
                  title={isPlaying ? 'Pausar' : 'Reproduzir'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <button
                  onClick={handleRestart}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                  title="Reiniciar vídeo"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={toggleMute}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                  title={isMuted ? 'Ativar Som' : 'Mudar para Mudo'}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>

                <span className="text-[11px] font-mono text-gray-400">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleFullScreen}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                  title="Tela Cheia"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] bg-red-950/80 text-red-300 border border-red-800/50 px-2 py-0.5 rounded font-mono hidden sm:inline">
                  SEM PEDIDO MÍNIMO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Highlights Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-4 rounded-2xl bg-gray-800/50 border border-gray-700/60">
            <h4 className="text-base font-serif font-bold text-white flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Por que a Impressão Digital Muda o Seu Jogo?
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Diferente dos métodos tradicionais de flexografia que exigem a compra de clichês caros e pedidos mínimos gigantescos, a nossa tecnologia imprime diretamente no papelão com máxima fidelidade de cor.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <CheckCircle2 className="w-5 h-5 text-[#E52E35] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white">Sem Pedido Mínimo</h5>
                <p className="text-[11px] text-gray-400">
                  Produzimos caixas em qualquer escala — desde pequenos lotes de teste até milhares de unidades.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <CheckCircle2 className="w-5 h-5 text-[#E52E35] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white">Impressão de Alta Resolução</h5>
                <p className="text-[11px] text-gray-400">
                  Nomes, logotipos, QR Codes de cardápios e redes sociais impressos com legibilidade impecável.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <CheckCircle2 className="w-5 h-5 text-[#E52E35] shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-white">Agilidade de Entrega Garantida</h5>
                <p className="text-[11px] text-gray-400">
                  Prontidão de envio para que seu restaurante ou delivery nunca fique sem embalagens no pico de vendas.
                </p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleWhatsAppClick}
              className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
            >
              💬 Orçamento Rápido via WhatsApp
            </button>

            <button
              onClick={onOpenConfigurator}
              className="py-3 px-4 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 hover:text-white font-bold text-xs border border-gray-700 transition-colors text-center"
            >
              ⚙️ Simular Projeto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

