import {
  BookOpen, Bell, Brain, Car, CloudSun, Code2, Dumbbell, Gift, Infinity as InfinityIcon, Layers,
  Leaf, ListChecks, MapPinned, Mic, Radar, Rocket, Server, ShieldCheck, Sparkles, Wrench,
} from 'lucide-react'

const map = {
  BookOpen, Bell, Brain, Car, CloudSun, Code2, Dumbbell, Gift, Infinity: InfinityIcon, Layers,
  Leaf, ListChecks, MapPinned, Mic, Radar, Rocket, Server, ShieldCheck, Sparkles, Wrench,
}

export const getIcon = (name) => map[name] || Code2
