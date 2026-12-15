import { Package, TrendingUp, GraduationCap } from "lucide-react";

export const getCategoryIcon = (slug) => {
  const icons = {
    other: Package,
    investment: TrendingUp,
    education: GraduationCap,
  };

  return icons[slug] || Package;
};
