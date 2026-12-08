import { GiBabyBottle, GiBalloons, GiCrown, GiDiamondRing, GiFlowers, GiHearts } from "react-icons/gi";
import { FaHome, FaStore } from "react-icons/fa";
import type { IconKey } from "@/data/site";

const map = {
  ring: GiDiamondRing,
  crown: GiCrown,
  flowers: GiFlowers,
  balloons: GiBalloons,
  baby: GiBabyBottle,
  hearts: GiHearts,
  home: FaHome,
  store: FaStore,
} satisfies Record<IconKey, unknown>;

export default function ServiceIcon({ icon, className }: { icon: IconKey; className?: string }) {
  const Icon = map[icon];
  return <Icon className={className} />;
}
