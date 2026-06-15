import {
  AlarmClock,
  ArrowRight,
  BadgeCheck,
  BellRing,
  Calendar,
  CalendarCheck,
  CalendarX,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  CircleAlert,
  ClipboardCheck,
  ClipboardList,
  Clock,
  ExternalLink,
  Headphones,
  HeartHandshake,
  HeartPulse,
  HelpCircle,
  KeyRound,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  Lock,
  LogOut,
  Map,
  MapPin,
  Repeat2,
  Route,
  Scissors,
  ShieldCheck,
  Signpost,
  Stethoscope,
  Timer,
  TriangleAlert,
  UserCircle,
  UserRound,
  Users,
  X,
} from 'lucide-react';

const icons = {
  account_circle: UserCircle,
  alarm: AlarmClock,
  arrow_forward: ArrowRight,
  arrow_forward_ios: ChevronRight,
  assignment: ClipboardList,
  assignment_turned_in: ClipboardCheck,
  calendar_today: Calendar,
  check: Check,
  check_circle: CheckCircle2,
  close: X,
  dashboard: LayoutDashboard,
  domain_verification: BadgeCheck,
  error: CircleAlert,
  event: CalendarCheck,
  event_busy: CalendarX,
  event_repeat: Repeat2,
  favorite: HeartPulse,
  group: Users,
  healing: HeartPulse,
  help: HelpCircle,
  key: KeyRound,
  lightbulb: Lightbulb,
  location_on: MapPin,
  lock: Lock,
  logout: LogOut,
  map: Map,
  medical_services: Stethoscope,
  monitoring: Timer,
  notifications_active: BellRing,
  open_in_new: ExternalLink,
  pending: Clock,
  person: UserRound,
  person_alert: UserRound,
  priority_high: CircleAlert,
  route: Route,
  rule: ListChecks,
  schedule: Clock,
  shield_lock: ShieldCheck,
  signpost: Signpost,
  support_agent: Headphones,
  surgical: Scissors,
  task_alt: CheckCircle2,
  timer: Timer,
  verified_user: ShieldCheck,
  volunteer_activism: HeartHandshake,
  warning: TriangleAlert,
} as const;

export type SymbolIconName = keyof typeof icons;

interface SymbolIconProps {
  className?: string;
  name: SymbolIconName;
  strokeWidth?: number;
}

export function SymbolIcon({ className = '', name, strokeWidth = 2.25 }: SymbolIconProps) {
  const Icon = icons[name] ?? Circle;

  return (
    <Icon
      aria-hidden="true"
      className={`inline-block text-[24px] ${className}`}
      focusable="false"
      strokeWidth={strokeWidth}
      style={{ height: '1em', width: '1em' }}
    />
  );
}
