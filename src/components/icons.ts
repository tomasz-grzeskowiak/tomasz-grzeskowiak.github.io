import {
  Sprout, Workflow, Code2, Layers, CalendarDays, BookOpen, Dices, ChartNoAxesCombined, UserRound, Route,
  FlaskConical, HeartPulse, Database, Server, GraduationCap, PawPrint, Hotel, Monitor, Cpu, Radio, Network,
  FileText, GitBranch, Box, Palette, Sparkles, Tag, Lock, Users, Utensils, RefreshCw, Globe, type LucideIcon,
} from "lucide-react";

export const icons: Record<string, LucideIcon> = {
  plant: Sprout, workflow: Workflow, code: Code2, layers: Layers, calendar: CalendarDays, book: BookOpen,
  dice: Dices, chart: ChartNoAxesCombined, user: UserRound, route: Route, science: FlaskConical,
  heart: HeartPulse, database: Database, server: Server, graduation: GraduationCap, paw: PawPrint,
  hotel: Hotel, monitor: Monitor, cpu: Cpu, tag: Tag, lock: Lock, users: Users, utensils: Utensils,
  refresh: RefreshCw, globe: Globe, network: Network,
};

export const iconFor = (kind: string): LucideIcon => icons[kind] ?? Code2;

// Picks an icon for an architecture step from its label.
export function archIcon(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (/arduino|smart pot|device/.test(l)) return Cpu;
  if (/mqtt|broker/.test(l)) return Radio;
  if (/grpc|rest/.test(l)) return Network;
  if (/postgres|sql|data platform|dataset|metadata/.test(l)) return Database;
  if (/power bi|report|dax|model/.test(l)) return ChartNoAxesCombined;
  if (/ci\/cd|build/.test(l)) return GitBranch;
  if (/markdown|documentation|guidance|reference/.test(l)) return FileText;
  if (/workflow|automation/.test(l)) return Workflow;
  if (/design|standards/.test(l)) return Palette;
  if (/ai/.test(l)) return Sparkles;
  if (/interface|blazor|react|javafx|client|website|ui|router/.test(l)) return Monitor;
  if (/server|service|api|\.net|java|generator|persistence|domain/.test(l)) return Server;
  return Box;
}
