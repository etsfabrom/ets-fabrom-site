import type { HTMLAttributes } from 'react';

type GoogleIconName =
  | 'arrow_right_alt'
  | 'arrow_outward'
  | 'menu'
  | 'close'
  | 'public'
  | 'menu_book'
  | 'refresh'
  | 'wifi_off'
  | 'schedule'
  | 'search'
  | 'school'
  | 'credit_card'
  | 'mail'
  | 'location_on'
  | 'verified_user'
  | 'visibility'
  | 'visibility_off'
  | 'dashboard'
  | 'calendar_month'
  | 'fact_check'
  | 'workspace_premium'
  | 'notifications'
  | 'person'
  | 'logout'
  | 'trending_up'
  | 'local_library'
  | 'forum'
  | 'chevron_left'
  | 'chevron_right'
  | 'lock'
  | 'open_in_new'
  | 'auto_awesome'
  | 'smart_display'
  | 'groups'
  | 'south'
  | 'check'
  | 'undo'
  | 'redo'
  | 'format_bold'
  | 'format_italic'
  | 'format_underlined'
  | 'strikethrough_s'
  | 'format_list_bulleted'
  | 'format_list_numbered'
  | 'format_quote'
  | 'link'
  | 'image'
  | 'format_align_left'
  | 'format_align_center'
  | 'format_align_right'
  | 'format_align_justify'
  | 'horizontal_rule'
  | 'format_clear'
  | 'smart_display';

interface GoogleIconProps extends HTMLAttributes<HTMLSpanElement> {
  name: GoogleIconName;
  size?: number;
}

export function GoogleIcon({ name, size = 20, className, ...props }: GoogleIconProps) {
  return (
    <span
      aria-hidden="true"
      className={['material-icon', className].filter(Boolean).join(' ')}
      style={{ fontSize: size }}
      {...props}
    >
      {name}
    </span>
  );
}

export const ArrowRight = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="arrow_right_alt" {...props} />;
export const ArrowUpRight = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="arrow_outward" {...props} />;
export const Menu = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="menu" {...props} />;
export const X = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="close" {...props} />;
export const Globe2 = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="public" {...props} />;
export const BookOpen = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="menu_book" {...props} />;
export const RefreshCw = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="refresh" {...props} />;
export const WifiOff = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="wifi_off" {...props} />;
export const Clock3 = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="schedule" {...props} />;
export const Search = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="search" {...props} />;
export const GraduationCap = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="school" {...props} />;
export const CreditCard = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="credit_card" {...props} />;
export const Mail = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="mail" {...props} />;
export const MapPin = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="location_on" {...props} />;
export const ShieldCheck = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="verified_user" {...props} />;
export const Eye = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="visibility" {...props} />;
export const EyeOff = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="visibility_off" {...props} />;
export const LayoutDashboard = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="dashboard" {...props} />;
export const CalendarDays = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="calendar_month" {...props} />;
export const ClipboardCheck = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="fact_check" {...props} />;
export const Award = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="workspace_premium" {...props} />;
export const Bell = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="notifications" {...props} />;
export const UserRound = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="person" {...props} />;
export const LogOut = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="logout" {...props} />;
export const TrendingUp = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="trending_up" {...props} />;
export const Library = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="local_library" {...props} />;
export const MessagesSquare = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="forum" {...props} />;
export const ChevronLeft = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="chevron_left" {...props} />;
export const ChevronRight = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="chevron_right" {...props} />;
export const Lock = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="lock" {...props} />;
export const ExternalLink = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="open_in_new" {...props} />;
export const Sparkles = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="auto_awesome" {...props} />;
export const MonitorPlay = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="smart_display" {...props} />;
export const UsersRound = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="groups" {...props} />;
export const MoveDown = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="south" {...props} />;
export const Check = (props: Omit<GoogleIconProps, 'name'>) => <GoogleIcon name="check" {...props} />;
