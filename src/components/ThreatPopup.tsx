import { forwardRef } from "react";
import { Shield, AlertTriangle, Skull, CheckCircle } from "lucide-react";

export interface ThreatData {
  status: string;
  score: string;
  dest: string;
  flag: string;
  isDanger: boolean;
  type: 'danger' | 'warning' | 'safe';
}

interface ThreatPopupProps {
  data: ThreatData;
}

const ThreatPopup = forwardRef<HTMLDivElement, ThreatPopupProps>(
  ({ data }, ref) => {
    const getThemeColors = () => {
      switch (data.type) {
        case 'danger':
          return {
            gradient: 'from-cyber-danger via-pink-500 to-cyber-primary',
            text: 'text-cyber-danger',
            border: 'border-cyber-danger/50',
            glow: 'shadow-glow-danger',
            bgAccent: 'bg-cyber-danger/10',
            icon: <Skull className="w-5 h-5" />,
          };
        case 'warning':
          return {
            gradient: 'from-cyber-warning via-amber-500 to-orange-600',
            text: 'text-cyber-warning',
            border: 'border-cyber-warning/50',
            glow: 'shadow-glow-warning',
            bgAccent: 'bg-cyber-warning/10',
            icon: <AlertTriangle className="w-5 h-5" />,
          };
        case 'safe':
          return {
            gradient: 'from-cyber-safe via-teal-400 to-cyan-500',
            text: 'text-cyber-safe',
            border: 'border-cyber-safe/50',
            glow: 'shadow-glow-safe',
            bgAccent: 'bg-cyber-safe/10',
            icon: <CheckCircle className="w-5 h-5" />,
          };
      }
    };

    const theme = getThemeColors();

    return (
      <div
        ref={ref}
        style={{ display: 'none' }}
        className="fixed top-0 left-0 pointer-events-none opacity-0 z-[100] w-[320px]"
      >
        {/* Cyberpunk styled container */}
        <div className={`bg-gradient-cyber rounded-lg overflow-hidden ${theme.border} border-2 ${theme.glow} cyber-grid relative`}>
          {/* Scan line effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-primary/60 to-transparent animate-pulse" />
          </div>
          
          {/* Top accent bar with gradient */}
          <div className={`h-1.5 w-full bg-gradient-to-r ${theme.gradient}`} />
          
          {/* Header */}
          <div className="px-5 pt-4 pb-3 border-b border-cyber-primary/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyber-primary cyber-neon-pulse" />
                <span className="text-[10px] font-cyber uppercase tracking-[0.25em] text-cyber-primary">
                  Threat Analysis
                </span>
              </div>
              <div className={`${theme.text} cyber-flicker`}>
                {theme.icon}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="p-5 space-y-4">
            {/* Status and Score */}
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground/60 mb-1">
                  Classification
                </p>
                <h3 className={`text-lg font-cyber font-bold uppercase tracking-tight ${theme.text} cyber-neon-pulse`}>
                  {data.status.replace('_', ' ')}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground/60 mb-1">
                  Risk Score
                </p>
                <p className={`text-2xl font-cyber font-black ${theme.text}`}>
                  {data.score}
                </p>
              </div>
            </div>

            {/* Divider with cyber style */}
            <div className="relative h-[1px]">
              <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${theme.text.replace('text-', 'via-')}/30 to-transparent`} />
            </div>

            {/* Destination */}
            <div>
              <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground/60 mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-primary animate-pulse" />
                Destination URL
              </p>
              <div className={`${theme.bgAccent} ${theme.border} border p-3 rounded font-mono text-[11px] break-all ${theme.text}`}>
                {data.dest}
              </div>
            </div>

            {/* Flag indicator */}
            <div className={`flex items-center gap-3 ${theme.bgAccent} rounded-md p-3 ${theme.border} border`}>
              <div className={`w-2.5 h-2.5 rounded-full ${theme.text.replace('text-', 'bg-')} animate-pulse`} />
              <div>
                <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground/50">
                  Detection Flag
                </p>
                <p className={`text-[11px] font-cyber font-bold uppercase tracking-tight ${theme.text}`}>
                  {data.flag.replace(/_/g, ' ')}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom accent */}
          <div className={`h-0.5 w-full bg-gradient-to-r ${theme.gradient} opacity-50`} />
        </div>
      </div>
    );
  }
);

ThreatPopup.displayName = "ThreatPopup";

export default ThreatPopup;
