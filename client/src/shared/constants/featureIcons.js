import {
  Award, BriefcaseBusiness, CalendarCheck, CalendarDays, CheckCircle, Clock, Gem,
  Globe, Headset, Heart, MapPin, MessageCircle, Navigation, Plane, ShieldCheck,
  SlidersHorizontal, Star, UserRound, Users, UsersRound, MessagesSquare,
} from "lucide-react";

const icons = {
  Award, BriefcaseBusiness, CalendarCheck, CalendarDays, CheckCircle, Clock, Gem,
  Globe, Headset, Heart, MapPin, MessageCircle, Navigation, Plane, ShieldCheck,
  SlidersHorizontal, Star, UserRound, Users, UsersRound, MessagesSquare,
};

export function getFeatureIcon(key) {
  return Object.hasOwn(icons, key) ? icons[key] : null;
}
